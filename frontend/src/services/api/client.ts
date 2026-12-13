/** @format */

import { ApiError, parseApiError } from "./errors";

export interface RequestConfig extends RequestInit {
  params?: Record<string, any>;
  timeoutMs?: number;
  skipAuth?: boolean;
}

export type RequestInterceptor = (
  url: string,
  config: RequestConfig,
) =>
  | Promise<{ url: string; config: RequestConfig }>
  | { url: string; config: RequestConfig };
export type ResponseInterceptor = (
  response: Response,
  data: any,
) => Promise<any> | any;
export type ErrorInterceptor = (error: ApiError) => Promise<void> | void;

export interface ClientConfig {
  baseUrl?: string;
  defaultHeaders?: Record<string, string>;
  defaultTimeoutMs?: number;
}

/**
 * Reusable & Universal Fetch API Client Blueprint.
 * Can be instantiated with custom base URL or used with the default singleton.
 */
export class FetchApiClient {
  private baseUrl: string;
  private defaultHeaders: Record<string, string>;
  private defaultTimeoutMs: number;
  private requestInterceptors: RequestInterceptor[] = [];
  private responseInterceptors: ResponseInterceptor[] = [];
  private errorInterceptors: ErrorInterceptor[] = [];

  constructor(config: ClientConfig = {}) {
    // If VITE_API_BASE_URL is provided, use it; otherwise fallback to relative URL (leveraging Vite dev proxy)
    const envBaseUrl =
      typeof import.meta !== "undefined" && import.meta.env?.VITE_API_BASE_URL
        ? import.meta.env.VITE_API_BASE_URL
        : "";
    this.baseUrl = config.baseUrl ?? envBaseUrl;
    this.defaultHeaders = {
      Accept: "application/json",
      ...config.defaultHeaders,
    };
    this.defaultTimeoutMs = config.defaultTimeoutMs ?? 30000; // 30s default
  }

  /**
   * Register a request interceptor (e.g. for attaching Bearer tokens or request tracking)
   */
  public addRequestInterceptor(interceptor: RequestInterceptor): () => void {
    this.requestInterceptors.push(interceptor);
    return () => {
      this.requestInterceptors = this.requestInterceptors.filter(
        (i) => i !== interceptor,
      );
    };
  }

  /**
   * Register a response interceptor
   */
  public addResponseInterceptor(interceptor: ResponseInterceptor): () => void {
    this.responseInterceptors.push(interceptor);
    return () => {
      this.responseInterceptors = this.responseInterceptors.filter(
        (i) => i !== interceptor,
      );
    };
  }

  /**
   * Register a global error interceptor
   */
  public addErrorInterceptor(interceptor: ErrorInterceptor): () => void {
    this.errorInterceptors.push(interceptor);
    return () => {
      this.errorInterceptors = this.errorInterceptors.filter(
        (i) => i !== interceptor,
      );
    };
  }

  /**
   * Build full URL with serialized query parameters
   */
  private buildUrl(endpoint: string, params?: Record<string, any>): string {
    const cleanEndpoint = endpoint.startsWith("/") ? endpoint : `/${endpoint}`;
    let fullUrl = `${this.baseUrl}${cleanEndpoint}`;

    if (!params || Object.keys(params).length === 0) {
      return fullUrl;
    }

    const searchParams = new URLSearchParams();
    for (const [key, value] of Object.entries(params)) {
      if (value !== undefined && value !== null && value !== "") {
        if (Array.isArray(value)) {
          value.forEach((val) => searchParams.append(key, String(val)));
        } else {
          searchParams.append(key, String(value));
        }
      }
    }

    const queryString = searchParams.toString();
    return queryString ? `${fullUrl}?${queryString}` : fullUrl;
  }

  /**
   * Core request execution logic
   */
  public async request<T = any>(
    endpoint: string,
    options: RequestConfig = {},
  ): Promise<T> {
    let config: RequestConfig = {
      ...options,
      headers: {
        ...this.defaultHeaders,
        ...options.headers,
      },
    };

    let targetUrl = this.buildUrl(endpoint, config.params);

    // Apply request interceptors
    for (const interceptor of this.requestInterceptors) {
      const intercepted = await interceptor(targetUrl, config);
      targetUrl = intercepted.url;
      config = intercepted.config;
    }

    // Setup Timeout with AbortController
    const controller = new AbortController();
    const timeoutDuration = config.timeoutMs || this.defaultTimeoutMs;
    const timeoutId = setTimeout(() => controller.abort(), timeoutDuration);

    if (config.signal) {
      config.signal.addEventListener("abort", () => controller.abort());
    }

    const method = (config.method || "GET").toUpperCase();

    try {
      if (import.meta.env.DEV) {
        console.debug(`🌐 [API Request] ${method} ${targetUrl}`);
      }

      const response = await fetch(targetUrl, {
        ...config,
        credentials: config.credentials ?? "include",
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      // Handle non-JSON responses (e.g. PDF blobs, binary data)
      const contentType = response.headers.get("content-type") || "";
      let data: any = null;

      if (contentType.includes("application/json")) {
        data = await response.json().catch(() => null);
      } else if (
        contentType.includes("application/pdf") ||
        contentType.includes("octet-stream")
      ) {
        data = await response.blob();
      } else {
        data = await response.text();
      }

      // Check HTTP error status or backend explicit failure payload
      if (!response.ok) {
        const errorMsg =
          data?.message ||
          (Array.isArray(data?.message) ? data.message.join(", ") : null) ||
          response.statusText;

        const validationErrors = data?.errors || null;

        const apiError = new ApiError({
          message: typeof errorMsg === "string" ? errorMsg : undefined,
          statusCode: response.status,
          statusText: response.statusText,
          endpoint,
          method,
          rawResponse: data,
          validationErrors,
        });

        // Trigger error interceptors
        for (const errInterceptor of this.errorInterceptors) {
          await errInterceptor(apiError);
        }

        throw apiError;
      }

      // Apply response interceptors
      let finalData = data;
      for (const resInterceptor of this.responseInterceptors) {
        finalData = await resInterceptor(response, finalData);
      }

      return finalData as T;
    } catch (err: any) {
      clearTimeout(timeoutId);
      const standardError = parseApiError(err, { endpoint, method });

      // Run error interceptors if not already run
      if (!(err instanceof ApiError)) {
        for (const errInterceptor of this.errorInterceptors) {
          await errInterceptor(standardError);
        }
      }

      throw standardError;
    }
  }

  // ============================================================
  // Convenience HTTP Methods
  // ============================================================

  public async get<T = any>(
    endpoint: string,
    params?: Record<string, any>,
    config: Omit<RequestConfig, "params" | "method"> = {},
  ): Promise<T> {
    return this.request<T>(endpoint, {
      ...config,
      method: "GET",
      params,
    });
  }

  public async post<T = any>(
    endpoint: string,
    body?: any,
    config: Omit<RequestConfig, "method" | "body"> = {},
  ): Promise<T> {
    return this.request<T>(endpoint, {
      ...config,
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...config.headers,
      },
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
  }

  public async put<T = any>(
    endpoint: string,
    body?: any,
    config: Omit<RequestConfig, "method" | "body"> = {},
  ): Promise<T> {
    return this.request<T>(endpoint, {
      ...config,
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        ...config.headers,
      },
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
  }

  public async patch<T = any>(
    endpoint: string,
    body?: any,
    config: Omit<RequestConfig, "method" | "body"> = {},
  ): Promise<T> {
    return this.request<T>(endpoint, {
      ...config,
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        ...config.headers,
      },
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
  }

  public async delete<T = any>(
    endpoint: string,
    params?: Record<string, any>,
    config: Omit<RequestConfig, "params" | "method"> = {},
  ): Promise<T> {
    return this.request<T>(endpoint, {
      ...config,
      method: "DELETE",
      params,
    });
  }

  /**
   * Upload files using multipart/form-data
   * Automatically strips Content-Type so browser sets correct boundary
   */
  public async upload<T = any>(
    endpoint: string,
    formData: FormData,
    config: Omit<RequestConfig, "method" | "body"> = {},
  ): Promise<T> {
    const headers = { ...config.headers };
    // Let browser set the multipart boundary automatically
    delete (headers as Record<string, any>)["Content-Type"];

    return this.request<T>(endpoint, {
      ...config,
      method: "POST",
      headers,
      body: formData,
    });
  }
}

// Export default singleton instance
export const apiClient = new FetchApiClient();
