/** @format */

/**
 * Custom Error Class specifically designed for API requests.
 * Provides both user-friendly messages for the UI and deep debugging info for developers.
 */
export class ApiError extends Error {
  public readonly statusCode: number;
  public readonly statusText: string;
  public readonly endpoint?: string;
  public readonly method?: string;
  public readonly rawResponse?: any;
  public readonly validationErrors?: any;
  public readonly timestamp: string;
  public readonly userMessage: string;
  public readonly isNetworkError: boolean;

  constructor({
    message,
    statusCode = 500,
    statusText = 'Internal Server Error',
    endpoint,
    method,
    rawResponse,
    validationErrors,
    isNetworkError = false,
  }: {
    message?: string;
    statusCode?: number;
    statusText?: string;
    endpoint?: string;
    method?: string;
    rawResponse?: any;
    validationErrors?: any;
    isNetworkError?: boolean;
  }) {
    super(message || getDefaultUserMessage(statusCode, isNetworkError));
    this.name = 'ApiError';
    this.statusCode = statusCode;
    this.statusText = statusText;
    this.endpoint = endpoint;
    this.method = method;
    this.rawResponse = rawResponse;
    this.validationErrors = validationErrors;
    this.isNetworkError = isNetworkError;
    this.timestamp = new Date().toISOString();

    // Generate human-friendly message for UI display
    this.userMessage =
      message || getDefaultUserMessage(statusCode, isNetworkError);

    // Maintains proper stack trace (V8 engines)
    if (typeof (Error as any).captureStackTrace === 'function') {
      (Error as any).captureStackTrace(this, ApiError);
    }
  }

  /**
   * Developer friendly formatted summary for debugging.
   */
  public toDebugString(): string {
    return `[ApiError ${this.statusCode}]: ${this.method?.toUpperCase()} ${this.endpoint} -> ${this.message}`;
  }
}

/**
 * Maps HTTP status codes to user-friendly messages in Indonesian.
 */
function getDefaultUserMessage(statusCode: number, isNetworkError: boolean): string {
  if (isNetworkError) {
    return 'Gagal terhubung ke server. Periksa koneksi internet atau pastikan backend server aktif.';
  }

  switch (statusCode) {
    case 400:
      return 'Permintaan tidak valid. Mohon periksa kembali data yang dimasukkan.';
    case 401:
      return 'Sesi Anda telah berakhir atau belum terautentikasi. Silakan login kembali.';
    case 403:
      return 'Anda tidak memiliki hak akses untuk melakukan aksi ini.';
    case 404:
      return 'Data atau endpoint yang diminta tidak ditemukan.';
    case 409:
      return 'Terjadi konflik data (misalnya email/username sudah terdaftar).';
    case 422:
      return 'Validasi data gagal. Pastikan format input sudah sesuai.';
    case 502:
    case 503:
      return 'Layanan server atau bot pihak ketiga saat ini belum siap. Coba lagi dalam beberapa saat.';
    case 504:
      return 'Koneksi ke server timeout (melebihi batas waktu). Silakan coba lagi.';
    case 500:
    default:
      return 'Terjadi kendala pada server backend. Silakan coba kembali nanti.';
  }
}

/**
 * Extracts and formats any thrown error into a standardized ApiError.
 * Friendly for users (UI alerts) and detailed for developers (console grouping).
 */
export function parseApiError(error: unknown, context?: { endpoint?: string; method?: string }): ApiError {
  if (error instanceof ApiError) {
    logErrorForDeveloper(error);
    return error;
  }

  let statusCode = 500;
  let statusText = 'Error';
  let message = '';
  let rawResponse: any = null;
  let validationErrors: any = null;
  let isNetworkError = false;

  if (error instanceof TypeError && error.message.toLowerCase().includes('fetch')) {
    isNetworkError = true;
    statusCode = 0;
    statusText = 'Network Error';
    message = 'Gagal terhubung ke server backend. Pastikan server aktif di http://localhost:3000';
  } else if (error instanceof DOMException && error.name === 'AbortError') {
    statusCode = 408;
    statusText = 'Request Timeout';
    message = 'Permintaan dibatalkan karena melebihi batas waktu (timeout).';
  } else if (error instanceof Error) {
    message = error.message;
  } else if (typeof error === 'string') {
    message = error;
  } else {
    message = 'Terjadi kesalahan yang tidak terduga.';
  }

  const apiError = new ApiError({
    message,
    statusCode,
    statusText,
    endpoint: context?.endpoint,
    method: context?.method,
    rawResponse,
    validationErrors,
    isNetworkError,
  });

  logErrorForDeveloper(apiError);
  return apiError;
}

/**
 * Logs developer-friendly details in development environment.
 */
function logErrorForDeveloper(err: ApiError): void {
  // Only verbose log in dev mode or when explicitly turned on
  if (import.meta.env.DEV) {
    console.groupCollapsed(`🚨 [API Error] ${err.method || 'REQ'} ${err.endpoint || ''} - Status: ${err.statusCode}`);
    console.error('User Message:', err.userMessage);
    console.error('Developer Message:', err.message);
    if (err.rawResponse) {
      console.error('Raw Backend Payload:', err.rawResponse);
    }
    if (err.validationErrors) {
      console.warn('Validation Errors:', err.validationErrors);
    }
    console.error('Stack:', err.stack);
    console.groupEnd();
  }
}
