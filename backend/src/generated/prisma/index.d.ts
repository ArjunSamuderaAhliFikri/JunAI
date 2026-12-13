
/**
 * Client
**/

import * as runtime from './runtime/client.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model Role
 * 
 */
export type Role = $Result.DefaultSelection<Prisma.$RolePayload>
/**
 * Model User
 * 
 */
export type User = $Result.DefaultSelection<Prisma.$UserPayload>
/**
 * Model GoogleMeetCredential
 * 
 */
export type GoogleMeetCredential = $Result.DefaultSelection<Prisma.$GoogleMeetCredentialPayload>
/**
 * Model GoogleMeetSession
 * 
 */
export type GoogleMeetSession = $Result.DefaultSelection<Prisma.$GoogleMeetSessionPayload>
/**
 * Model MeetWise
 * 
 */
export type MeetWise = $Result.DefaultSelection<Prisma.$MeetWisePayload>
/**
 * Model DocumentHistory
 * 
 */
export type DocumentHistory = $Result.DefaultSelection<Prisma.$DocumentHistoryPayload>
/**
 * Model Notification
 * 
 */
export type Notification = $Result.DefaultSelection<Prisma.$NotificationPayload>
/**
 * Model Reminder
 * 
 */
export type Reminder = $Result.DefaultSelection<Prisma.$ReminderPayload>
/**
 * Model FollowUp
 * 
 */
export type FollowUp = $Result.DefaultSelection<Prisma.$FollowUpPayload>
/**
 * Model Task
 * 
 */
export type Task = $Result.DefaultSelection<Prisma.$TaskPayload>
/**
 * Model ChatSubReminderHistory
 * 
 */
export type ChatSubReminderHistory = $Result.DefaultSelection<Prisma.$ChatSubReminderHistoryPayload>
/**
 * Model ChatReminderHistoryDetail
 * 
 */
export type ChatReminderHistoryDetail = $Result.DefaultSelection<Prisma.$ChatReminderHistoryDetailPayload>
/**
 * Model notification_fd
 * 
 */
export type notification_fd = $Result.DefaultSelection<Prisma.$notification_fdPayload>

/**
 * Enums
 */
export namespace $Enums {
  export const ReminderTypeName: {
  KICK_OFF: 'KICK_OFF',
  DEADLINE: 'DEADLINE',
  FOLLOW_UP: 'FOLLOW_UP',
  CUSTOM: 'CUSTOM'
};

export type ReminderTypeName = (typeof ReminderTypeName)[keyof typeof ReminderTypeName]


export const NotificationTypeName: {
  MEETING_REMINDER: 'MEETING_REMINDER',
  MEETING_STARTED: 'MEETING_STARTED',
  MEETING_ENDED: 'MEETING_ENDED'
};

export type NotificationTypeName = (typeof NotificationTypeName)[keyof typeof NotificationTypeName]


export const FollowUpPriorityName: {
  HIGH: 'HIGH',
  MEDIUM: 'MEDIUM',
  LOW: 'LOW'
};

export type FollowUpPriorityName = (typeof FollowUpPriorityName)[keyof typeof FollowUpPriorityName]


export const FollowUpStatusName: {
  TODO: 'TODO',
  IN_PROGRESS: 'IN_PROGRESS',
  DONE: 'DONE'
};

export type FollowUpStatusName = (typeof FollowUpStatusName)[keyof typeof FollowUpStatusName]


export const StatusUserName: {
  ACTIVE: 'ACTIVE',
  INACTIVE: 'INACTIVE',
  SUSPENDED: 'SUSPENDED'
};

export type StatusUserName = (typeof StatusUserName)[keyof typeof StatusUserName]

}

export type ReminderTypeName = $Enums.ReminderTypeName

export const ReminderTypeName: typeof $Enums.ReminderTypeName

export type NotificationTypeName = $Enums.NotificationTypeName

export const NotificationTypeName: typeof $Enums.NotificationTypeName

export type FollowUpPriorityName = $Enums.FollowUpPriorityName

export const FollowUpPriorityName: typeof $Enums.FollowUpPriorityName

export type FollowUpStatusName = $Enums.FollowUpStatusName

export const FollowUpStatusName: typeof $Enums.FollowUpStatusName

export type StatusUserName = $Enums.StatusUserName

export const StatusUserName: typeof $Enums.StatusUserName

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient({
 *   adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL })
 * })
 * // Fetch zero or more Roles
 * const roles = await prisma.role.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://pris.ly/d/client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  const U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   *
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient({
   *   adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL })
   * })
   * // Fetch zero or more Roles
   * const roles = await prisma.role.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://pris.ly/d/client).
   */

  constructor(optionsArg ?: Prisma.PrismaClientConstructorArgs<ClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/orm/prisma-client/queries/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>

  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.role`: Exposes CRUD operations for the **Role** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Roles
    * const roles = await prisma.role.findMany()
    * ```
    */
  get role(): Prisma.RoleDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.user`: Exposes CRUD operations for the **User** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Users
    * const users = await prisma.user.findMany()
    * ```
    */
  get user(): Prisma.UserDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.googleMeetCredential`: Exposes CRUD operations for the **GoogleMeetCredential** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more GoogleMeetCredentials
    * const googleMeetCredentials = await prisma.googleMeetCredential.findMany()
    * ```
    */
  get googleMeetCredential(): Prisma.GoogleMeetCredentialDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.googleMeetSession`: Exposes CRUD operations for the **GoogleMeetSession** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more GoogleMeetSessions
    * const googleMeetSessions = await prisma.googleMeetSession.findMany()
    * ```
    */
  get googleMeetSession(): Prisma.GoogleMeetSessionDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.meetWise`: Exposes CRUD operations for the **MeetWise** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more MeetWises
    * const meetWises = await prisma.meetWise.findMany()
    * ```
    */
  get meetWise(): Prisma.MeetWiseDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.documentHistory`: Exposes CRUD operations for the **DocumentHistory** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more DocumentHistories
    * const documentHistories = await prisma.documentHistory.findMany()
    * ```
    */
  get documentHistory(): Prisma.DocumentHistoryDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.notification`: Exposes CRUD operations for the **Notification** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Notifications
    * const notifications = await prisma.notification.findMany()
    * ```
    */
  get notification(): Prisma.NotificationDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.reminder`: Exposes CRUD operations for the **Reminder** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Reminders
    * const reminders = await prisma.reminder.findMany()
    * ```
    */
  get reminder(): Prisma.ReminderDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.followUp`: Exposes CRUD operations for the **FollowUp** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more FollowUps
    * const followUps = await prisma.followUp.findMany()
    * ```
    */
  get followUp(): Prisma.FollowUpDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.task`: Exposes CRUD operations for the **Task** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Tasks
    * const tasks = await prisma.task.findMany()
    * ```
    */
  get task(): Prisma.TaskDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.chatSubReminderHistory`: Exposes CRUD operations for the **ChatSubReminderHistory** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ChatSubReminderHistories
    * const chatSubReminderHistories = await prisma.chatSubReminderHistory.findMany()
    * ```
    */
  get chatSubReminderHistory(): Prisma.ChatSubReminderHistoryDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.chatReminderHistoryDetail`: Exposes CRUD operations for the **ChatReminderHistoryDetail** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ChatReminderHistoryDetails
    * const chatReminderHistoryDetails = await prisma.chatReminderHistoryDetail.findMany()
    * ```
    */
  get chatReminderHistoryDetail(): Prisma.ChatReminderHistoryDetailDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.notification_fd`: Exposes CRUD operations for the **notification_fd** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Notification_fds
    * const notification_fds = await prisma.notification_fd.findMany()
    * ```
    */
  get notification_fd(): Prisma.notification_fdDelegate<ExtArgs, ClientOptions>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 7.10.1
   * Query Engine version: d1b3f377ca835d73fd50954a5e22128b9ebdd6b8
   */
  export type PrismaVersion = {
    client: string
    engine: string
  }

  export const prismaVersion: PrismaVersion

  /**
   * Utility Types
   */


  export import Bytes = runtime.Bytes
  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * Resolved type of the argument passed to the `PrismaClient` constructor.
   *
   * When called without a narrower options type (the common case), this resolves
   * to `PrismaClientOptions` directly, which produces a clear TypeScript error
   * message (`not assignable to parameter of type 'PrismaClientOptions'`) when
   * the argument is missing or incomplete. When the user supplies a narrower
   * options type (e.g. via a literal), it falls back to `Subset` to keep
   * filtering out unknown properties.
   */
  export type PrismaClientConstructorArgs<Options extends PrismaClientOptions> =
    [PrismaClientOptions] extends [Options] ? PrismaClientOptions : Subset<Options, PrismaClientOptions>;

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      ((Without<T, U> & U) | (Without<U, T> & T)) & object
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? P : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    Role: 'Role',
    User: 'User',
    GoogleMeetCredential: 'GoogleMeetCredential',
    GoogleMeetSession: 'GoogleMeetSession',
    MeetWise: 'MeetWise',
    DocumentHistory: 'DocumentHistory',
    Notification: 'Notification',
    Reminder: 'Reminder',
    FollowUp: 'FollowUp',
    Task: 'Task',
    ChatSubReminderHistory: 'ChatSubReminderHistory',
    ChatReminderHistoryDetail: 'ChatReminderHistoryDetail',
    notification_fd: 'notification_fd'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]



  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "role" | "user" | "googleMeetCredential" | "googleMeetSession" | "meetWise" | "documentHistory" | "notification" | "reminder" | "followUp" | "task" | "chatSubReminderHistory" | "chatReminderHistoryDetail" | "notification_fd"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      Role: {
        payload: Prisma.$RolePayload<ExtArgs>
        fields: Prisma.RoleFieldRefs
        operations: {
          findUnique: {
            args: Prisma.RoleFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RolePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.RoleFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RolePayload>
          }
          findFirst: {
            args: Prisma.RoleFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RolePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.RoleFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RolePayload>
          }
          findMany: {
            args: Prisma.RoleFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RolePayload>[]
          }
          create: {
            args: Prisma.RoleCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RolePayload>
          }
          createMany: {
            args: Prisma.RoleCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.RoleCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RolePayload>[]
          }
          delete: {
            args: Prisma.RoleDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RolePayload>
          }
          update: {
            args: Prisma.RoleUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RolePayload>
          }
          deleteMany: {
            args: Prisma.RoleDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.RoleUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.RoleUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RolePayload>[]
          }
          upsert: {
            args: Prisma.RoleUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RolePayload>
          }
          aggregate: {
            args: Prisma.RoleAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateRole>
          }
          groupBy: {
            args: Prisma.RoleGroupByArgs<ExtArgs>
            result: $Utils.Optional<RoleGroupByOutputType>[]
          }
          count: {
            args: Prisma.RoleCountArgs<ExtArgs>
            result: $Utils.Optional<RoleCountAggregateOutputType> | number
          }
        }
      }
      User: {
        payload: Prisma.$UserPayload<ExtArgs>
        fields: Prisma.UserFieldRefs
        operations: {
          findUnique: {
            args: Prisma.UserFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.UserFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          findFirst: {
            args: Prisma.UserFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.UserFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          findMany: {
            args: Prisma.UserFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          create: {
            args: Prisma.UserCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          createMany: {
            args: Prisma.UserCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.UserCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          delete: {
            args: Prisma.UserDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          update: {
            args: Prisma.UserUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          deleteMany: {
            args: Prisma.UserDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.UserUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.UserUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          upsert: {
            args: Prisma.UserUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          aggregate: {
            args: Prisma.UserAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateUser>
          }
          groupBy: {
            args: Prisma.UserGroupByArgs<ExtArgs>
            result: $Utils.Optional<UserGroupByOutputType>[]
          }
          count: {
            args: Prisma.UserCountArgs<ExtArgs>
            result: $Utils.Optional<UserCountAggregateOutputType> | number
          }
        }
      }
      GoogleMeetCredential: {
        payload: Prisma.$GoogleMeetCredentialPayload<ExtArgs>
        fields: Prisma.GoogleMeetCredentialFieldRefs
        operations: {
          findUnique: {
            args: Prisma.GoogleMeetCredentialFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GoogleMeetCredentialPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.GoogleMeetCredentialFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GoogleMeetCredentialPayload>
          }
          findFirst: {
            args: Prisma.GoogleMeetCredentialFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GoogleMeetCredentialPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.GoogleMeetCredentialFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GoogleMeetCredentialPayload>
          }
          findMany: {
            args: Prisma.GoogleMeetCredentialFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GoogleMeetCredentialPayload>[]
          }
          create: {
            args: Prisma.GoogleMeetCredentialCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GoogleMeetCredentialPayload>
          }
          createMany: {
            args: Prisma.GoogleMeetCredentialCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.GoogleMeetCredentialCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GoogleMeetCredentialPayload>[]
          }
          delete: {
            args: Prisma.GoogleMeetCredentialDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GoogleMeetCredentialPayload>
          }
          update: {
            args: Prisma.GoogleMeetCredentialUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GoogleMeetCredentialPayload>
          }
          deleteMany: {
            args: Prisma.GoogleMeetCredentialDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.GoogleMeetCredentialUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.GoogleMeetCredentialUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GoogleMeetCredentialPayload>[]
          }
          upsert: {
            args: Prisma.GoogleMeetCredentialUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GoogleMeetCredentialPayload>
          }
          aggregate: {
            args: Prisma.GoogleMeetCredentialAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateGoogleMeetCredential>
          }
          groupBy: {
            args: Prisma.GoogleMeetCredentialGroupByArgs<ExtArgs>
            result: $Utils.Optional<GoogleMeetCredentialGroupByOutputType>[]
          }
          count: {
            args: Prisma.GoogleMeetCredentialCountArgs<ExtArgs>
            result: $Utils.Optional<GoogleMeetCredentialCountAggregateOutputType> | number
          }
        }
      }
      GoogleMeetSession: {
        payload: Prisma.$GoogleMeetSessionPayload<ExtArgs>
        fields: Prisma.GoogleMeetSessionFieldRefs
        operations: {
          findUnique: {
            args: Prisma.GoogleMeetSessionFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GoogleMeetSessionPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.GoogleMeetSessionFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GoogleMeetSessionPayload>
          }
          findFirst: {
            args: Prisma.GoogleMeetSessionFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GoogleMeetSessionPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.GoogleMeetSessionFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GoogleMeetSessionPayload>
          }
          findMany: {
            args: Prisma.GoogleMeetSessionFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GoogleMeetSessionPayload>[]
          }
          create: {
            args: Prisma.GoogleMeetSessionCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GoogleMeetSessionPayload>
          }
          createMany: {
            args: Prisma.GoogleMeetSessionCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.GoogleMeetSessionCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GoogleMeetSessionPayload>[]
          }
          delete: {
            args: Prisma.GoogleMeetSessionDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GoogleMeetSessionPayload>
          }
          update: {
            args: Prisma.GoogleMeetSessionUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GoogleMeetSessionPayload>
          }
          deleteMany: {
            args: Prisma.GoogleMeetSessionDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.GoogleMeetSessionUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.GoogleMeetSessionUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GoogleMeetSessionPayload>[]
          }
          upsert: {
            args: Prisma.GoogleMeetSessionUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GoogleMeetSessionPayload>
          }
          aggregate: {
            args: Prisma.GoogleMeetSessionAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateGoogleMeetSession>
          }
          groupBy: {
            args: Prisma.GoogleMeetSessionGroupByArgs<ExtArgs>
            result: $Utils.Optional<GoogleMeetSessionGroupByOutputType>[]
          }
          count: {
            args: Prisma.GoogleMeetSessionCountArgs<ExtArgs>
            result: $Utils.Optional<GoogleMeetSessionCountAggregateOutputType> | number
          }
        }
      }
      MeetWise: {
        payload: Prisma.$MeetWisePayload<ExtArgs>
        fields: Prisma.MeetWiseFieldRefs
        operations: {
          findUnique: {
            args: Prisma.MeetWiseFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MeetWisePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.MeetWiseFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MeetWisePayload>
          }
          findFirst: {
            args: Prisma.MeetWiseFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MeetWisePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.MeetWiseFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MeetWisePayload>
          }
          findMany: {
            args: Prisma.MeetWiseFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MeetWisePayload>[]
          }
          create: {
            args: Prisma.MeetWiseCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MeetWisePayload>
          }
          createMany: {
            args: Prisma.MeetWiseCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.MeetWiseCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MeetWisePayload>[]
          }
          delete: {
            args: Prisma.MeetWiseDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MeetWisePayload>
          }
          update: {
            args: Prisma.MeetWiseUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MeetWisePayload>
          }
          deleteMany: {
            args: Prisma.MeetWiseDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.MeetWiseUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.MeetWiseUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MeetWisePayload>[]
          }
          upsert: {
            args: Prisma.MeetWiseUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MeetWisePayload>
          }
          aggregate: {
            args: Prisma.MeetWiseAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateMeetWise>
          }
          groupBy: {
            args: Prisma.MeetWiseGroupByArgs<ExtArgs>
            result: $Utils.Optional<MeetWiseGroupByOutputType>[]
          }
          count: {
            args: Prisma.MeetWiseCountArgs<ExtArgs>
            result: $Utils.Optional<MeetWiseCountAggregateOutputType> | number
          }
        }
      }
      DocumentHistory: {
        payload: Prisma.$DocumentHistoryPayload<ExtArgs>
        fields: Prisma.DocumentHistoryFieldRefs
        operations: {
          findUnique: {
            args: Prisma.DocumentHistoryFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DocumentHistoryPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.DocumentHistoryFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DocumentHistoryPayload>
          }
          findFirst: {
            args: Prisma.DocumentHistoryFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DocumentHistoryPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.DocumentHistoryFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DocumentHistoryPayload>
          }
          findMany: {
            args: Prisma.DocumentHistoryFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DocumentHistoryPayload>[]
          }
          create: {
            args: Prisma.DocumentHistoryCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DocumentHistoryPayload>
          }
          createMany: {
            args: Prisma.DocumentHistoryCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.DocumentHistoryCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DocumentHistoryPayload>[]
          }
          delete: {
            args: Prisma.DocumentHistoryDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DocumentHistoryPayload>
          }
          update: {
            args: Prisma.DocumentHistoryUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DocumentHistoryPayload>
          }
          deleteMany: {
            args: Prisma.DocumentHistoryDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.DocumentHistoryUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.DocumentHistoryUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DocumentHistoryPayload>[]
          }
          upsert: {
            args: Prisma.DocumentHistoryUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DocumentHistoryPayload>
          }
          aggregate: {
            args: Prisma.DocumentHistoryAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateDocumentHistory>
          }
          groupBy: {
            args: Prisma.DocumentHistoryGroupByArgs<ExtArgs>
            result: $Utils.Optional<DocumentHistoryGroupByOutputType>[]
          }
          count: {
            args: Prisma.DocumentHistoryCountArgs<ExtArgs>
            result: $Utils.Optional<DocumentHistoryCountAggregateOutputType> | number
          }
        }
      }
      Notification: {
        payload: Prisma.$NotificationPayload<ExtArgs>
        fields: Prisma.NotificationFieldRefs
        operations: {
          findUnique: {
            args: Prisma.NotificationFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NotificationPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.NotificationFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NotificationPayload>
          }
          findFirst: {
            args: Prisma.NotificationFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NotificationPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.NotificationFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NotificationPayload>
          }
          findMany: {
            args: Prisma.NotificationFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NotificationPayload>[]
          }
          create: {
            args: Prisma.NotificationCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NotificationPayload>
          }
          createMany: {
            args: Prisma.NotificationCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.NotificationCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NotificationPayload>[]
          }
          delete: {
            args: Prisma.NotificationDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NotificationPayload>
          }
          update: {
            args: Prisma.NotificationUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NotificationPayload>
          }
          deleteMany: {
            args: Prisma.NotificationDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.NotificationUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.NotificationUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NotificationPayload>[]
          }
          upsert: {
            args: Prisma.NotificationUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NotificationPayload>
          }
          aggregate: {
            args: Prisma.NotificationAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateNotification>
          }
          groupBy: {
            args: Prisma.NotificationGroupByArgs<ExtArgs>
            result: $Utils.Optional<NotificationGroupByOutputType>[]
          }
          count: {
            args: Prisma.NotificationCountArgs<ExtArgs>
            result: $Utils.Optional<NotificationCountAggregateOutputType> | number
          }
        }
      }
      Reminder: {
        payload: Prisma.$ReminderPayload<ExtArgs>
        fields: Prisma.ReminderFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ReminderFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReminderPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ReminderFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReminderPayload>
          }
          findFirst: {
            args: Prisma.ReminderFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReminderPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ReminderFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReminderPayload>
          }
          findMany: {
            args: Prisma.ReminderFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReminderPayload>[]
          }
          create: {
            args: Prisma.ReminderCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReminderPayload>
          }
          createMany: {
            args: Prisma.ReminderCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ReminderCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReminderPayload>[]
          }
          delete: {
            args: Prisma.ReminderDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReminderPayload>
          }
          update: {
            args: Prisma.ReminderUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReminderPayload>
          }
          deleteMany: {
            args: Prisma.ReminderDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ReminderUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ReminderUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReminderPayload>[]
          }
          upsert: {
            args: Prisma.ReminderUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReminderPayload>
          }
          aggregate: {
            args: Prisma.ReminderAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateReminder>
          }
          groupBy: {
            args: Prisma.ReminderGroupByArgs<ExtArgs>
            result: $Utils.Optional<ReminderGroupByOutputType>[]
          }
          count: {
            args: Prisma.ReminderCountArgs<ExtArgs>
            result: $Utils.Optional<ReminderCountAggregateOutputType> | number
          }
        }
      }
      FollowUp: {
        payload: Prisma.$FollowUpPayload<ExtArgs>
        fields: Prisma.FollowUpFieldRefs
        operations: {
          findUnique: {
            args: Prisma.FollowUpFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FollowUpPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.FollowUpFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FollowUpPayload>
          }
          findFirst: {
            args: Prisma.FollowUpFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FollowUpPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.FollowUpFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FollowUpPayload>
          }
          findMany: {
            args: Prisma.FollowUpFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FollowUpPayload>[]
          }
          create: {
            args: Prisma.FollowUpCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FollowUpPayload>
          }
          createMany: {
            args: Prisma.FollowUpCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.FollowUpCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FollowUpPayload>[]
          }
          delete: {
            args: Prisma.FollowUpDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FollowUpPayload>
          }
          update: {
            args: Prisma.FollowUpUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FollowUpPayload>
          }
          deleteMany: {
            args: Prisma.FollowUpDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.FollowUpUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.FollowUpUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FollowUpPayload>[]
          }
          upsert: {
            args: Prisma.FollowUpUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FollowUpPayload>
          }
          aggregate: {
            args: Prisma.FollowUpAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateFollowUp>
          }
          groupBy: {
            args: Prisma.FollowUpGroupByArgs<ExtArgs>
            result: $Utils.Optional<FollowUpGroupByOutputType>[]
          }
          count: {
            args: Prisma.FollowUpCountArgs<ExtArgs>
            result: $Utils.Optional<FollowUpCountAggregateOutputType> | number
          }
        }
      }
      Task: {
        payload: Prisma.$TaskPayload<ExtArgs>
        fields: Prisma.TaskFieldRefs
        operations: {
          findUnique: {
            args: Prisma.TaskFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TaskPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.TaskFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TaskPayload>
          }
          findFirst: {
            args: Prisma.TaskFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TaskPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.TaskFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TaskPayload>
          }
          findMany: {
            args: Prisma.TaskFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TaskPayload>[]
          }
          create: {
            args: Prisma.TaskCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TaskPayload>
          }
          createMany: {
            args: Prisma.TaskCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.TaskCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TaskPayload>[]
          }
          delete: {
            args: Prisma.TaskDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TaskPayload>
          }
          update: {
            args: Prisma.TaskUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TaskPayload>
          }
          deleteMany: {
            args: Prisma.TaskDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.TaskUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.TaskUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TaskPayload>[]
          }
          upsert: {
            args: Prisma.TaskUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TaskPayload>
          }
          aggregate: {
            args: Prisma.TaskAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateTask>
          }
          groupBy: {
            args: Prisma.TaskGroupByArgs<ExtArgs>
            result: $Utils.Optional<TaskGroupByOutputType>[]
          }
          count: {
            args: Prisma.TaskCountArgs<ExtArgs>
            result: $Utils.Optional<TaskCountAggregateOutputType> | number
          }
        }
      }
      ChatSubReminderHistory: {
        payload: Prisma.$ChatSubReminderHistoryPayload<ExtArgs>
        fields: Prisma.ChatSubReminderHistoryFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ChatSubReminderHistoryFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ChatSubReminderHistoryPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ChatSubReminderHistoryFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ChatSubReminderHistoryPayload>
          }
          findFirst: {
            args: Prisma.ChatSubReminderHistoryFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ChatSubReminderHistoryPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ChatSubReminderHistoryFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ChatSubReminderHistoryPayload>
          }
          findMany: {
            args: Prisma.ChatSubReminderHistoryFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ChatSubReminderHistoryPayload>[]
          }
          create: {
            args: Prisma.ChatSubReminderHistoryCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ChatSubReminderHistoryPayload>
          }
          createMany: {
            args: Prisma.ChatSubReminderHistoryCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ChatSubReminderHistoryCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ChatSubReminderHistoryPayload>[]
          }
          delete: {
            args: Prisma.ChatSubReminderHistoryDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ChatSubReminderHistoryPayload>
          }
          update: {
            args: Prisma.ChatSubReminderHistoryUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ChatSubReminderHistoryPayload>
          }
          deleteMany: {
            args: Prisma.ChatSubReminderHistoryDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ChatSubReminderHistoryUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ChatSubReminderHistoryUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ChatSubReminderHistoryPayload>[]
          }
          upsert: {
            args: Prisma.ChatSubReminderHistoryUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ChatSubReminderHistoryPayload>
          }
          aggregate: {
            args: Prisma.ChatSubReminderHistoryAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateChatSubReminderHistory>
          }
          groupBy: {
            args: Prisma.ChatSubReminderHistoryGroupByArgs<ExtArgs>
            result: $Utils.Optional<ChatSubReminderHistoryGroupByOutputType>[]
          }
          count: {
            args: Prisma.ChatSubReminderHistoryCountArgs<ExtArgs>
            result: $Utils.Optional<ChatSubReminderHistoryCountAggregateOutputType> | number
          }
        }
      }
      ChatReminderHistoryDetail: {
        payload: Prisma.$ChatReminderHistoryDetailPayload<ExtArgs>
        fields: Prisma.ChatReminderHistoryDetailFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ChatReminderHistoryDetailFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ChatReminderHistoryDetailPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ChatReminderHistoryDetailFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ChatReminderHistoryDetailPayload>
          }
          findFirst: {
            args: Prisma.ChatReminderHistoryDetailFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ChatReminderHistoryDetailPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ChatReminderHistoryDetailFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ChatReminderHistoryDetailPayload>
          }
          findMany: {
            args: Prisma.ChatReminderHistoryDetailFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ChatReminderHistoryDetailPayload>[]
          }
          create: {
            args: Prisma.ChatReminderHistoryDetailCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ChatReminderHistoryDetailPayload>
          }
          createMany: {
            args: Prisma.ChatReminderHistoryDetailCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ChatReminderHistoryDetailCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ChatReminderHistoryDetailPayload>[]
          }
          delete: {
            args: Prisma.ChatReminderHistoryDetailDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ChatReminderHistoryDetailPayload>
          }
          update: {
            args: Prisma.ChatReminderHistoryDetailUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ChatReminderHistoryDetailPayload>
          }
          deleteMany: {
            args: Prisma.ChatReminderHistoryDetailDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ChatReminderHistoryDetailUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ChatReminderHistoryDetailUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ChatReminderHistoryDetailPayload>[]
          }
          upsert: {
            args: Prisma.ChatReminderHistoryDetailUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ChatReminderHistoryDetailPayload>
          }
          aggregate: {
            args: Prisma.ChatReminderHistoryDetailAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateChatReminderHistoryDetail>
          }
          groupBy: {
            args: Prisma.ChatReminderHistoryDetailGroupByArgs<ExtArgs>
            result: $Utils.Optional<ChatReminderHistoryDetailGroupByOutputType>[]
          }
          count: {
            args: Prisma.ChatReminderHistoryDetailCountArgs<ExtArgs>
            result: $Utils.Optional<ChatReminderHistoryDetailCountAggregateOutputType> | number
          }
        }
      }
      notification_fd: {
        payload: Prisma.$notification_fdPayload<ExtArgs>
        fields: Prisma.notification_fdFieldRefs
        operations: {
          findUnique: {
            args: Prisma.notification_fdFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$notification_fdPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.notification_fdFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$notification_fdPayload>
          }
          findFirst: {
            args: Prisma.notification_fdFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$notification_fdPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.notification_fdFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$notification_fdPayload>
          }
          findMany: {
            args: Prisma.notification_fdFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$notification_fdPayload>[]
          }
          create: {
            args: Prisma.notification_fdCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$notification_fdPayload>
          }
          createMany: {
            args: Prisma.notification_fdCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.notification_fdCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$notification_fdPayload>[]
          }
          delete: {
            args: Prisma.notification_fdDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$notification_fdPayload>
          }
          update: {
            args: Prisma.notification_fdUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$notification_fdPayload>
          }
          deleteMany: {
            args: Prisma.notification_fdDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.notification_fdUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.notification_fdUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$notification_fdPayload>[]
          }
          upsert: {
            args: Prisma.notification_fdUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$notification_fdPayload>
          }
          aggregate: {
            args: Prisma.Notification_fdAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateNotification_fd>
          }
          groupBy: {
            args: Prisma.notification_fdGroupByArgs<ExtArgs>
            result: $Utils.Optional<Notification_fdGroupByOutputType>[]
          }
          count: {
            args: Prisma.notification_fdCountArgs<ExtArgs>
            result: $Utils.Optional<Notification_fdCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Shorthand for `emit: 'stdout'`
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events only
     * log: [
     *   { emit: 'event', level: 'query' },
     *   { emit: 'event', level: 'info' },
     *   { emit: 'event', level: 'warn' }
     *   { emit: 'event', level: 'error' }
     * ]
     * 
     * / Emit as events and log to stdout
     * og: [
     *  { emit: 'stdout', level: 'query' },
     *  { emit: 'stdout', level: 'info' },
     *  { emit: 'stdout', level: 'warn' }
     *  { emit: 'stdout', level: 'error' }
     * 
     * ```
     * Read more in our [docs](https://pris.ly/d/logging).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
    /**
     * A driver adapter that PrismaClient uses to connect to your database, such as the ones provided by `@prisma/adapter-pg`, `@prisma/adapter-libsql`, `@prisma/adapter-planetscale`, etc.
     * 
     * A driver adapter is **required** unless you connect to your database through Prisma Accelerate (in which case use `accelerateUrl` instead).
     * 
     * Learn more: https://pris.ly/d/driver-adapters
     * 
     * @example
     * ```ts
     * import { PrismaPg } from '@prisma/adapter-pg'
     * import { PrismaClient } from './generated/prisma/client'
     * 
     * const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL })
     * const prisma = new PrismaClient({ adapter })
     * ```
     */
    adapter?: runtime.SqlDriverAdapterFactory
    /**
     * The Prisma Accelerate connection URL. Use this option to connect to your database through Prisma Accelerate instead of using a driver adapter to connect directly.
     * 
     * Learn more: https://pris.ly/d/accelerate
     */
    accelerateUrl?: string
    /**
     * Global configuration for omitting model fields by default.
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   omit: {
     *     user: {
     *       password: true
     *     }
     *   }
     * })
     * ```
     */
    omit?: Prisma.GlobalOmitConfig
    /**
     * SQL commenter plugins that add metadata to SQL queries as comments.
     * Comments follow the sqlcommenter format: https://google.github.io/sqlcommenter/
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   adapter,
     *   comments: [
     *     traceContext(),
     *     queryInsights(),
     *   ],
     * })
     * ```
     */
    comments?: runtime.SqlCommenterPlugin[]
  }
  export type GlobalOmitConfig = {
    role?: RoleOmit
    user?: UserOmit
    googleMeetCredential?: GoogleMeetCredentialOmit
    googleMeetSession?: GoogleMeetSessionOmit
    meetWise?: MeetWiseOmit
    documentHistory?: DocumentHistoryOmit
    notification?: NotificationOmit
    reminder?: ReminderOmit
    followUp?: FollowUpOmit
    task?: TaskOmit
    chatSubReminderHistory?: ChatSubReminderHistoryOmit
    chatReminderHistoryDetail?: ChatReminderHistoryDetailOmit
    notification_fd?: notification_fdOmit
  }

  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type CheckIsLogLevel<T> = T extends LogLevel ? T : never;

  export type GetLogType<T> = CheckIsLogLevel<
    T extends LogDefinition ? T['level'] : T
  >;

  export type GetEvents<T extends any[]> = T extends Array<LogLevel | LogDefinition>
    ? GetLogType<T[number]>
    : never;

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'updateManyAndReturn'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */


  /**
   * Count Type RoleCountOutputType
   */

  export type RoleCountOutputType = {
    users: number
  }

  export type RoleCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    users?: boolean | RoleCountOutputTypeCountUsersArgs
  }

  // Custom InputTypes
  /**
   * RoleCountOutputType without action
   */
  export type RoleCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RoleCountOutputType
     */
    select?: RoleCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * RoleCountOutputType without action
   */
  export type RoleCountOutputTypeCountUsersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UserWhereInput
  }


  /**
   * Count Type UserCountOutputType
   */

  export type UserCountOutputType = {
    chat_reminder_details: number
    chat_sub_reminder_histories: number
    google_meet_sessions: number
    meetwise_documents: number
    notifications: number
    reminders: number
    assigned_follow_ups: number
    created_follow_ups: number
  }

  export type UserCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    chat_reminder_details?: boolean | UserCountOutputTypeCountChat_reminder_detailsArgs
    chat_sub_reminder_histories?: boolean | UserCountOutputTypeCountChat_sub_reminder_historiesArgs
    google_meet_sessions?: boolean | UserCountOutputTypeCountGoogle_meet_sessionsArgs
    meetwise_documents?: boolean | UserCountOutputTypeCountMeetwise_documentsArgs
    notifications?: boolean | UserCountOutputTypeCountNotificationsArgs
    reminders?: boolean | UserCountOutputTypeCountRemindersArgs
    assigned_follow_ups?: boolean | UserCountOutputTypeCountAssigned_follow_upsArgs
    created_follow_ups?: boolean | UserCountOutputTypeCountCreated_follow_upsArgs
  }

  // Custom InputTypes
  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserCountOutputType
     */
    select?: UserCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountChat_reminder_detailsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ChatReminderHistoryDetailWhereInput
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountChat_sub_reminder_historiesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ChatSubReminderHistoryWhereInput
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountGoogle_meet_sessionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: GoogleMeetSessionWhereInput
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountMeetwise_documentsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: MeetWiseWhereInput
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountNotificationsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: NotificationWhereInput
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountRemindersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ReminderWhereInput
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountAssigned_follow_upsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: FollowUpWhereInput
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountCreated_follow_upsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: FollowUpWhereInput
  }


  /**
   * Count Type MeetWiseCountOutputType
   */

  export type MeetWiseCountOutputType = {
    document_histories: number
  }

  export type MeetWiseCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    document_histories?: boolean | MeetWiseCountOutputTypeCountDocument_historiesArgs
  }

  // Custom InputTypes
  /**
   * MeetWiseCountOutputType without action
   */
  export type MeetWiseCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MeetWiseCountOutputType
     */
    select?: MeetWiseCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * MeetWiseCountOutputType without action
   */
  export type MeetWiseCountOutputTypeCountDocument_historiesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: DocumentHistoryWhereInput
  }


  /**
   * Count Type FollowUpCountOutputType
   */

  export type FollowUpCountOutputType = {
    tasks: number
  }

  export type FollowUpCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    tasks?: boolean | FollowUpCountOutputTypeCountTasksArgs
  }

  // Custom InputTypes
  /**
   * FollowUpCountOutputType without action
   */
  export type FollowUpCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FollowUpCountOutputType
     */
    select?: FollowUpCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * FollowUpCountOutputType without action
   */
  export type FollowUpCountOutputTypeCountTasksArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: TaskWhereInput
  }


  /**
   * Count Type ChatSubReminderHistoryCountOutputType
   */

  export type ChatSubReminderHistoryCountOutputType = {
    details: number
  }

  export type ChatSubReminderHistoryCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    details?: boolean | ChatSubReminderHistoryCountOutputTypeCountDetailsArgs
  }

  // Custom InputTypes
  /**
   * ChatSubReminderHistoryCountOutputType without action
   */
  export type ChatSubReminderHistoryCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ChatSubReminderHistoryCountOutputType
     */
    select?: ChatSubReminderHistoryCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * ChatSubReminderHistoryCountOutputType without action
   */
  export type ChatSubReminderHistoryCountOutputTypeCountDetailsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ChatReminderHistoryDetailWhereInput
  }


  /**
   * Models
   */

  /**
   * Model Role
   */

  export type AggregateRole = {
    _count: RoleCountAggregateOutputType | null
    _min: RoleMinAggregateOutputType | null
    _max: RoleMaxAggregateOutputType | null
  }

  export type RoleMinAggregateOutputType = {
    id: string | null
    name: string | null
    code: string | null
    is_active: boolean | null
    created_at: Date | null
    updated_at: Date | null
  }

  export type RoleMaxAggregateOutputType = {
    id: string | null
    name: string | null
    code: string | null
    is_active: boolean | null
    created_at: Date | null
    updated_at: Date | null
  }

  export type RoleCountAggregateOutputType = {
    id: number
    name: number
    code: number
    is_active: number
    created_at: number
    updated_at: number
    _all: number
  }


  export type RoleMinAggregateInputType = {
    id?: true
    name?: true
    code?: true
    is_active?: true
    created_at?: true
    updated_at?: true
  }

  export type RoleMaxAggregateInputType = {
    id?: true
    name?: true
    code?: true
    is_active?: true
    created_at?: true
    updated_at?: true
  }

  export type RoleCountAggregateInputType = {
    id?: true
    name?: true
    code?: true
    is_active?: true
    created_at?: true
    updated_at?: true
    _all?: true
  }

  export type RoleAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Role to aggregate.
     */
    where?: RoleWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Roles to fetch.
     */
    orderBy?: RoleOrderByWithRelationInput | RoleOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: RoleWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Roles from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Roles.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Roles
    **/
    _count?: true | RoleCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: RoleMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: RoleMaxAggregateInputType
  }

  export type GetRoleAggregateType<T extends RoleAggregateArgs> = {
        [P in keyof T & keyof AggregateRole]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateRole[P]>
      : GetScalarType<T[P], AggregateRole[P]>
  }




  export type RoleGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: RoleWhereInput
    orderBy?: RoleOrderByWithAggregationInput | RoleOrderByWithAggregationInput[]
    by: RoleScalarFieldEnum[] | RoleScalarFieldEnum
    having?: RoleScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: RoleCountAggregateInputType | true
    _min?: RoleMinAggregateInputType
    _max?: RoleMaxAggregateInputType
  }

  export type RoleGroupByOutputType = {
    id: string
    name: string
    code: string
    is_active: boolean
    created_at: Date
    updated_at: Date
    _count: RoleCountAggregateOutputType | null
    _min: RoleMinAggregateOutputType | null
    _max: RoleMaxAggregateOutputType | null
  }

  type GetRoleGroupByPayload<T extends RoleGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<RoleGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof RoleGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], RoleGroupByOutputType[P]>
            : GetScalarType<T[P], RoleGroupByOutputType[P]>
        }
      >
    >


  export type RoleSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    code?: boolean
    is_active?: boolean
    created_at?: boolean
    updated_at?: boolean
    users?: boolean | Role$usersArgs<ExtArgs>
    _count?: boolean | RoleCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["role"]>

  export type RoleSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    code?: boolean
    is_active?: boolean
    created_at?: boolean
    updated_at?: boolean
  }, ExtArgs["result"]["role"]>

  export type RoleSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    code?: boolean
    is_active?: boolean
    created_at?: boolean
    updated_at?: boolean
  }, ExtArgs["result"]["role"]>

  export type RoleSelectScalar = {
    id?: boolean
    name?: boolean
    code?: boolean
    is_active?: boolean
    created_at?: boolean
    updated_at?: boolean
  }

  export type RoleOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "name" | "code" | "is_active" | "created_at" | "updated_at", ExtArgs["result"]["role"]>
  export type RoleInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    users?: boolean | Role$usersArgs<ExtArgs>
    _count?: boolean | RoleCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type RoleIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type RoleIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $RolePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Role"
    objects: {
      users: Prisma.$UserPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      name: string
      code: string
      is_active: boolean
      created_at: Date
      updated_at: Date
    }, ExtArgs["result"]["role"]>
    composites: {}
  }

  type RoleGetPayload<S extends boolean | null | undefined | RoleDefaultArgs> = $Result.GetResult<Prisma.$RolePayload, S>

  type RoleCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<RoleFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: RoleCountAggregateInputType | true
    }

  export interface RoleDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Role'], meta: { name: 'Role' } }
    /**
     * Find zero or one Role that matches the filter.
     * @param {RoleFindUniqueArgs} args - Arguments to find a Role
     * @example
     * // Get one Role
     * const role = await prisma.role.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends RoleFindUniqueArgs>(args: SelectSubset<T, RoleFindUniqueArgs<ExtArgs>>): Prisma__RoleClient<$Result.GetResult<Prisma.$RolePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Role that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {RoleFindUniqueOrThrowArgs} args - Arguments to find a Role
     * @example
     * // Get one Role
     * const role = await prisma.role.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends RoleFindUniqueOrThrowArgs>(args: SelectSubset<T, RoleFindUniqueOrThrowArgs<ExtArgs>>): Prisma__RoleClient<$Result.GetResult<Prisma.$RolePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Role that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RoleFindFirstArgs} args - Arguments to find a Role
     * @example
     * // Get one Role
     * const role = await prisma.role.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends RoleFindFirstArgs>(args?: SelectSubset<T, RoleFindFirstArgs<ExtArgs>>): Prisma__RoleClient<$Result.GetResult<Prisma.$RolePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Role that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RoleFindFirstOrThrowArgs} args - Arguments to find a Role
     * @example
     * // Get one Role
     * const role = await prisma.role.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends RoleFindFirstOrThrowArgs>(args?: SelectSubset<T, RoleFindFirstOrThrowArgs<ExtArgs>>): Prisma__RoleClient<$Result.GetResult<Prisma.$RolePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Roles that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RoleFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Roles
     * const roles = await prisma.role.findMany()
     * 
     * // Get first 10 Roles
     * const roles = await prisma.role.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const roleWithIdOnly = await prisma.role.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends RoleFindManyArgs>(args?: SelectSubset<T, RoleFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RolePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Role.
     * @param {RoleCreateArgs} args - Arguments to create a Role.
     * @example
     * // Create one Role
     * const Role = await prisma.role.create({
     *   data: {
     *     // ... data to create a Role
     *   }
     * })
     * 
     */
    create<T extends RoleCreateArgs>(args: SelectSubset<T, RoleCreateArgs<ExtArgs>>): Prisma__RoleClient<$Result.GetResult<Prisma.$RolePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Roles.
     * @param {RoleCreateManyArgs} args - Arguments to create many Roles.
     * @example
     * // Create many Roles
     * const role = await prisma.role.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends RoleCreateManyArgs>(args?: SelectSubset<T, RoleCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Roles and returns the data saved in the database.
     * @param {RoleCreateManyAndReturnArgs} args - Arguments to create many Roles.
     * @example
     * // Create many Roles
     * const role = await prisma.role.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Roles and only return the `id`
     * const roleWithIdOnly = await prisma.role.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends RoleCreateManyAndReturnArgs>(args?: SelectSubset<T, RoleCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RolePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Role.
     * @param {RoleDeleteArgs} args - Arguments to delete one Role.
     * @example
     * // Delete one Role
     * const Role = await prisma.role.delete({
     *   where: {
     *     // ... filter to delete one Role
     *   }
     * })
     * 
     */
    delete<T extends RoleDeleteArgs>(args: SelectSubset<T, RoleDeleteArgs<ExtArgs>>): Prisma__RoleClient<$Result.GetResult<Prisma.$RolePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Role.
     * @param {RoleUpdateArgs} args - Arguments to update one Role.
     * @example
     * // Update one Role
     * const role = await prisma.role.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends RoleUpdateArgs>(args: SelectSubset<T, RoleUpdateArgs<ExtArgs>>): Prisma__RoleClient<$Result.GetResult<Prisma.$RolePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Roles.
     * @param {RoleDeleteManyArgs} args - Arguments to filter Roles to delete.
     * @example
     * // Delete a few Roles
     * const { count } = await prisma.role.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends RoleDeleteManyArgs>(args?: SelectSubset<T, RoleDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Roles.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RoleUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Roles
     * const role = await prisma.role.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends RoleUpdateManyArgs>(args: SelectSubset<T, RoleUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Roles and returns the data updated in the database.
     * @param {RoleUpdateManyAndReturnArgs} args - Arguments to update many Roles.
     * @example
     * // Update many Roles
     * const role = await prisma.role.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Roles and only return the `id`
     * const roleWithIdOnly = await prisma.role.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends RoleUpdateManyAndReturnArgs>(args: SelectSubset<T, RoleUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RolePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Role.
     * @param {RoleUpsertArgs} args - Arguments to update or create a Role.
     * @example
     * // Update or create a Role
     * const role = await prisma.role.upsert({
     *   create: {
     *     // ... data to create a Role
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Role we want to update
     *   }
     * })
     */
    upsert<T extends RoleUpsertArgs>(args: SelectSubset<T, RoleUpsertArgs<ExtArgs>>): Prisma__RoleClient<$Result.GetResult<Prisma.$RolePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Roles.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RoleCountArgs} args - Arguments to filter Roles to count.
     * @example
     * // Count the number of Roles
     * const count = await prisma.role.count({
     *   where: {
     *     // ... the filter for the Roles we want to count
     *   }
     * })
    **/
    count<T extends RoleCountArgs>(
      args?: Subset<T, RoleCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], RoleCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Role.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RoleAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends RoleAggregateArgs>(args: Subset<T, RoleAggregateArgs>): Prisma.PrismaPromise<GetRoleAggregateType<T>>

    /**
     * Group by Role.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RoleGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends RoleGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: RoleGroupByArgs['orderBy'] }
        : { orderBy?: RoleGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, RoleGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetRoleGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Role model
   */
  readonly fields: RoleFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Role.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__RoleClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    users<T extends Role$usersArgs<ExtArgs> = {}>(args?: Subset<T, Role$usersArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Role model
   */
  interface RoleFieldRefs {
    readonly id: FieldRef<"Role", 'String'>
    readonly name: FieldRef<"Role", 'String'>
    readonly code: FieldRef<"Role", 'String'>
    readonly is_active: FieldRef<"Role", 'Boolean'>
    readonly created_at: FieldRef<"Role", 'DateTime'>
    readonly updated_at: FieldRef<"Role", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Role findUnique
   */
  export type RoleFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Role
     */
    select?: RoleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Role
     */
    omit?: RoleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RoleInclude<ExtArgs> | null
    /**
     * Filter, which Role to fetch.
     */
    where: RoleWhereUniqueInput
  }

  /**
   * Role findUniqueOrThrow
   */
  export type RoleFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Role
     */
    select?: RoleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Role
     */
    omit?: RoleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RoleInclude<ExtArgs> | null
    /**
     * Filter, which Role to fetch.
     */
    where: RoleWhereUniqueInput
  }

  /**
   * Role findFirst
   */
  export type RoleFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Role
     */
    select?: RoleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Role
     */
    omit?: RoleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RoleInclude<ExtArgs> | null
    /**
     * Filter, which Role to fetch.
     */
    where?: RoleWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Roles to fetch.
     */
    orderBy?: RoleOrderByWithRelationInput | RoleOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Roles.
     */
    cursor?: RoleWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Roles from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Roles.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Roles.
     */
    distinct?: RoleScalarFieldEnum | RoleScalarFieldEnum[]
  }

  /**
   * Role findFirstOrThrow
   */
  export type RoleFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Role
     */
    select?: RoleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Role
     */
    omit?: RoleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RoleInclude<ExtArgs> | null
    /**
     * Filter, which Role to fetch.
     */
    where?: RoleWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Roles to fetch.
     */
    orderBy?: RoleOrderByWithRelationInput | RoleOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Roles.
     */
    cursor?: RoleWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Roles from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Roles.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Roles.
     */
    distinct?: RoleScalarFieldEnum | RoleScalarFieldEnum[]
  }

  /**
   * Role findMany
   */
  export type RoleFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Role
     */
    select?: RoleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Role
     */
    omit?: RoleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RoleInclude<ExtArgs> | null
    /**
     * Filter, which Roles to fetch.
     */
    where?: RoleWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Roles to fetch.
     */
    orderBy?: RoleOrderByWithRelationInput | RoleOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Roles.
     */
    cursor?: RoleWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Roles from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Roles.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Roles.
     */
    distinct?: RoleScalarFieldEnum | RoleScalarFieldEnum[]
  }

  /**
   * Role create
   */
  export type RoleCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Role
     */
    select?: RoleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Role
     */
    omit?: RoleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RoleInclude<ExtArgs> | null
    /**
     * The data needed to create a Role.
     */
    data: XOR<RoleCreateInput, RoleUncheckedCreateInput>
  }

  /**
   * Role createMany
   */
  export type RoleCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Roles.
     */
    data: RoleCreateManyInput | RoleCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Role createManyAndReturn
   */
  export type RoleCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Role
     */
    select?: RoleSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Role
     */
    omit?: RoleOmit<ExtArgs> | null
    /**
     * The data used to create many Roles.
     */
    data: RoleCreateManyInput | RoleCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Role update
   */
  export type RoleUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Role
     */
    select?: RoleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Role
     */
    omit?: RoleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RoleInclude<ExtArgs> | null
    /**
     * The data needed to update a Role.
     */
    data: XOR<RoleUpdateInput, RoleUncheckedUpdateInput>
    /**
     * Choose, which Role to update.
     */
    where: RoleWhereUniqueInput
  }

  /**
   * Role updateMany
   */
  export type RoleUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Roles.
     */
    data: XOR<RoleUpdateManyMutationInput, RoleUncheckedUpdateManyInput>
    /**
     * Filter which Roles to update
     */
    where?: RoleWhereInput
    /**
     * Limit how many Roles to update.
     */
    limit?: number
  }

  /**
   * Role updateManyAndReturn
   */
  export type RoleUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Role
     */
    select?: RoleSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Role
     */
    omit?: RoleOmit<ExtArgs> | null
    /**
     * The data used to update Roles.
     */
    data: XOR<RoleUpdateManyMutationInput, RoleUncheckedUpdateManyInput>
    /**
     * Filter which Roles to update
     */
    where?: RoleWhereInput
    /**
     * Limit how many Roles to update.
     */
    limit?: number
  }

  /**
   * Role upsert
   */
  export type RoleUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Role
     */
    select?: RoleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Role
     */
    omit?: RoleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RoleInclude<ExtArgs> | null
    /**
     * The filter to search for the Role to update in case it exists.
     */
    where: RoleWhereUniqueInput
    /**
     * In case the Role found by the `where` argument doesn't exist, create a new Role with this data.
     */
    create: XOR<RoleCreateInput, RoleUncheckedCreateInput>
    /**
     * In case the Role was found with the provided `where` argument, update it with this data.
     */
    update: XOR<RoleUpdateInput, RoleUncheckedUpdateInput>
  }

  /**
   * Role delete
   */
  export type RoleDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Role
     */
    select?: RoleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Role
     */
    omit?: RoleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RoleInclude<ExtArgs> | null
    /**
     * Filter which Role to delete.
     */
    where: RoleWhereUniqueInput
  }

  /**
   * Role deleteMany
   */
  export type RoleDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Roles to delete
     */
    where?: RoleWhereInput
    /**
     * Limit how many Roles to delete.
     */
    limit?: number
  }

  /**
   * Role.users
   */
  export type Role$usersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    where?: UserWhereInput
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    cursor?: UserWhereUniqueInput
    take?: number
    skip?: number
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * Role without action
   */
  export type RoleDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Role
     */
    select?: RoleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Role
     */
    omit?: RoleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RoleInclude<ExtArgs> | null
  }


  /**
   * Model User
   */

  export type AggregateUser = {
    _count: UserCountAggregateOutputType | null
    _min: UserMinAggregateOutputType | null
    _max: UserMaxAggregateOutputType | null
  }

  export type UserMinAggregateOutputType = {
    id: string | null
    username: string | null
    address: string | null
    email: string | null
    password_hash: string | null
    phone_number: string | null
    profile_picture: string | null
    status: $Enums.StatusUserName | null
    is_verified: boolean | null
    role_id: string | null
    created_at: Date | null
    updated_at: Date | null
    deleted_at: Date | null
  }

  export type UserMaxAggregateOutputType = {
    id: string | null
    username: string | null
    address: string | null
    email: string | null
    password_hash: string | null
    phone_number: string | null
    profile_picture: string | null
    status: $Enums.StatusUserName | null
    is_verified: boolean | null
    role_id: string | null
    created_at: Date | null
    updated_at: Date | null
    deleted_at: Date | null
  }

  export type UserCountAggregateOutputType = {
    id: number
    username: number
    address: number
    email: number
    password_hash: number
    phone_number: number
    profile_picture: number
    status: number
    is_verified: number
    role_id: number
    created_at: number
    updated_at: number
    deleted_at: number
    _all: number
  }


  export type UserMinAggregateInputType = {
    id?: true
    username?: true
    address?: true
    email?: true
    password_hash?: true
    phone_number?: true
    profile_picture?: true
    status?: true
    is_verified?: true
    role_id?: true
    created_at?: true
    updated_at?: true
    deleted_at?: true
  }

  export type UserMaxAggregateInputType = {
    id?: true
    username?: true
    address?: true
    email?: true
    password_hash?: true
    phone_number?: true
    profile_picture?: true
    status?: true
    is_verified?: true
    role_id?: true
    created_at?: true
    updated_at?: true
    deleted_at?: true
  }

  export type UserCountAggregateInputType = {
    id?: true
    username?: true
    address?: true
    email?: true
    password_hash?: true
    phone_number?: true
    profile_picture?: true
    status?: true
    is_verified?: true
    role_id?: true
    created_at?: true
    updated_at?: true
    deleted_at?: true
    _all?: true
  }

  export type UserAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which User to aggregate.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Users
    **/
    _count?: true | UserCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: UserMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: UserMaxAggregateInputType
  }

  export type GetUserAggregateType<T extends UserAggregateArgs> = {
        [P in keyof T & keyof AggregateUser]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateUser[P]>
      : GetScalarType<T[P], AggregateUser[P]>
  }




  export type UserGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UserWhereInput
    orderBy?: UserOrderByWithAggregationInput | UserOrderByWithAggregationInput[]
    by: UserScalarFieldEnum[] | UserScalarFieldEnum
    having?: UserScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: UserCountAggregateInputType | true
    _min?: UserMinAggregateInputType
    _max?: UserMaxAggregateInputType
  }

  export type UserGroupByOutputType = {
    id: string
    username: string
    address: string | null
    email: string
    password_hash: string
    phone_number: string | null
    profile_picture: string | null
    status: $Enums.StatusUserName
    is_verified: boolean
    role_id: string
    created_at: Date
    updated_at: Date
    deleted_at: Date | null
    _count: UserCountAggregateOutputType | null
    _min: UserMinAggregateOutputType | null
    _max: UserMaxAggregateOutputType | null
  }

  type GetUserGroupByPayload<T extends UserGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<UserGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof UserGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], UserGroupByOutputType[P]>
            : GetScalarType<T[P], UserGroupByOutputType[P]>
        }
      >
    >


  export type UserSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    username?: boolean
    address?: boolean
    email?: boolean
    password_hash?: boolean
    phone_number?: boolean
    profile_picture?: boolean
    status?: boolean
    is_verified?: boolean
    role_id?: boolean
    created_at?: boolean
    updated_at?: boolean
    deleted_at?: boolean
    chat_reminder_details?: boolean | User$chat_reminder_detailsArgs<ExtArgs>
    chat_sub_reminder_histories?: boolean | User$chat_sub_reminder_historiesArgs<ExtArgs>
    google_meet_credential?: boolean | User$google_meet_credentialArgs<ExtArgs>
    google_meet_sessions?: boolean | User$google_meet_sessionsArgs<ExtArgs>
    meetwise_documents?: boolean | User$meetwise_documentsArgs<ExtArgs>
    notifications?: boolean | User$notificationsArgs<ExtArgs>
    reminders?: boolean | User$remindersArgs<ExtArgs>
    assigned_follow_ups?: boolean | User$assigned_follow_upsArgs<ExtArgs>
    created_follow_ups?: boolean | User$created_follow_upsArgs<ExtArgs>
    role?: boolean | RoleDefaultArgs<ExtArgs>
    _count?: boolean | UserCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["user"]>

  export type UserSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    username?: boolean
    address?: boolean
    email?: boolean
    password_hash?: boolean
    phone_number?: boolean
    profile_picture?: boolean
    status?: boolean
    is_verified?: boolean
    role_id?: boolean
    created_at?: boolean
    updated_at?: boolean
    deleted_at?: boolean
    role?: boolean | RoleDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["user"]>

  export type UserSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    username?: boolean
    address?: boolean
    email?: boolean
    password_hash?: boolean
    phone_number?: boolean
    profile_picture?: boolean
    status?: boolean
    is_verified?: boolean
    role_id?: boolean
    created_at?: boolean
    updated_at?: boolean
    deleted_at?: boolean
    role?: boolean | RoleDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["user"]>

  export type UserSelectScalar = {
    id?: boolean
    username?: boolean
    address?: boolean
    email?: boolean
    password_hash?: boolean
    phone_number?: boolean
    profile_picture?: boolean
    status?: boolean
    is_verified?: boolean
    role_id?: boolean
    created_at?: boolean
    updated_at?: boolean
    deleted_at?: boolean
  }

  export type UserOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "username" | "address" | "email" | "password_hash" | "phone_number" | "profile_picture" | "status" | "is_verified" | "role_id" | "created_at" | "updated_at" | "deleted_at", ExtArgs["result"]["user"]>
  export type UserInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    chat_reminder_details?: boolean | User$chat_reminder_detailsArgs<ExtArgs>
    chat_sub_reminder_histories?: boolean | User$chat_sub_reminder_historiesArgs<ExtArgs>
    google_meet_credential?: boolean | User$google_meet_credentialArgs<ExtArgs>
    google_meet_sessions?: boolean | User$google_meet_sessionsArgs<ExtArgs>
    meetwise_documents?: boolean | User$meetwise_documentsArgs<ExtArgs>
    notifications?: boolean | User$notificationsArgs<ExtArgs>
    reminders?: boolean | User$remindersArgs<ExtArgs>
    assigned_follow_ups?: boolean | User$assigned_follow_upsArgs<ExtArgs>
    created_follow_ups?: boolean | User$created_follow_upsArgs<ExtArgs>
    role?: boolean | RoleDefaultArgs<ExtArgs>
    _count?: boolean | UserCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type UserIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    role?: boolean | RoleDefaultArgs<ExtArgs>
  }
  export type UserIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    role?: boolean | RoleDefaultArgs<ExtArgs>
  }

  export type $UserPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "User"
    objects: {
      chat_reminder_details: Prisma.$ChatReminderHistoryDetailPayload<ExtArgs>[]
      chat_sub_reminder_histories: Prisma.$ChatSubReminderHistoryPayload<ExtArgs>[]
      google_meet_credential: Prisma.$GoogleMeetCredentialPayload<ExtArgs> | null
      google_meet_sessions: Prisma.$GoogleMeetSessionPayload<ExtArgs>[]
      meetwise_documents: Prisma.$MeetWisePayload<ExtArgs>[]
      notifications: Prisma.$NotificationPayload<ExtArgs>[]
      reminders: Prisma.$ReminderPayload<ExtArgs>[]
      assigned_follow_ups: Prisma.$FollowUpPayload<ExtArgs>[]
      created_follow_ups: Prisma.$FollowUpPayload<ExtArgs>[]
      role: Prisma.$RolePayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      username: string
      address: string | null
      email: string
      password_hash: string
      phone_number: string | null
      profile_picture: string | null
      status: $Enums.StatusUserName
      is_verified: boolean
      role_id: string
      created_at: Date
      updated_at: Date
      deleted_at: Date | null
    }, ExtArgs["result"]["user"]>
    composites: {}
  }

  type UserGetPayload<S extends boolean | null | undefined | UserDefaultArgs> = $Result.GetResult<Prisma.$UserPayload, S>

  type UserCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<UserFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: UserCountAggregateInputType | true
    }

  export interface UserDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['User'], meta: { name: 'User' } }
    /**
     * Find zero or one User that matches the filter.
     * @param {UserFindUniqueArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends UserFindUniqueArgs>(args: SelectSubset<T, UserFindUniqueArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one User that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {UserFindUniqueOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends UserFindUniqueOrThrowArgs>(args: SelectSubset<T, UserFindUniqueOrThrowArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first User that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends UserFindFirstArgs>(args?: SelectSubset<T, UserFindFirstArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first User that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends UserFindFirstOrThrowArgs>(args?: SelectSubset<T, UserFindFirstOrThrowArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Users that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Users
     * const users = await prisma.user.findMany()
     * 
     * // Get first 10 Users
     * const users = await prisma.user.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const userWithIdOnly = await prisma.user.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends UserFindManyArgs>(args?: SelectSubset<T, UserFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a User.
     * @param {UserCreateArgs} args - Arguments to create a User.
     * @example
     * // Create one User
     * const User = await prisma.user.create({
     *   data: {
     *     // ... data to create a User
     *   }
     * })
     * 
     */
    create<T extends UserCreateArgs>(args: SelectSubset<T, UserCreateArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Users.
     * @param {UserCreateManyArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const user = await prisma.user.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends UserCreateManyArgs>(args?: SelectSubset<T, UserCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Users and returns the data saved in the database.
     * @param {UserCreateManyAndReturnArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const user = await prisma.user.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Users and only return the `id`
     * const userWithIdOnly = await prisma.user.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends UserCreateManyAndReturnArgs>(args?: SelectSubset<T, UserCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a User.
     * @param {UserDeleteArgs} args - Arguments to delete one User.
     * @example
     * // Delete one User
     * const User = await prisma.user.delete({
     *   where: {
     *     // ... filter to delete one User
     *   }
     * })
     * 
     */
    delete<T extends UserDeleteArgs>(args: SelectSubset<T, UserDeleteArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one User.
     * @param {UserUpdateArgs} args - Arguments to update one User.
     * @example
     * // Update one User
     * const user = await prisma.user.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends UserUpdateArgs>(args: SelectSubset<T, UserUpdateArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Users.
     * @param {UserDeleteManyArgs} args - Arguments to filter Users to delete.
     * @example
     * // Delete a few Users
     * const { count } = await prisma.user.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends UserDeleteManyArgs>(args?: SelectSubset<T, UserDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Users
     * const user = await prisma.user.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends UserUpdateManyArgs>(args: SelectSubset<T, UserUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Users and returns the data updated in the database.
     * @param {UserUpdateManyAndReturnArgs} args - Arguments to update many Users.
     * @example
     * // Update many Users
     * const user = await prisma.user.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Users and only return the `id`
     * const userWithIdOnly = await prisma.user.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends UserUpdateManyAndReturnArgs>(args: SelectSubset<T, UserUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one User.
     * @param {UserUpsertArgs} args - Arguments to update or create a User.
     * @example
     * // Update or create a User
     * const user = await prisma.user.upsert({
     *   create: {
     *     // ... data to create a User
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the User we want to update
     *   }
     * })
     */
    upsert<T extends UserUpsertArgs>(args: SelectSubset<T, UserUpsertArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserCountArgs} args - Arguments to filter Users to count.
     * @example
     * // Count the number of Users
     * const count = await prisma.user.count({
     *   where: {
     *     // ... the filter for the Users we want to count
     *   }
     * })
    **/
    count<T extends UserCountArgs>(
      args?: Subset<T, UserCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], UserCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends UserAggregateArgs>(args: Subset<T, UserAggregateArgs>): Prisma.PrismaPromise<GetUserAggregateType<T>>

    /**
     * Group by User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends UserGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: UserGroupByArgs['orderBy'] }
        : { orderBy?: UserGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, UserGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetUserGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the User model
   */
  readonly fields: UserFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for User.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__UserClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    chat_reminder_details<T extends User$chat_reminder_detailsArgs<ExtArgs> = {}>(args?: Subset<T, User$chat_reminder_detailsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ChatReminderHistoryDetailPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    chat_sub_reminder_histories<T extends User$chat_sub_reminder_historiesArgs<ExtArgs> = {}>(args?: Subset<T, User$chat_sub_reminder_historiesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ChatSubReminderHistoryPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    google_meet_credential<T extends User$google_meet_credentialArgs<ExtArgs> = {}>(args?: Subset<T, User$google_meet_credentialArgs<ExtArgs>>): Prisma__GoogleMeetCredentialClient<$Result.GetResult<Prisma.$GoogleMeetCredentialPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    google_meet_sessions<T extends User$google_meet_sessionsArgs<ExtArgs> = {}>(args?: Subset<T, User$google_meet_sessionsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$GoogleMeetSessionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    meetwise_documents<T extends User$meetwise_documentsArgs<ExtArgs> = {}>(args?: Subset<T, User$meetwise_documentsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MeetWisePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    notifications<T extends User$notificationsArgs<ExtArgs> = {}>(args?: Subset<T, User$notificationsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$NotificationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    reminders<T extends User$remindersArgs<ExtArgs> = {}>(args?: Subset<T, User$remindersArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ReminderPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    assigned_follow_ups<T extends User$assigned_follow_upsArgs<ExtArgs> = {}>(args?: Subset<T, User$assigned_follow_upsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FollowUpPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    created_follow_ups<T extends User$created_follow_upsArgs<ExtArgs> = {}>(args?: Subset<T, User$created_follow_upsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FollowUpPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    role<T extends RoleDefaultArgs<ExtArgs> = {}>(args?: Subset<T, RoleDefaultArgs<ExtArgs>>): Prisma__RoleClient<$Result.GetResult<Prisma.$RolePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the User model
   */
  interface UserFieldRefs {
    readonly id: FieldRef<"User", 'String'>
    readonly username: FieldRef<"User", 'String'>
    readonly address: FieldRef<"User", 'String'>
    readonly email: FieldRef<"User", 'String'>
    readonly password_hash: FieldRef<"User", 'String'>
    readonly phone_number: FieldRef<"User", 'String'>
    readonly profile_picture: FieldRef<"User", 'String'>
    readonly status: FieldRef<"User", 'StatusUserName'>
    readonly is_verified: FieldRef<"User", 'Boolean'>
    readonly role_id: FieldRef<"User", 'String'>
    readonly created_at: FieldRef<"User", 'DateTime'>
    readonly updated_at: FieldRef<"User", 'DateTime'>
    readonly deleted_at: FieldRef<"User", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * User findUnique
   */
  export type UserFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User findUniqueOrThrow
   */
  export type UserFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User findFirst
   */
  export type UserFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User findFirstOrThrow
   */
  export type UserFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User findMany
   */
  export type UserFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which Users to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User create
   */
  export type UserCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The data needed to create a User.
     */
    data: XOR<UserCreateInput, UserUncheckedCreateInput>
  }

  /**
   * User createMany
   */
  export type UserCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Users.
     */
    data: UserCreateManyInput | UserCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * User createManyAndReturn
   */
  export type UserCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * The data used to create many Users.
     */
    data: UserCreateManyInput | UserCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * User update
   */
  export type UserUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The data needed to update a User.
     */
    data: XOR<UserUpdateInput, UserUncheckedUpdateInput>
    /**
     * Choose, which User to update.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User updateMany
   */
  export type UserUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Users.
     */
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyInput>
    /**
     * Filter which Users to update
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to update.
     */
    limit?: number
  }

  /**
   * User updateManyAndReturn
   */
  export type UserUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * The data used to update Users.
     */
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyInput>
    /**
     * Filter which Users to update
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * User upsert
   */
  export type UserUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The filter to search for the User to update in case it exists.
     */
    where: UserWhereUniqueInput
    /**
     * In case the User found by the `where` argument doesn't exist, create a new User with this data.
     */
    create: XOR<UserCreateInput, UserUncheckedCreateInput>
    /**
     * In case the User was found with the provided `where` argument, update it with this data.
     */
    update: XOR<UserUpdateInput, UserUncheckedUpdateInput>
  }

  /**
   * User delete
   */
  export type UserDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter which User to delete.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User deleteMany
   */
  export type UserDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Users to delete
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to delete.
     */
    limit?: number
  }

  /**
   * User.chat_reminder_details
   */
  export type User$chat_reminder_detailsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ChatReminderHistoryDetail
     */
    select?: ChatReminderHistoryDetailSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ChatReminderHistoryDetail
     */
    omit?: ChatReminderHistoryDetailOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ChatReminderHistoryDetailInclude<ExtArgs> | null
    where?: ChatReminderHistoryDetailWhereInput
    orderBy?: ChatReminderHistoryDetailOrderByWithRelationInput | ChatReminderHistoryDetailOrderByWithRelationInput[]
    cursor?: ChatReminderHistoryDetailWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ChatReminderHistoryDetailScalarFieldEnum | ChatReminderHistoryDetailScalarFieldEnum[]
  }

  /**
   * User.chat_sub_reminder_histories
   */
  export type User$chat_sub_reminder_historiesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ChatSubReminderHistory
     */
    select?: ChatSubReminderHistorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the ChatSubReminderHistory
     */
    omit?: ChatSubReminderHistoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ChatSubReminderHistoryInclude<ExtArgs> | null
    where?: ChatSubReminderHistoryWhereInput
    orderBy?: ChatSubReminderHistoryOrderByWithRelationInput | ChatSubReminderHistoryOrderByWithRelationInput[]
    cursor?: ChatSubReminderHistoryWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ChatSubReminderHistoryScalarFieldEnum | ChatSubReminderHistoryScalarFieldEnum[]
  }

  /**
   * User.google_meet_credential
   */
  export type User$google_meet_credentialArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GoogleMeetCredential
     */
    select?: GoogleMeetCredentialSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GoogleMeetCredential
     */
    omit?: GoogleMeetCredentialOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GoogleMeetCredentialInclude<ExtArgs> | null
    where?: GoogleMeetCredentialWhereInput
  }

  /**
   * User.google_meet_sessions
   */
  export type User$google_meet_sessionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GoogleMeetSession
     */
    select?: GoogleMeetSessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GoogleMeetSession
     */
    omit?: GoogleMeetSessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GoogleMeetSessionInclude<ExtArgs> | null
    where?: GoogleMeetSessionWhereInput
    orderBy?: GoogleMeetSessionOrderByWithRelationInput | GoogleMeetSessionOrderByWithRelationInput[]
    cursor?: GoogleMeetSessionWhereUniqueInput
    take?: number
    skip?: number
    distinct?: GoogleMeetSessionScalarFieldEnum | GoogleMeetSessionScalarFieldEnum[]
  }

  /**
   * User.meetwise_documents
   */
  export type User$meetwise_documentsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MeetWise
     */
    select?: MeetWiseSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MeetWise
     */
    omit?: MeetWiseOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MeetWiseInclude<ExtArgs> | null
    where?: MeetWiseWhereInput
    orderBy?: MeetWiseOrderByWithRelationInput | MeetWiseOrderByWithRelationInput[]
    cursor?: MeetWiseWhereUniqueInput
    take?: number
    skip?: number
    distinct?: MeetWiseScalarFieldEnum | MeetWiseScalarFieldEnum[]
  }

  /**
   * User.notifications
   */
  export type User$notificationsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Notification
     */
    select?: NotificationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Notification
     */
    omit?: NotificationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NotificationInclude<ExtArgs> | null
    where?: NotificationWhereInput
    orderBy?: NotificationOrderByWithRelationInput | NotificationOrderByWithRelationInput[]
    cursor?: NotificationWhereUniqueInput
    take?: number
    skip?: number
    distinct?: NotificationScalarFieldEnum | NotificationScalarFieldEnum[]
  }

  /**
   * User.reminders
   */
  export type User$remindersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Reminder
     */
    select?: ReminderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Reminder
     */
    omit?: ReminderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ReminderInclude<ExtArgs> | null
    where?: ReminderWhereInput
    orderBy?: ReminderOrderByWithRelationInput | ReminderOrderByWithRelationInput[]
    cursor?: ReminderWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ReminderScalarFieldEnum | ReminderScalarFieldEnum[]
  }

  /**
   * User.assigned_follow_ups
   */
  export type User$assigned_follow_upsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FollowUp
     */
    select?: FollowUpSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FollowUp
     */
    omit?: FollowUpOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FollowUpInclude<ExtArgs> | null
    where?: FollowUpWhereInput
    orderBy?: FollowUpOrderByWithRelationInput | FollowUpOrderByWithRelationInput[]
    cursor?: FollowUpWhereUniqueInput
    take?: number
    skip?: number
    distinct?: FollowUpScalarFieldEnum | FollowUpScalarFieldEnum[]
  }

  /**
   * User.created_follow_ups
   */
  export type User$created_follow_upsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FollowUp
     */
    select?: FollowUpSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FollowUp
     */
    omit?: FollowUpOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FollowUpInclude<ExtArgs> | null
    where?: FollowUpWhereInput
    orderBy?: FollowUpOrderByWithRelationInput | FollowUpOrderByWithRelationInput[]
    cursor?: FollowUpWhereUniqueInput
    take?: number
    skip?: number
    distinct?: FollowUpScalarFieldEnum | FollowUpScalarFieldEnum[]
  }

  /**
   * User without action
   */
  export type UserDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
  }


  /**
   * Model GoogleMeetCredential
   */

  export type AggregateGoogleMeetCredential = {
    _count: GoogleMeetCredentialCountAggregateOutputType | null
    _min: GoogleMeetCredentialMinAggregateOutputType | null
    _max: GoogleMeetCredentialMaxAggregateOutputType | null
  }

  export type GoogleMeetCredentialMinAggregateOutputType = {
    id: string | null
    user_id: string | null
    encrypted_tokens: string | null
    oauth_state_hash: string | null
    oauth_state_expires_at: Date | null
    created_at: Date | null
    updated_at: Date | null
  }

  export type GoogleMeetCredentialMaxAggregateOutputType = {
    id: string | null
    user_id: string | null
    encrypted_tokens: string | null
    oauth_state_hash: string | null
    oauth_state_expires_at: Date | null
    created_at: Date | null
    updated_at: Date | null
  }

  export type GoogleMeetCredentialCountAggregateOutputType = {
    id: number
    user_id: number
    encrypted_tokens: number
    oauth_state_hash: number
    oauth_state_expires_at: number
    created_at: number
    updated_at: number
    _all: number
  }


  export type GoogleMeetCredentialMinAggregateInputType = {
    id?: true
    user_id?: true
    encrypted_tokens?: true
    oauth_state_hash?: true
    oauth_state_expires_at?: true
    created_at?: true
    updated_at?: true
  }

  export type GoogleMeetCredentialMaxAggregateInputType = {
    id?: true
    user_id?: true
    encrypted_tokens?: true
    oauth_state_hash?: true
    oauth_state_expires_at?: true
    created_at?: true
    updated_at?: true
  }

  export type GoogleMeetCredentialCountAggregateInputType = {
    id?: true
    user_id?: true
    encrypted_tokens?: true
    oauth_state_hash?: true
    oauth_state_expires_at?: true
    created_at?: true
    updated_at?: true
    _all?: true
  }

  export type GoogleMeetCredentialAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which GoogleMeetCredential to aggregate.
     */
    where?: GoogleMeetCredentialWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of GoogleMeetCredentials to fetch.
     */
    orderBy?: GoogleMeetCredentialOrderByWithRelationInput | GoogleMeetCredentialOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: GoogleMeetCredentialWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` GoogleMeetCredentials from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` GoogleMeetCredentials.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned GoogleMeetCredentials
    **/
    _count?: true | GoogleMeetCredentialCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: GoogleMeetCredentialMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: GoogleMeetCredentialMaxAggregateInputType
  }

  export type GetGoogleMeetCredentialAggregateType<T extends GoogleMeetCredentialAggregateArgs> = {
        [P in keyof T & keyof AggregateGoogleMeetCredential]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateGoogleMeetCredential[P]>
      : GetScalarType<T[P], AggregateGoogleMeetCredential[P]>
  }




  export type GoogleMeetCredentialGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: GoogleMeetCredentialWhereInput
    orderBy?: GoogleMeetCredentialOrderByWithAggregationInput | GoogleMeetCredentialOrderByWithAggregationInput[]
    by: GoogleMeetCredentialScalarFieldEnum[] | GoogleMeetCredentialScalarFieldEnum
    having?: GoogleMeetCredentialScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: GoogleMeetCredentialCountAggregateInputType | true
    _min?: GoogleMeetCredentialMinAggregateInputType
    _max?: GoogleMeetCredentialMaxAggregateInputType
  }

  export type GoogleMeetCredentialGroupByOutputType = {
    id: string
    user_id: string
    encrypted_tokens: string | null
    oauth_state_hash: string | null
    oauth_state_expires_at: Date | null
    created_at: Date
    updated_at: Date
    _count: GoogleMeetCredentialCountAggregateOutputType | null
    _min: GoogleMeetCredentialMinAggregateOutputType | null
    _max: GoogleMeetCredentialMaxAggregateOutputType | null
  }

  type GetGoogleMeetCredentialGroupByPayload<T extends GoogleMeetCredentialGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<GoogleMeetCredentialGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof GoogleMeetCredentialGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], GoogleMeetCredentialGroupByOutputType[P]>
            : GetScalarType<T[P], GoogleMeetCredentialGroupByOutputType[P]>
        }
      >
    >


  export type GoogleMeetCredentialSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    user_id?: boolean
    encrypted_tokens?: boolean
    oauth_state_hash?: boolean
    oauth_state_expires_at?: boolean
    created_at?: boolean
    updated_at?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["googleMeetCredential"]>

  export type GoogleMeetCredentialSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    user_id?: boolean
    encrypted_tokens?: boolean
    oauth_state_hash?: boolean
    oauth_state_expires_at?: boolean
    created_at?: boolean
    updated_at?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["googleMeetCredential"]>

  export type GoogleMeetCredentialSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    user_id?: boolean
    encrypted_tokens?: boolean
    oauth_state_hash?: boolean
    oauth_state_expires_at?: boolean
    created_at?: boolean
    updated_at?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["googleMeetCredential"]>

  export type GoogleMeetCredentialSelectScalar = {
    id?: boolean
    user_id?: boolean
    encrypted_tokens?: boolean
    oauth_state_hash?: boolean
    oauth_state_expires_at?: boolean
    created_at?: boolean
    updated_at?: boolean
  }

  export type GoogleMeetCredentialOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "user_id" | "encrypted_tokens" | "oauth_state_hash" | "oauth_state_expires_at" | "created_at" | "updated_at", ExtArgs["result"]["googleMeetCredential"]>
  export type GoogleMeetCredentialInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type GoogleMeetCredentialIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type GoogleMeetCredentialIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }

  export type $GoogleMeetCredentialPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "GoogleMeetCredential"
    objects: {
      user: Prisma.$UserPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      user_id: string
      encrypted_tokens: string | null
      oauth_state_hash: string | null
      oauth_state_expires_at: Date | null
      created_at: Date
      updated_at: Date
    }, ExtArgs["result"]["googleMeetCredential"]>
    composites: {}
  }

  type GoogleMeetCredentialGetPayload<S extends boolean | null | undefined | GoogleMeetCredentialDefaultArgs> = $Result.GetResult<Prisma.$GoogleMeetCredentialPayload, S>

  type GoogleMeetCredentialCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<GoogleMeetCredentialFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: GoogleMeetCredentialCountAggregateInputType | true
    }

  export interface GoogleMeetCredentialDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['GoogleMeetCredential'], meta: { name: 'GoogleMeetCredential' } }
    /**
     * Find zero or one GoogleMeetCredential that matches the filter.
     * @param {GoogleMeetCredentialFindUniqueArgs} args - Arguments to find a GoogleMeetCredential
     * @example
     * // Get one GoogleMeetCredential
     * const googleMeetCredential = await prisma.googleMeetCredential.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends GoogleMeetCredentialFindUniqueArgs>(args: SelectSubset<T, GoogleMeetCredentialFindUniqueArgs<ExtArgs>>): Prisma__GoogleMeetCredentialClient<$Result.GetResult<Prisma.$GoogleMeetCredentialPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one GoogleMeetCredential that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {GoogleMeetCredentialFindUniqueOrThrowArgs} args - Arguments to find a GoogleMeetCredential
     * @example
     * // Get one GoogleMeetCredential
     * const googleMeetCredential = await prisma.googleMeetCredential.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends GoogleMeetCredentialFindUniqueOrThrowArgs>(args: SelectSubset<T, GoogleMeetCredentialFindUniqueOrThrowArgs<ExtArgs>>): Prisma__GoogleMeetCredentialClient<$Result.GetResult<Prisma.$GoogleMeetCredentialPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first GoogleMeetCredential that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GoogleMeetCredentialFindFirstArgs} args - Arguments to find a GoogleMeetCredential
     * @example
     * // Get one GoogleMeetCredential
     * const googleMeetCredential = await prisma.googleMeetCredential.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends GoogleMeetCredentialFindFirstArgs>(args?: SelectSubset<T, GoogleMeetCredentialFindFirstArgs<ExtArgs>>): Prisma__GoogleMeetCredentialClient<$Result.GetResult<Prisma.$GoogleMeetCredentialPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first GoogleMeetCredential that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GoogleMeetCredentialFindFirstOrThrowArgs} args - Arguments to find a GoogleMeetCredential
     * @example
     * // Get one GoogleMeetCredential
     * const googleMeetCredential = await prisma.googleMeetCredential.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends GoogleMeetCredentialFindFirstOrThrowArgs>(args?: SelectSubset<T, GoogleMeetCredentialFindFirstOrThrowArgs<ExtArgs>>): Prisma__GoogleMeetCredentialClient<$Result.GetResult<Prisma.$GoogleMeetCredentialPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more GoogleMeetCredentials that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GoogleMeetCredentialFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all GoogleMeetCredentials
     * const googleMeetCredentials = await prisma.googleMeetCredential.findMany()
     * 
     * // Get first 10 GoogleMeetCredentials
     * const googleMeetCredentials = await prisma.googleMeetCredential.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const googleMeetCredentialWithIdOnly = await prisma.googleMeetCredential.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends GoogleMeetCredentialFindManyArgs>(args?: SelectSubset<T, GoogleMeetCredentialFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$GoogleMeetCredentialPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a GoogleMeetCredential.
     * @param {GoogleMeetCredentialCreateArgs} args - Arguments to create a GoogleMeetCredential.
     * @example
     * // Create one GoogleMeetCredential
     * const GoogleMeetCredential = await prisma.googleMeetCredential.create({
     *   data: {
     *     // ... data to create a GoogleMeetCredential
     *   }
     * })
     * 
     */
    create<T extends GoogleMeetCredentialCreateArgs>(args: SelectSubset<T, GoogleMeetCredentialCreateArgs<ExtArgs>>): Prisma__GoogleMeetCredentialClient<$Result.GetResult<Prisma.$GoogleMeetCredentialPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many GoogleMeetCredentials.
     * @param {GoogleMeetCredentialCreateManyArgs} args - Arguments to create many GoogleMeetCredentials.
     * @example
     * // Create many GoogleMeetCredentials
     * const googleMeetCredential = await prisma.googleMeetCredential.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends GoogleMeetCredentialCreateManyArgs>(args?: SelectSubset<T, GoogleMeetCredentialCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many GoogleMeetCredentials and returns the data saved in the database.
     * @param {GoogleMeetCredentialCreateManyAndReturnArgs} args - Arguments to create many GoogleMeetCredentials.
     * @example
     * // Create many GoogleMeetCredentials
     * const googleMeetCredential = await prisma.googleMeetCredential.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many GoogleMeetCredentials and only return the `id`
     * const googleMeetCredentialWithIdOnly = await prisma.googleMeetCredential.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends GoogleMeetCredentialCreateManyAndReturnArgs>(args?: SelectSubset<T, GoogleMeetCredentialCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$GoogleMeetCredentialPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a GoogleMeetCredential.
     * @param {GoogleMeetCredentialDeleteArgs} args - Arguments to delete one GoogleMeetCredential.
     * @example
     * // Delete one GoogleMeetCredential
     * const GoogleMeetCredential = await prisma.googleMeetCredential.delete({
     *   where: {
     *     // ... filter to delete one GoogleMeetCredential
     *   }
     * })
     * 
     */
    delete<T extends GoogleMeetCredentialDeleteArgs>(args: SelectSubset<T, GoogleMeetCredentialDeleteArgs<ExtArgs>>): Prisma__GoogleMeetCredentialClient<$Result.GetResult<Prisma.$GoogleMeetCredentialPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one GoogleMeetCredential.
     * @param {GoogleMeetCredentialUpdateArgs} args - Arguments to update one GoogleMeetCredential.
     * @example
     * // Update one GoogleMeetCredential
     * const googleMeetCredential = await prisma.googleMeetCredential.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends GoogleMeetCredentialUpdateArgs>(args: SelectSubset<T, GoogleMeetCredentialUpdateArgs<ExtArgs>>): Prisma__GoogleMeetCredentialClient<$Result.GetResult<Prisma.$GoogleMeetCredentialPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more GoogleMeetCredentials.
     * @param {GoogleMeetCredentialDeleteManyArgs} args - Arguments to filter GoogleMeetCredentials to delete.
     * @example
     * // Delete a few GoogleMeetCredentials
     * const { count } = await prisma.googleMeetCredential.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends GoogleMeetCredentialDeleteManyArgs>(args?: SelectSubset<T, GoogleMeetCredentialDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more GoogleMeetCredentials.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GoogleMeetCredentialUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many GoogleMeetCredentials
     * const googleMeetCredential = await prisma.googleMeetCredential.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends GoogleMeetCredentialUpdateManyArgs>(args: SelectSubset<T, GoogleMeetCredentialUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more GoogleMeetCredentials and returns the data updated in the database.
     * @param {GoogleMeetCredentialUpdateManyAndReturnArgs} args - Arguments to update many GoogleMeetCredentials.
     * @example
     * // Update many GoogleMeetCredentials
     * const googleMeetCredential = await prisma.googleMeetCredential.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more GoogleMeetCredentials and only return the `id`
     * const googleMeetCredentialWithIdOnly = await prisma.googleMeetCredential.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends GoogleMeetCredentialUpdateManyAndReturnArgs>(args: SelectSubset<T, GoogleMeetCredentialUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$GoogleMeetCredentialPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one GoogleMeetCredential.
     * @param {GoogleMeetCredentialUpsertArgs} args - Arguments to update or create a GoogleMeetCredential.
     * @example
     * // Update or create a GoogleMeetCredential
     * const googleMeetCredential = await prisma.googleMeetCredential.upsert({
     *   create: {
     *     // ... data to create a GoogleMeetCredential
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the GoogleMeetCredential we want to update
     *   }
     * })
     */
    upsert<T extends GoogleMeetCredentialUpsertArgs>(args: SelectSubset<T, GoogleMeetCredentialUpsertArgs<ExtArgs>>): Prisma__GoogleMeetCredentialClient<$Result.GetResult<Prisma.$GoogleMeetCredentialPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of GoogleMeetCredentials.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GoogleMeetCredentialCountArgs} args - Arguments to filter GoogleMeetCredentials to count.
     * @example
     * // Count the number of GoogleMeetCredentials
     * const count = await prisma.googleMeetCredential.count({
     *   where: {
     *     // ... the filter for the GoogleMeetCredentials we want to count
     *   }
     * })
    **/
    count<T extends GoogleMeetCredentialCountArgs>(
      args?: Subset<T, GoogleMeetCredentialCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], GoogleMeetCredentialCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a GoogleMeetCredential.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GoogleMeetCredentialAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends GoogleMeetCredentialAggregateArgs>(args: Subset<T, GoogleMeetCredentialAggregateArgs>): Prisma.PrismaPromise<GetGoogleMeetCredentialAggregateType<T>>

    /**
     * Group by GoogleMeetCredential.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GoogleMeetCredentialGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends GoogleMeetCredentialGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: GoogleMeetCredentialGroupByArgs['orderBy'] }
        : { orderBy?: GoogleMeetCredentialGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, GoogleMeetCredentialGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetGoogleMeetCredentialGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the GoogleMeetCredential model
   */
  readonly fields: GoogleMeetCredentialFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for GoogleMeetCredential.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__GoogleMeetCredentialClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    user<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the GoogleMeetCredential model
   */
  interface GoogleMeetCredentialFieldRefs {
    readonly id: FieldRef<"GoogleMeetCredential", 'String'>
    readonly user_id: FieldRef<"GoogleMeetCredential", 'String'>
    readonly encrypted_tokens: FieldRef<"GoogleMeetCredential", 'String'>
    readonly oauth_state_hash: FieldRef<"GoogleMeetCredential", 'String'>
    readonly oauth_state_expires_at: FieldRef<"GoogleMeetCredential", 'DateTime'>
    readonly created_at: FieldRef<"GoogleMeetCredential", 'DateTime'>
    readonly updated_at: FieldRef<"GoogleMeetCredential", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * GoogleMeetCredential findUnique
   */
  export type GoogleMeetCredentialFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GoogleMeetCredential
     */
    select?: GoogleMeetCredentialSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GoogleMeetCredential
     */
    omit?: GoogleMeetCredentialOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GoogleMeetCredentialInclude<ExtArgs> | null
    /**
     * Filter, which GoogleMeetCredential to fetch.
     */
    where: GoogleMeetCredentialWhereUniqueInput
  }

  /**
   * GoogleMeetCredential findUniqueOrThrow
   */
  export type GoogleMeetCredentialFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GoogleMeetCredential
     */
    select?: GoogleMeetCredentialSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GoogleMeetCredential
     */
    omit?: GoogleMeetCredentialOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GoogleMeetCredentialInclude<ExtArgs> | null
    /**
     * Filter, which GoogleMeetCredential to fetch.
     */
    where: GoogleMeetCredentialWhereUniqueInput
  }

  /**
   * GoogleMeetCredential findFirst
   */
  export type GoogleMeetCredentialFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GoogleMeetCredential
     */
    select?: GoogleMeetCredentialSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GoogleMeetCredential
     */
    omit?: GoogleMeetCredentialOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GoogleMeetCredentialInclude<ExtArgs> | null
    /**
     * Filter, which GoogleMeetCredential to fetch.
     */
    where?: GoogleMeetCredentialWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of GoogleMeetCredentials to fetch.
     */
    orderBy?: GoogleMeetCredentialOrderByWithRelationInput | GoogleMeetCredentialOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for GoogleMeetCredentials.
     */
    cursor?: GoogleMeetCredentialWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` GoogleMeetCredentials from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` GoogleMeetCredentials.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of GoogleMeetCredentials.
     */
    distinct?: GoogleMeetCredentialScalarFieldEnum | GoogleMeetCredentialScalarFieldEnum[]
  }

  /**
   * GoogleMeetCredential findFirstOrThrow
   */
  export type GoogleMeetCredentialFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GoogleMeetCredential
     */
    select?: GoogleMeetCredentialSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GoogleMeetCredential
     */
    omit?: GoogleMeetCredentialOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GoogleMeetCredentialInclude<ExtArgs> | null
    /**
     * Filter, which GoogleMeetCredential to fetch.
     */
    where?: GoogleMeetCredentialWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of GoogleMeetCredentials to fetch.
     */
    orderBy?: GoogleMeetCredentialOrderByWithRelationInput | GoogleMeetCredentialOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for GoogleMeetCredentials.
     */
    cursor?: GoogleMeetCredentialWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` GoogleMeetCredentials from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` GoogleMeetCredentials.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of GoogleMeetCredentials.
     */
    distinct?: GoogleMeetCredentialScalarFieldEnum | GoogleMeetCredentialScalarFieldEnum[]
  }

  /**
   * GoogleMeetCredential findMany
   */
  export type GoogleMeetCredentialFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GoogleMeetCredential
     */
    select?: GoogleMeetCredentialSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GoogleMeetCredential
     */
    omit?: GoogleMeetCredentialOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GoogleMeetCredentialInclude<ExtArgs> | null
    /**
     * Filter, which GoogleMeetCredentials to fetch.
     */
    where?: GoogleMeetCredentialWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of GoogleMeetCredentials to fetch.
     */
    orderBy?: GoogleMeetCredentialOrderByWithRelationInput | GoogleMeetCredentialOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing GoogleMeetCredentials.
     */
    cursor?: GoogleMeetCredentialWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` GoogleMeetCredentials from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` GoogleMeetCredentials.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of GoogleMeetCredentials.
     */
    distinct?: GoogleMeetCredentialScalarFieldEnum | GoogleMeetCredentialScalarFieldEnum[]
  }

  /**
   * GoogleMeetCredential create
   */
  export type GoogleMeetCredentialCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GoogleMeetCredential
     */
    select?: GoogleMeetCredentialSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GoogleMeetCredential
     */
    omit?: GoogleMeetCredentialOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GoogleMeetCredentialInclude<ExtArgs> | null
    /**
     * The data needed to create a GoogleMeetCredential.
     */
    data: XOR<GoogleMeetCredentialCreateInput, GoogleMeetCredentialUncheckedCreateInput>
  }

  /**
   * GoogleMeetCredential createMany
   */
  export type GoogleMeetCredentialCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many GoogleMeetCredentials.
     */
    data: GoogleMeetCredentialCreateManyInput | GoogleMeetCredentialCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * GoogleMeetCredential createManyAndReturn
   */
  export type GoogleMeetCredentialCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GoogleMeetCredential
     */
    select?: GoogleMeetCredentialSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the GoogleMeetCredential
     */
    omit?: GoogleMeetCredentialOmit<ExtArgs> | null
    /**
     * The data used to create many GoogleMeetCredentials.
     */
    data: GoogleMeetCredentialCreateManyInput | GoogleMeetCredentialCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GoogleMeetCredentialIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * GoogleMeetCredential update
   */
  export type GoogleMeetCredentialUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GoogleMeetCredential
     */
    select?: GoogleMeetCredentialSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GoogleMeetCredential
     */
    omit?: GoogleMeetCredentialOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GoogleMeetCredentialInclude<ExtArgs> | null
    /**
     * The data needed to update a GoogleMeetCredential.
     */
    data: XOR<GoogleMeetCredentialUpdateInput, GoogleMeetCredentialUncheckedUpdateInput>
    /**
     * Choose, which GoogleMeetCredential to update.
     */
    where: GoogleMeetCredentialWhereUniqueInput
  }

  /**
   * GoogleMeetCredential updateMany
   */
  export type GoogleMeetCredentialUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update GoogleMeetCredentials.
     */
    data: XOR<GoogleMeetCredentialUpdateManyMutationInput, GoogleMeetCredentialUncheckedUpdateManyInput>
    /**
     * Filter which GoogleMeetCredentials to update
     */
    where?: GoogleMeetCredentialWhereInput
    /**
     * Limit how many GoogleMeetCredentials to update.
     */
    limit?: number
  }

  /**
   * GoogleMeetCredential updateManyAndReturn
   */
  export type GoogleMeetCredentialUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GoogleMeetCredential
     */
    select?: GoogleMeetCredentialSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the GoogleMeetCredential
     */
    omit?: GoogleMeetCredentialOmit<ExtArgs> | null
    /**
     * The data used to update GoogleMeetCredentials.
     */
    data: XOR<GoogleMeetCredentialUpdateManyMutationInput, GoogleMeetCredentialUncheckedUpdateManyInput>
    /**
     * Filter which GoogleMeetCredentials to update
     */
    where?: GoogleMeetCredentialWhereInput
    /**
     * Limit how many GoogleMeetCredentials to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GoogleMeetCredentialIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * GoogleMeetCredential upsert
   */
  export type GoogleMeetCredentialUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GoogleMeetCredential
     */
    select?: GoogleMeetCredentialSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GoogleMeetCredential
     */
    omit?: GoogleMeetCredentialOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GoogleMeetCredentialInclude<ExtArgs> | null
    /**
     * The filter to search for the GoogleMeetCredential to update in case it exists.
     */
    where: GoogleMeetCredentialWhereUniqueInput
    /**
     * In case the GoogleMeetCredential found by the `where` argument doesn't exist, create a new GoogleMeetCredential with this data.
     */
    create: XOR<GoogleMeetCredentialCreateInput, GoogleMeetCredentialUncheckedCreateInput>
    /**
     * In case the GoogleMeetCredential was found with the provided `where` argument, update it with this data.
     */
    update: XOR<GoogleMeetCredentialUpdateInput, GoogleMeetCredentialUncheckedUpdateInput>
  }

  /**
   * GoogleMeetCredential delete
   */
  export type GoogleMeetCredentialDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GoogleMeetCredential
     */
    select?: GoogleMeetCredentialSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GoogleMeetCredential
     */
    omit?: GoogleMeetCredentialOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GoogleMeetCredentialInclude<ExtArgs> | null
    /**
     * Filter which GoogleMeetCredential to delete.
     */
    where: GoogleMeetCredentialWhereUniqueInput
  }

  /**
   * GoogleMeetCredential deleteMany
   */
  export type GoogleMeetCredentialDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which GoogleMeetCredentials to delete
     */
    where?: GoogleMeetCredentialWhereInput
    /**
     * Limit how many GoogleMeetCredentials to delete.
     */
    limit?: number
  }

  /**
   * GoogleMeetCredential without action
   */
  export type GoogleMeetCredentialDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GoogleMeetCredential
     */
    select?: GoogleMeetCredentialSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GoogleMeetCredential
     */
    omit?: GoogleMeetCredentialOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GoogleMeetCredentialInclude<ExtArgs> | null
  }


  /**
   * Model GoogleMeetSession
   */

  export type AggregateGoogleMeetSession = {
    _count: GoogleMeetSessionCountAggregateOutputType | null
    _min: GoogleMeetSessionMinAggregateOutputType | null
    _max: GoogleMeetSessionMaxAggregateOutputType | null
  }

  export type GoogleMeetSessionMinAggregateOutputType = {
    id: string | null
    user_id: string | null
    space_name: string | null
    meeting_uri: string | null
    meeting_code: string | null
    title: string | null
    created_at: Date | null
    updated_at: Date | null
  }

  export type GoogleMeetSessionMaxAggregateOutputType = {
    id: string | null
    user_id: string | null
    space_name: string | null
    meeting_uri: string | null
    meeting_code: string | null
    title: string | null
    created_at: Date | null
    updated_at: Date | null
  }

  export type GoogleMeetSessionCountAggregateOutputType = {
    id: number
    user_id: number
    space_name: number
    meeting_uri: number
    meeting_code: number
    title: number
    created_at: number
    updated_at: number
    _all: number
  }


  export type GoogleMeetSessionMinAggregateInputType = {
    id?: true
    user_id?: true
    space_name?: true
    meeting_uri?: true
    meeting_code?: true
    title?: true
    created_at?: true
    updated_at?: true
  }

  export type GoogleMeetSessionMaxAggregateInputType = {
    id?: true
    user_id?: true
    space_name?: true
    meeting_uri?: true
    meeting_code?: true
    title?: true
    created_at?: true
    updated_at?: true
  }

  export type GoogleMeetSessionCountAggregateInputType = {
    id?: true
    user_id?: true
    space_name?: true
    meeting_uri?: true
    meeting_code?: true
    title?: true
    created_at?: true
    updated_at?: true
    _all?: true
  }

  export type GoogleMeetSessionAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which GoogleMeetSession to aggregate.
     */
    where?: GoogleMeetSessionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of GoogleMeetSessions to fetch.
     */
    orderBy?: GoogleMeetSessionOrderByWithRelationInput | GoogleMeetSessionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: GoogleMeetSessionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` GoogleMeetSessions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` GoogleMeetSessions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned GoogleMeetSessions
    **/
    _count?: true | GoogleMeetSessionCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: GoogleMeetSessionMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: GoogleMeetSessionMaxAggregateInputType
  }

  export type GetGoogleMeetSessionAggregateType<T extends GoogleMeetSessionAggregateArgs> = {
        [P in keyof T & keyof AggregateGoogleMeetSession]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateGoogleMeetSession[P]>
      : GetScalarType<T[P], AggregateGoogleMeetSession[P]>
  }




  export type GoogleMeetSessionGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: GoogleMeetSessionWhereInput
    orderBy?: GoogleMeetSessionOrderByWithAggregationInput | GoogleMeetSessionOrderByWithAggregationInput[]
    by: GoogleMeetSessionScalarFieldEnum[] | GoogleMeetSessionScalarFieldEnum
    having?: GoogleMeetSessionScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: GoogleMeetSessionCountAggregateInputType | true
    _min?: GoogleMeetSessionMinAggregateInputType
    _max?: GoogleMeetSessionMaxAggregateInputType
  }

  export type GoogleMeetSessionGroupByOutputType = {
    id: string
    user_id: string
    space_name: string
    meeting_uri: string
    meeting_code: string | null
    title: string
    created_at: Date
    updated_at: Date
    _count: GoogleMeetSessionCountAggregateOutputType | null
    _min: GoogleMeetSessionMinAggregateOutputType | null
    _max: GoogleMeetSessionMaxAggregateOutputType | null
  }

  type GetGoogleMeetSessionGroupByPayload<T extends GoogleMeetSessionGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<GoogleMeetSessionGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof GoogleMeetSessionGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], GoogleMeetSessionGroupByOutputType[P]>
            : GetScalarType<T[P], GoogleMeetSessionGroupByOutputType[P]>
        }
      >
    >


  export type GoogleMeetSessionSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    user_id?: boolean
    space_name?: boolean
    meeting_uri?: boolean
    meeting_code?: boolean
    title?: boolean
    created_at?: boolean
    updated_at?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["googleMeetSession"]>

  export type GoogleMeetSessionSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    user_id?: boolean
    space_name?: boolean
    meeting_uri?: boolean
    meeting_code?: boolean
    title?: boolean
    created_at?: boolean
    updated_at?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["googleMeetSession"]>

  export type GoogleMeetSessionSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    user_id?: boolean
    space_name?: boolean
    meeting_uri?: boolean
    meeting_code?: boolean
    title?: boolean
    created_at?: boolean
    updated_at?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["googleMeetSession"]>

  export type GoogleMeetSessionSelectScalar = {
    id?: boolean
    user_id?: boolean
    space_name?: boolean
    meeting_uri?: boolean
    meeting_code?: boolean
    title?: boolean
    created_at?: boolean
    updated_at?: boolean
  }

  export type GoogleMeetSessionOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "user_id" | "space_name" | "meeting_uri" | "meeting_code" | "title" | "created_at" | "updated_at", ExtArgs["result"]["googleMeetSession"]>
  export type GoogleMeetSessionInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type GoogleMeetSessionIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type GoogleMeetSessionIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }

  export type $GoogleMeetSessionPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "GoogleMeetSession"
    objects: {
      user: Prisma.$UserPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      user_id: string
      space_name: string
      meeting_uri: string
      meeting_code: string | null
      title: string
      created_at: Date
      updated_at: Date
    }, ExtArgs["result"]["googleMeetSession"]>
    composites: {}
  }

  type GoogleMeetSessionGetPayload<S extends boolean | null | undefined | GoogleMeetSessionDefaultArgs> = $Result.GetResult<Prisma.$GoogleMeetSessionPayload, S>

  type GoogleMeetSessionCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<GoogleMeetSessionFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: GoogleMeetSessionCountAggregateInputType | true
    }

  export interface GoogleMeetSessionDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['GoogleMeetSession'], meta: { name: 'GoogleMeetSession' } }
    /**
     * Find zero or one GoogleMeetSession that matches the filter.
     * @param {GoogleMeetSessionFindUniqueArgs} args - Arguments to find a GoogleMeetSession
     * @example
     * // Get one GoogleMeetSession
     * const googleMeetSession = await prisma.googleMeetSession.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends GoogleMeetSessionFindUniqueArgs>(args: SelectSubset<T, GoogleMeetSessionFindUniqueArgs<ExtArgs>>): Prisma__GoogleMeetSessionClient<$Result.GetResult<Prisma.$GoogleMeetSessionPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one GoogleMeetSession that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {GoogleMeetSessionFindUniqueOrThrowArgs} args - Arguments to find a GoogleMeetSession
     * @example
     * // Get one GoogleMeetSession
     * const googleMeetSession = await prisma.googleMeetSession.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends GoogleMeetSessionFindUniqueOrThrowArgs>(args: SelectSubset<T, GoogleMeetSessionFindUniqueOrThrowArgs<ExtArgs>>): Prisma__GoogleMeetSessionClient<$Result.GetResult<Prisma.$GoogleMeetSessionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first GoogleMeetSession that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GoogleMeetSessionFindFirstArgs} args - Arguments to find a GoogleMeetSession
     * @example
     * // Get one GoogleMeetSession
     * const googleMeetSession = await prisma.googleMeetSession.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends GoogleMeetSessionFindFirstArgs>(args?: SelectSubset<T, GoogleMeetSessionFindFirstArgs<ExtArgs>>): Prisma__GoogleMeetSessionClient<$Result.GetResult<Prisma.$GoogleMeetSessionPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first GoogleMeetSession that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GoogleMeetSessionFindFirstOrThrowArgs} args - Arguments to find a GoogleMeetSession
     * @example
     * // Get one GoogleMeetSession
     * const googleMeetSession = await prisma.googleMeetSession.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends GoogleMeetSessionFindFirstOrThrowArgs>(args?: SelectSubset<T, GoogleMeetSessionFindFirstOrThrowArgs<ExtArgs>>): Prisma__GoogleMeetSessionClient<$Result.GetResult<Prisma.$GoogleMeetSessionPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more GoogleMeetSessions that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GoogleMeetSessionFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all GoogleMeetSessions
     * const googleMeetSessions = await prisma.googleMeetSession.findMany()
     * 
     * // Get first 10 GoogleMeetSessions
     * const googleMeetSessions = await prisma.googleMeetSession.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const googleMeetSessionWithIdOnly = await prisma.googleMeetSession.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends GoogleMeetSessionFindManyArgs>(args?: SelectSubset<T, GoogleMeetSessionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$GoogleMeetSessionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a GoogleMeetSession.
     * @param {GoogleMeetSessionCreateArgs} args - Arguments to create a GoogleMeetSession.
     * @example
     * // Create one GoogleMeetSession
     * const GoogleMeetSession = await prisma.googleMeetSession.create({
     *   data: {
     *     // ... data to create a GoogleMeetSession
     *   }
     * })
     * 
     */
    create<T extends GoogleMeetSessionCreateArgs>(args: SelectSubset<T, GoogleMeetSessionCreateArgs<ExtArgs>>): Prisma__GoogleMeetSessionClient<$Result.GetResult<Prisma.$GoogleMeetSessionPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many GoogleMeetSessions.
     * @param {GoogleMeetSessionCreateManyArgs} args - Arguments to create many GoogleMeetSessions.
     * @example
     * // Create many GoogleMeetSessions
     * const googleMeetSession = await prisma.googleMeetSession.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends GoogleMeetSessionCreateManyArgs>(args?: SelectSubset<T, GoogleMeetSessionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many GoogleMeetSessions and returns the data saved in the database.
     * @param {GoogleMeetSessionCreateManyAndReturnArgs} args - Arguments to create many GoogleMeetSessions.
     * @example
     * // Create many GoogleMeetSessions
     * const googleMeetSession = await prisma.googleMeetSession.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many GoogleMeetSessions and only return the `id`
     * const googleMeetSessionWithIdOnly = await prisma.googleMeetSession.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends GoogleMeetSessionCreateManyAndReturnArgs>(args?: SelectSubset<T, GoogleMeetSessionCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$GoogleMeetSessionPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a GoogleMeetSession.
     * @param {GoogleMeetSessionDeleteArgs} args - Arguments to delete one GoogleMeetSession.
     * @example
     * // Delete one GoogleMeetSession
     * const GoogleMeetSession = await prisma.googleMeetSession.delete({
     *   where: {
     *     // ... filter to delete one GoogleMeetSession
     *   }
     * })
     * 
     */
    delete<T extends GoogleMeetSessionDeleteArgs>(args: SelectSubset<T, GoogleMeetSessionDeleteArgs<ExtArgs>>): Prisma__GoogleMeetSessionClient<$Result.GetResult<Prisma.$GoogleMeetSessionPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one GoogleMeetSession.
     * @param {GoogleMeetSessionUpdateArgs} args - Arguments to update one GoogleMeetSession.
     * @example
     * // Update one GoogleMeetSession
     * const googleMeetSession = await prisma.googleMeetSession.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends GoogleMeetSessionUpdateArgs>(args: SelectSubset<T, GoogleMeetSessionUpdateArgs<ExtArgs>>): Prisma__GoogleMeetSessionClient<$Result.GetResult<Prisma.$GoogleMeetSessionPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more GoogleMeetSessions.
     * @param {GoogleMeetSessionDeleteManyArgs} args - Arguments to filter GoogleMeetSessions to delete.
     * @example
     * // Delete a few GoogleMeetSessions
     * const { count } = await prisma.googleMeetSession.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends GoogleMeetSessionDeleteManyArgs>(args?: SelectSubset<T, GoogleMeetSessionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more GoogleMeetSessions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GoogleMeetSessionUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many GoogleMeetSessions
     * const googleMeetSession = await prisma.googleMeetSession.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends GoogleMeetSessionUpdateManyArgs>(args: SelectSubset<T, GoogleMeetSessionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more GoogleMeetSessions and returns the data updated in the database.
     * @param {GoogleMeetSessionUpdateManyAndReturnArgs} args - Arguments to update many GoogleMeetSessions.
     * @example
     * // Update many GoogleMeetSessions
     * const googleMeetSession = await prisma.googleMeetSession.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more GoogleMeetSessions and only return the `id`
     * const googleMeetSessionWithIdOnly = await prisma.googleMeetSession.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends GoogleMeetSessionUpdateManyAndReturnArgs>(args: SelectSubset<T, GoogleMeetSessionUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$GoogleMeetSessionPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one GoogleMeetSession.
     * @param {GoogleMeetSessionUpsertArgs} args - Arguments to update or create a GoogleMeetSession.
     * @example
     * // Update or create a GoogleMeetSession
     * const googleMeetSession = await prisma.googleMeetSession.upsert({
     *   create: {
     *     // ... data to create a GoogleMeetSession
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the GoogleMeetSession we want to update
     *   }
     * })
     */
    upsert<T extends GoogleMeetSessionUpsertArgs>(args: SelectSubset<T, GoogleMeetSessionUpsertArgs<ExtArgs>>): Prisma__GoogleMeetSessionClient<$Result.GetResult<Prisma.$GoogleMeetSessionPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of GoogleMeetSessions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GoogleMeetSessionCountArgs} args - Arguments to filter GoogleMeetSessions to count.
     * @example
     * // Count the number of GoogleMeetSessions
     * const count = await prisma.googleMeetSession.count({
     *   where: {
     *     // ... the filter for the GoogleMeetSessions we want to count
     *   }
     * })
    **/
    count<T extends GoogleMeetSessionCountArgs>(
      args?: Subset<T, GoogleMeetSessionCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], GoogleMeetSessionCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a GoogleMeetSession.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GoogleMeetSessionAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends GoogleMeetSessionAggregateArgs>(args: Subset<T, GoogleMeetSessionAggregateArgs>): Prisma.PrismaPromise<GetGoogleMeetSessionAggregateType<T>>

    /**
     * Group by GoogleMeetSession.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GoogleMeetSessionGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends GoogleMeetSessionGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: GoogleMeetSessionGroupByArgs['orderBy'] }
        : { orderBy?: GoogleMeetSessionGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, GoogleMeetSessionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetGoogleMeetSessionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the GoogleMeetSession model
   */
  readonly fields: GoogleMeetSessionFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for GoogleMeetSession.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__GoogleMeetSessionClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    user<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the GoogleMeetSession model
   */
  interface GoogleMeetSessionFieldRefs {
    readonly id: FieldRef<"GoogleMeetSession", 'String'>
    readonly user_id: FieldRef<"GoogleMeetSession", 'String'>
    readonly space_name: FieldRef<"GoogleMeetSession", 'String'>
    readonly meeting_uri: FieldRef<"GoogleMeetSession", 'String'>
    readonly meeting_code: FieldRef<"GoogleMeetSession", 'String'>
    readonly title: FieldRef<"GoogleMeetSession", 'String'>
    readonly created_at: FieldRef<"GoogleMeetSession", 'DateTime'>
    readonly updated_at: FieldRef<"GoogleMeetSession", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * GoogleMeetSession findUnique
   */
  export type GoogleMeetSessionFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GoogleMeetSession
     */
    select?: GoogleMeetSessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GoogleMeetSession
     */
    omit?: GoogleMeetSessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GoogleMeetSessionInclude<ExtArgs> | null
    /**
     * Filter, which GoogleMeetSession to fetch.
     */
    where: GoogleMeetSessionWhereUniqueInput
  }

  /**
   * GoogleMeetSession findUniqueOrThrow
   */
  export type GoogleMeetSessionFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GoogleMeetSession
     */
    select?: GoogleMeetSessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GoogleMeetSession
     */
    omit?: GoogleMeetSessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GoogleMeetSessionInclude<ExtArgs> | null
    /**
     * Filter, which GoogleMeetSession to fetch.
     */
    where: GoogleMeetSessionWhereUniqueInput
  }

  /**
   * GoogleMeetSession findFirst
   */
  export type GoogleMeetSessionFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GoogleMeetSession
     */
    select?: GoogleMeetSessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GoogleMeetSession
     */
    omit?: GoogleMeetSessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GoogleMeetSessionInclude<ExtArgs> | null
    /**
     * Filter, which GoogleMeetSession to fetch.
     */
    where?: GoogleMeetSessionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of GoogleMeetSessions to fetch.
     */
    orderBy?: GoogleMeetSessionOrderByWithRelationInput | GoogleMeetSessionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for GoogleMeetSessions.
     */
    cursor?: GoogleMeetSessionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` GoogleMeetSessions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` GoogleMeetSessions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of GoogleMeetSessions.
     */
    distinct?: GoogleMeetSessionScalarFieldEnum | GoogleMeetSessionScalarFieldEnum[]
  }

  /**
   * GoogleMeetSession findFirstOrThrow
   */
  export type GoogleMeetSessionFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GoogleMeetSession
     */
    select?: GoogleMeetSessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GoogleMeetSession
     */
    omit?: GoogleMeetSessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GoogleMeetSessionInclude<ExtArgs> | null
    /**
     * Filter, which GoogleMeetSession to fetch.
     */
    where?: GoogleMeetSessionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of GoogleMeetSessions to fetch.
     */
    orderBy?: GoogleMeetSessionOrderByWithRelationInput | GoogleMeetSessionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for GoogleMeetSessions.
     */
    cursor?: GoogleMeetSessionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` GoogleMeetSessions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` GoogleMeetSessions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of GoogleMeetSessions.
     */
    distinct?: GoogleMeetSessionScalarFieldEnum | GoogleMeetSessionScalarFieldEnum[]
  }

  /**
   * GoogleMeetSession findMany
   */
  export type GoogleMeetSessionFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GoogleMeetSession
     */
    select?: GoogleMeetSessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GoogleMeetSession
     */
    omit?: GoogleMeetSessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GoogleMeetSessionInclude<ExtArgs> | null
    /**
     * Filter, which GoogleMeetSessions to fetch.
     */
    where?: GoogleMeetSessionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of GoogleMeetSessions to fetch.
     */
    orderBy?: GoogleMeetSessionOrderByWithRelationInput | GoogleMeetSessionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing GoogleMeetSessions.
     */
    cursor?: GoogleMeetSessionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` GoogleMeetSessions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` GoogleMeetSessions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of GoogleMeetSessions.
     */
    distinct?: GoogleMeetSessionScalarFieldEnum | GoogleMeetSessionScalarFieldEnum[]
  }

  /**
   * GoogleMeetSession create
   */
  export type GoogleMeetSessionCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GoogleMeetSession
     */
    select?: GoogleMeetSessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GoogleMeetSession
     */
    omit?: GoogleMeetSessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GoogleMeetSessionInclude<ExtArgs> | null
    /**
     * The data needed to create a GoogleMeetSession.
     */
    data: XOR<GoogleMeetSessionCreateInput, GoogleMeetSessionUncheckedCreateInput>
  }

  /**
   * GoogleMeetSession createMany
   */
  export type GoogleMeetSessionCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many GoogleMeetSessions.
     */
    data: GoogleMeetSessionCreateManyInput | GoogleMeetSessionCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * GoogleMeetSession createManyAndReturn
   */
  export type GoogleMeetSessionCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GoogleMeetSession
     */
    select?: GoogleMeetSessionSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the GoogleMeetSession
     */
    omit?: GoogleMeetSessionOmit<ExtArgs> | null
    /**
     * The data used to create many GoogleMeetSessions.
     */
    data: GoogleMeetSessionCreateManyInput | GoogleMeetSessionCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GoogleMeetSessionIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * GoogleMeetSession update
   */
  export type GoogleMeetSessionUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GoogleMeetSession
     */
    select?: GoogleMeetSessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GoogleMeetSession
     */
    omit?: GoogleMeetSessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GoogleMeetSessionInclude<ExtArgs> | null
    /**
     * The data needed to update a GoogleMeetSession.
     */
    data: XOR<GoogleMeetSessionUpdateInput, GoogleMeetSessionUncheckedUpdateInput>
    /**
     * Choose, which GoogleMeetSession to update.
     */
    where: GoogleMeetSessionWhereUniqueInput
  }

  /**
   * GoogleMeetSession updateMany
   */
  export type GoogleMeetSessionUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update GoogleMeetSessions.
     */
    data: XOR<GoogleMeetSessionUpdateManyMutationInput, GoogleMeetSessionUncheckedUpdateManyInput>
    /**
     * Filter which GoogleMeetSessions to update
     */
    where?: GoogleMeetSessionWhereInput
    /**
     * Limit how many GoogleMeetSessions to update.
     */
    limit?: number
  }

  /**
   * GoogleMeetSession updateManyAndReturn
   */
  export type GoogleMeetSessionUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GoogleMeetSession
     */
    select?: GoogleMeetSessionSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the GoogleMeetSession
     */
    omit?: GoogleMeetSessionOmit<ExtArgs> | null
    /**
     * The data used to update GoogleMeetSessions.
     */
    data: XOR<GoogleMeetSessionUpdateManyMutationInput, GoogleMeetSessionUncheckedUpdateManyInput>
    /**
     * Filter which GoogleMeetSessions to update
     */
    where?: GoogleMeetSessionWhereInput
    /**
     * Limit how many GoogleMeetSessions to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GoogleMeetSessionIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * GoogleMeetSession upsert
   */
  export type GoogleMeetSessionUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GoogleMeetSession
     */
    select?: GoogleMeetSessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GoogleMeetSession
     */
    omit?: GoogleMeetSessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GoogleMeetSessionInclude<ExtArgs> | null
    /**
     * The filter to search for the GoogleMeetSession to update in case it exists.
     */
    where: GoogleMeetSessionWhereUniqueInput
    /**
     * In case the GoogleMeetSession found by the `where` argument doesn't exist, create a new GoogleMeetSession with this data.
     */
    create: XOR<GoogleMeetSessionCreateInput, GoogleMeetSessionUncheckedCreateInput>
    /**
     * In case the GoogleMeetSession was found with the provided `where` argument, update it with this data.
     */
    update: XOR<GoogleMeetSessionUpdateInput, GoogleMeetSessionUncheckedUpdateInput>
  }

  /**
   * GoogleMeetSession delete
   */
  export type GoogleMeetSessionDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GoogleMeetSession
     */
    select?: GoogleMeetSessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GoogleMeetSession
     */
    omit?: GoogleMeetSessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GoogleMeetSessionInclude<ExtArgs> | null
    /**
     * Filter which GoogleMeetSession to delete.
     */
    where: GoogleMeetSessionWhereUniqueInput
  }

  /**
   * GoogleMeetSession deleteMany
   */
  export type GoogleMeetSessionDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which GoogleMeetSessions to delete
     */
    where?: GoogleMeetSessionWhereInput
    /**
     * Limit how many GoogleMeetSessions to delete.
     */
    limit?: number
  }

  /**
   * GoogleMeetSession without action
   */
  export type GoogleMeetSessionDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GoogleMeetSession
     */
    select?: GoogleMeetSessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GoogleMeetSession
     */
    omit?: GoogleMeetSessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GoogleMeetSessionInclude<ExtArgs> | null
  }


  /**
   * Model MeetWise
   */

  export type AggregateMeetWise = {
    _count: MeetWiseCountAggregateOutputType | null
    _min: MeetWiseMinAggregateOutputType | null
    _max: MeetWiseMaxAggregateOutputType | null
  }

  export type MeetWiseMinAggregateOutputType = {
    id: string | null
    name_document: string | null
    author_id: string | null
    text: string | null
    pdf_path: string | null
    is_deleted: boolean | null
    created_at: Date | null
    updated_at: Date | null
    deleted_at: Date | null
  }

  export type MeetWiseMaxAggregateOutputType = {
    id: string | null
    name_document: string | null
    author_id: string | null
    text: string | null
    pdf_path: string | null
    is_deleted: boolean | null
    created_at: Date | null
    updated_at: Date | null
    deleted_at: Date | null
  }

  export type MeetWiseCountAggregateOutputType = {
    id: number
    name_document: number
    author_id: number
    text: number
    pdf_path: number
    is_deleted: number
    created_at: number
    updated_at: number
    deleted_at: number
    _all: number
  }


  export type MeetWiseMinAggregateInputType = {
    id?: true
    name_document?: true
    author_id?: true
    text?: true
    pdf_path?: true
    is_deleted?: true
    created_at?: true
    updated_at?: true
    deleted_at?: true
  }

  export type MeetWiseMaxAggregateInputType = {
    id?: true
    name_document?: true
    author_id?: true
    text?: true
    pdf_path?: true
    is_deleted?: true
    created_at?: true
    updated_at?: true
    deleted_at?: true
  }

  export type MeetWiseCountAggregateInputType = {
    id?: true
    name_document?: true
    author_id?: true
    text?: true
    pdf_path?: true
    is_deleted?: true
    created_at?: true
    updated_at?: true
    deleted_at?: true
    _all?: true
  }

  export type MeetWiseAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which MeetWise to aggregate.
     */
    where?: MeetWiseWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of MeetWises to fetch.
     */
    orderBy?: MeetWiseOrderByWithRelationInput | MeetWiseOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: MeetWiseWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` MeetWises from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` MeetWises.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned MeetWises
    **/
    _count?: true | MeetWiseCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: MeetWiseMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: MeetWiseMaxAggregateInputType
  }

  export type GetMeetWiseAggregateType<T extends MeetWiseAggregateArgs> = {
        [P in keyof T & keyof AggregateMeetWise]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateMeetWise[P]>
      : GetScalarType<T[P], AggregateMeetWise[P]>
  }




  export type MeetWiseGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: MeetWiseWhereInput
    orderBy?: MeetWiseOrderByWithAggregationInput | MeetWiseOrderByWithAggregationInput[]
    by: MeetWiseScalarFieldEnum[] | MeetWiseScalarFieldEnum
    having?: MeetWiseScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: MeetWiseCountAggregateInputType | true
    _min?: MeetWiseMinAggregateInputType
    _max?: MeetWiseMaxAggregateInputType
  }

  export type MeetWiseGroupByOutputType = {
    id: string
    name_document: string
    author_id: string
    text: string | null
    pdf_path: string | null
    is_deleted: boolean
    created_at: Date
    updated_at: Date
    deleted_at: Date | null
    _count: MeetWiseCountAggregateOutputType | null
    _min: MeetWiseMinAggregateOutputType | null
    _max: MeetWiseMaxAggregateOutputType | null
  }

  type GetMeetWiseGroupByPayload<T extends MeetWiseGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<MeetWiseGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof MeetWiseGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], MeetWiseGroupByOutputType[P]>
            : GetScalarType<T[P], MeetWiseGroupByOutputType[P]>
        }
      >
    >


  export type MeetWiseSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name_document?: boolean
    author_id?: boolean
    text?: boolean
    pdf_path?: boolean
    is_deleted?: boolean
    created_at?: boolean
    updated_at?: boolean
    deleted_at?: boolean
    document_histories?: boolean | MeetWise$document_historiesArgs<ExtArgs>
    author?: boolean | UserDefaultArgs<ExtArgs>
    _count?: boolean | MeetWiseCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["meetWise"]>

  export type MeetWiseSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name_document?: boolean
    author_id?: boolean
    text?: boolean
    pdf_path?: boolean
    is_deleted?: boolean
    created_at?: boolean
    updated_at?: boolean
    deleted_at?: boolean
    author?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["meetWise"]>

  export type MeetWiseSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name_document?: boolean
    author_id?: boolean
    text?: boolean
    pdf_path?: boolean
    is_deleted?: boolean
    created_at?: boolean
    updated_at?: boolean
    deleted_at?: boolean
    author?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["meetWise"]>

  export type MeetWiseSelectScalar = {
    id?: boolean
    name_document?: boolean
    author_id?: boolean
    text?: boolean
    pdf_path?: boolean
    is_deleted?: boolean
    created_at?: boolean
    updated_at?: boolean
    deleted_at?: boolean
  }

  export type MeetWiseOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "name_document" | "author_id" | "text" | "pdf_path" | "is_deleted" | "created_at" | "updated_at" | "deleted_at", ExtArgs["result"]["meetWise"]>
  export type MeetWiseInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    document_histories?: boolean | MeetWise$document_historiesArgs<ExtArgs>
    author?: boolean | UserDefaultArgs<ExtArgs>
    _count?: boolean | MeetWiseCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type MeetWiseIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    author?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type MeetWiseIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    author?: boolean | UserDefaultArgs<ExtArgs>
  }

  export type $MeetWisePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "MeetWise"
    objects: {
      document_histories: Prisma.$DocumentHistoryPayload<ExtArgs>[]
      author: Prisma.$UserPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      name_document: string
      author_id: string
      text: string | null
      pdf_path: string | null
      is_deleted: boolean
      created_at: Date
      updated_at: Date
      deleted_at: Date | null
    }, ExtArgs["result"]["meetWise"]>
    composites: {}
  }

  type MeetWiseGetPayload<S extends boolean | null | undefined | MeetWiseDefaultArgs> = $Result.GetResult<Prisma.$MeetWisePayload, S>

  type MeetWiseCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<MeetWiseFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: MeetWiseCountAggregateInputType | true
    }

  export interface MeetWiseDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['MeetWise'], meta: { name: 'MeetWise' } }
    /**
     * Find zero or one MeetWise that matches the filter.
     * @param {MeetWiseFindUniqueArgs} args - Arguments to find a MeetWise
     * @example
     * // Get one MeetWise
     * const meetWise = await prisma.meetWise.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends MeetWiseFindUniqueArgs>(args: SelectSubset<T, MeetWiseFindUniqueArgs<ExtArgs>>): Prisma__MeetWiseClient<$Result.GetResult<Prisma.$MeetWisePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one MeetWise that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {MeetWiseFindUniqueOrThrowArgs} args - Arguments to find a MeetWise
     * @example
     * // Get one MeetWise
     * const meetWise = await prisma.meetWise.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends MeetWiseFindUniqueOrThrowArgs>(args: SelectSubset<T, MeetWiseFindUniqueOrThrowArgs<ExtArgs>>): Prisma__MeetWiseClient<$Result.GetResult<Prisma.$MeetWisePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first MeetWise that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MeetWiseFindFirstArgs} args - Arguments to find a MeetWise
     * @example
     * // Get one MeetWise
     * const meetWise = await prisma.meetWise.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends MeetWiseFindFirstArgs>(args?: SelectSubset<T, MeetWiseFindFirstArgs<ExtArgs>>): Prisma__MeetWiseClient<$Result.GetResult<Prisma.$MeetWisePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first MeetWise that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MeetWiseFindFirstOrThrowArgs} args - Arguments to find a MeetWise
     * @example
     * // Get one MeetWise
     * const meetWise = await prisma.meetWise.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends MeetWiseFindFirstOrThrowArgs>(args?: SelectSubset<T, MeetWiseFindFirstOrThrowArgs<ExtArgs>>): Prisma__MeetWiseClient<$Result.GetResult<Prisma.$MeetWisePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more MeetWises that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MeetWiseFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all MeetWises
     * const meetWises = await prisma.meetWise.findMany()
     * 
     * // Get first 10 MeetWises
     * const meetWises = await prisma.meetWise.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const meetWiseWithIdOnly = await prisma.meetWise.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends MeetWiseFindManyArgs>(args?: SelectSubset<T, MeetWiseFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MeetWisePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a MeetWise.
     * @param {MeetWiseCreateArgs} args - Arguments to create a MeetWise.
     * @example
     * // Create one MeetWise
     * const MeetWise = await prisma.meetWise.create({
     *   data: {
     *     // ... data to create a MeetWise
     *   }
     * })
     * 
     */
    create<T extends MeetWiseCreateArgs>(args: SelectSubset<T, MeetWiseCreateArgs<ExtArgs>>): Prisma__MeetWiseClient<$Result.GetResult<Prisma.$MeetWisePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many MeetWises.
     * @param {MeetWiseCreateManyArgs} args - Arguments to create many MeetWises.
     * @example
     * // Create many MeetWises
     * const meetWise = await prisma.meetWise.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends MeetWiseCreateManyArgs>(args?: SelectSubset<T, MeetWiseCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many MeetWises and returns the data saved in the database.
     * @param {MeetWiseCreateManyAndReturnArgs} args - Arguments to create many MeetWises.
     * @example
     * // Create many MeetWises
     * const meetWise = await prisma.meetWise.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many MeetWises and only return the `id`
     * const meetWiseWithIdOnly = await prisma.meetWise.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends MeetWiseCreateManyAndReturnArgs>(args?: SelectSubset<T, MeetWiseCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MeetWisePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a MeetWise.
     * @param {MeetWiseDeleteArgs} args - Arguments to delete one MeetWise.
     * @example
     * // Delete one MeetWise
     * const MeetWise = await prisma.meetWise.delete({
     *   where: {
     *     // ... filter to delete one MeetWise
     *   }
     * })
     * 
     */
    delete<T extends MeetWiseDeleteArgs>(args: SelectSubset<T, MeetWiseDeleteArgs<ExtArgs>>): Prisma__MeetWiseClient<$Result.GetResult<Prisma.$MeetWisePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one MeetWise.
     * @param {MeetWiseUpdateArgs} args - Arguments to update one MeetWise.
     * @example
     * // Update one MeetWise
     * const meetWise = await prisma.meetWise.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends MeetWiseUpdateArgs>(args: SelectSubset<T, MeetWiseUpdateArgs<ExtArgs>>): Prisma__MeetWiseClient<$Result.GetResult<Prisma.$MeetWisePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more MeetWises.
     * @param {MeetWiseDeleteManyArgs} args - Arguments to filter MeetWises to delete.
     * @example
     * // Delete a few MeetWises
     * const { count } = await prisma.meetWise.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends MeetWiseDeleteManyArgs>(args?: SelectSubset<T, MeetWiseDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more MeetWises.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MeetWiseUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many MeetWises
     * const meetWise = await prisma.meetWise.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends MeetWiseUpdateManyArgs>(args: SelectSubset<T, MeetWiseUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more MeetWises and returns the data updated in the database.
     * @param {MeetWiseUpdateManyAndReturnArgs} args - Arguments to update many MeetWises.
     * @example
     * // Update many MeetWises
     * const meetWise = await prisma.meetWise.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more MeetWises and only return the `id`
     * const meetWiseWithIdOnly = await prisma.meetWise.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends MeetWiseUpdateManyAndReturnArgs>(args: SelectSubset<T, MeetWiseUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MeetWisePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one MeetWise.
     * @param {MeetWiseUpsertArgs} args - Arguments to update or create a MeetWise.
     * @example
     * // Update or create a MeetWise
     * const meetWise = await prisma.meetWise.upsert({
     *   create: {
     *     // ... data to create a MeetWise
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the MeetWise we want to update
     *   }
     * })
     */
    upsert<T extends MeetWiseUpsertArgs>(args: SelectSubset<T, MeetWiseUpsertArgs<ExtArgs>>): Prisma__MeetWiseClient<$Result.GetResult<Prisma.$MeetWisePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of MeetWises.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MeetWiseCountArgs} args - Arguments to filter MeetWises to count.
     * @example
     * // Count the number of MeetWises
     * const count = await prisma.meetWise.count({
     *   where: {
     *     // ... the filter for the MeetWises we want to count
     *   }
     * })
    **/
    count<T extends MeetWiseCountArgs>(
      args?: Subset<T, MeetWiseCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], MeetWiseCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a MeetWise.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MeetWiseAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends MeetWiseAggregateArgs>(args: Subset<T, MeetWiseAggregateArgs>): Prisma.PrismaPromise<GetMeetWiseAggregateType<T>>

    /**
     * Group by MeetWise.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MeetWiseGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends MeetWiseGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: MeetWiseGroupByArgs['orderBy'] }
        : { orderBy?: MeetWiseGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, MeetWiseGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetMeetWiseGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the MeetWise model
   */
  readonly fields: MeetWiseFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for MeetWise.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__MeetWiseClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    document_histories<T extends MeetWise$document_historiesArgs<ExtArgs> = {}>(args?: Subset<T, MeetWise$document_historiesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DocumentHistoryPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    author<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the MeetWise model
   */
  interface MeetWiseFieldRefs {
    readonly id: FieldRef<"MeetWise", 'String'>
    readonly name_document: FieldRef<"MeetWise", 'String'>
    readonly author_id: FieldRef<"MeetWise", 'String'>
    readonly text: FieldRef<"MeetWise", 'String'>
    readonly pdf_path: FieldRef<"MeetWise", 'String'>
    readonly is_deleted: FieldRef<"MeetWise", 'Boolean'>
    readonly created_at: FieldRef<"MeetWise", 'DateTime'>
    readonly updated_at: FieldRef<"MeetWise", 'DateTime'>
    readonly deleted_at: FieldRef<"MeetWise", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * MeetWise findUnique
   */
  export type MeetWiseFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MeetWise
     */
    select?: MeetWiseSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MeetWise
     */
    omit?: MeetWiseOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MeetWiseInclude<ExtArgs> | null
    /**
     * Filter, which MeetWise to fetch.
     */
    where: MeetWiseWhereUniqueInput
  }

  /**
   * MeetWise findUniqueOrThrow
   */
  export type MeetWiseFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MeetWise
     */
    select?: MeetWiseSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MeetWise
     */
    omit?: MeetWiseOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MeetWiseInclude<ExtArgs> | null
    /**
     * Filter, which MeetWise to fetch.
     */
    where: MeetWiseWhereUniqueInput
  }

  /**
   * MeetWise findFirst
   */
  export type MeetWiseFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MeetWise
     */
    select?: MeetWiseSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MeetWise
     */
    omit?: MeetWiseOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MeetWiseInclude<ExtArgs> | null
    /**
     * Filter, which MeetWise to fetch.
     */
    where?: MeetWiseWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of MeetWises to fetch.
     */
    orderBy?: MeetWiseOrderByWithRelationInput | MeetWiseOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for MeetWises.
     */
    cursor?: MeetWiseWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` MeetWises from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` MeetWises.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of MeetWises.
     */
    distinct?: MeetWiseScalarFieldEnum | MeetWiseScalarFieldEnum[]
  }

  /**
   * MeetWise findFirstOrThrow
   */
  export type MeetWiseFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MeetWise
     */
    select?: MeetWiseSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MeetWise
     */
    omit?: MeetWiseOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MeetWiseInclude<ExtArgs> | null
    /**
     * Filter, which MeetWise to fetch.
     */
    where?: MeetWiseWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of MeetWises to fetch.
     */
    orderBy?: MeetWiseOrderByWithRelationInput | MeetWiseOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for MeetWises.
     */
    cursor?: MeetWiseWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` MeetWises from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` MeetWises.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of MeetWises.
     */
    distinct?: MeetWiseScalarFieldEnum | MeetWiseScalarFieldEnum[]
  }

  /**
   * MeetWise findMany
   */
  export type MeetWiseFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MeetWise
     */
    select?: MeetWiseSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MeetWise
     */
    omit?: MeetWiseOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MeetWiseInclude<ExtArgs> | null
    /**
     * Filter, which MeetWises to fetch.
     */
    where?: MeetWiseWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of MeetWises to fetch.
     */
    orderBy?: MeetWiseOrderByWithRelationInput | MeetWiseOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing MeetWises.
     */
    cursor?: MeetWiseWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` MeetWises from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` MeetWises.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of MeetWises.
     */
    distinct?: MeetWiseScalarFieldEnum | MeetWiseScalarFieldEnum[]
  }

  /**
   * MeetWise create
   */
  export type MeetWiseCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MeetWise
     */
    select?: MeetWiseSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MeetWise
     */
    omit?: MeetWiseOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MeetWiseInclude<ExtArgs> | null
    /**
     * The data needed to create a MeetWise.
     */
    data: XOR<MeetWiseCreateInput, MeetWiseUncheckedCreateInput>
  }

  /**
   * MeetWise createMany
   */
  export type MeetWiseCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many MeetWises.
     */
    data: MeetWiseCreateManyInput | MeetWiseCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * MeetWise createManyAndReturn
   */
  export type MeetWiseCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MeetWise
     */
    select?: MeetWiseSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the MeetWise
     */
    omit?: MeetWiseOmit<ExtArgs> | null
    /**
     * The data used to create many MeetWises.
     */
    data: MeetWiseCreateManyInput | MeetWiseCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MeetWiseIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * MeetWise update
   */
  export type MeetWiseUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MeetWise
     */
    select?: MeetWiseSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MeetWise
     */
    omit?: MeetWiseOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MeetWiseInclude<ExtArgs> | null
    /**
     * The data needed to update a MeetWise.
     */
    data: XOR<MeetWiseUpdateInput, MeetWiseUncheckedUpdateInput>
    /**
     * Choose, which MeetWise to update.
     */
    where: MeetWiseWhereUniqueInput
  }

  /**
   * MeetWise updateMany
   */
  export type MeetWiseUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update MeetWises.
     */
    data: XOR<MeetWiseUpdateManyMutationInput, MeetWiseUncheckedUpdateManyInput>
    /**
     * Filter which MeetWises to update
     */
    where?: MeetWiseWhereInput
    /**
     * Limit how many MeetWises to update.
     */
    limit?: number
  }

  /**
   * MeetWise updateManyAndReturn
   */
  export type MeetWiseUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MeetWise
     */
    select?: MeetWiseSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the MeetWise
     */
    omit?: MeetWiseOmit<ExtArgs> | null
    /**
     * The data used to update MeetWises.
     */
    data: XOR<MeetWiseUpdateManyMutationInput, MeetWiseUncheckedUpdateManyInput>
    /**
     * Filter which MeetWises to update
     */
    where?: MeetWiseWhereInput
    /**
     * Limit how many MeetWises to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MeetWiseIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * MeetWise upsert
   */
  export type MeetWiseUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MeetWise
     */
    select?: MeetWiseSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MeetWise
     */
    omit?: MeetWiseOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MeetWiseInclude<ExtArgs> | null
    /**
     * The filter to search for the MeetWise to update in case it exists.
     */
    where: MeetWiseWhereUniqueInput
    /**
     * In case the MeetWise found by the `where` argument doesn't exist, create a new MeetWise with this data.
     */
    create: XOR<MeetWiseCreateInput, MeetWiseUncheckedCreateInput>
    /**
     * In case the MeetWise was found with the provided `where` argument, update it with this data.
     */
    update: XOR<MeetWiseUpdateInput, MeetWiseUncheckedUpdateInput>
  }

  /**
   * MeetWise delete
   */
  export type MeetWiseDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MeetWise
     */
    select?: MeetWiseSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MeetWise
     */
    omit?: MeetWiseOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MeetWiseInclude<ExtArgs> | null
    /**
     * Filter which MeetWise to delete.
     */
    where: MeetWiseWhereUniqueInput
  }

  /**
   * MeetWise deleteMany
   */
  export type MeetWiseDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which MeetWises to delete
     */
    where?: MeetWiseWhereInput
    /**
     * Limit how many MeetWises to delete.
     */
    limit?: number
  }

  /**
   * MeetWise.document_histories
   */
  export type MeetWise$document_historiesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DocumentHistory
     */
    select?: DocumentHistorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the DocumentHistory
     */
    omit?: DocumentHistoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DocumentHistoryInclude<ExtArgs> | null
    where?: DocumentHistoryWhereInput
    orderBy?: DocumentHistoryOrderByWithRelationInput | DocumentHistoryOrderByWithRelationInput[]
    cursor?: DocumentHistoryWhereUniqueInput
    take?: number
    skip?: number
    distinct?: DocumentHistoryScalarFieldEnum | DocumentHistoryScalarFieldEnum[]
  }

  /**
   * MeetWise without action
   */
  export type MeetWiseDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MeetWise
     */
    select?: MeetWiseSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MeetWise
     */
    omit?: MeetWiseOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MeetWiseInclude<ExtArgs> | null
  }


  /**
   * Model DocumentHistory
   */

  export type AggregateDocumentHistory = {
    _count: DocumentHistoryCountAggregateOutputType | null
    _min: DocumentHistoryMinAggregateOutputType | null
    _max: DocumentHistoryMaxAggregateOutputType | null
  }

  export type DocumentHistoryMinAggregateOutputType = {
    id: string | null
    document_id: string | null
    text: string | null
    is_deleted: boolean | null
    created_at: Date | null
    updated_at: Date | null
    deleted_at: Date | null
  }

  export type DocumentHistoryMaxAggregateOutputType = {
    id: string | null
    document_id: string | null
    text: string | null
    is_deleted: boolean | null
    created_at: Date | null
    updated_at: Date | null
    deleted_at: Date | null
  }

  export type DocumentHistoryCountAggregateOutputType = {
    id: number
    document_id: number
    text: number
    is_deleted: number
    created_at: number
    updated_at: number
    deleted_at: number
    _all: number
  }


  export type DocumentHistoryMinAggregateInputType = {
    id?: true
    document_id?: true
    text?: true
    is_deleted?: true
    created_at?: true
    updated_at?: true
    deleted_at?: true
  }

  export type DocumentHistoryMaxAggregateInputType = {
    id?: true
    document_id?: true
    text?: true
    is_deleted?: true
    created_at?: true
    updated_at?: true
    deleted_at?: true
  }

  export type DocumentHistoryCountAggregateInputType = {
    id?: true
    document_id?: true
    text?: true
    is_deleted?: true
    created_at?: true
    updated_at?: true
    deleted_at?: true
    _all?: true
  }

  export type DocumentHistoryAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which DocumentHistory to aggregate.
     */
    where?: DocumentHistoryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DocumentHistories to fetch.
     */
    orderBy?: DocumentHistoryOrderByWithRelationInput | DocumentHistoryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: DocumentHistoryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DocumentHistories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DocumentHistories.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned DocumentHistories
    **/
    _count?: true | DocumentHistoryCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: DocumentHistoryMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: DocumentHistoryMaxAggregateInputType
  }

  export type GetDocumentHistoryAggregateType<T extends DocumentHistoryAggregateArgs> = {
        [P in keyof T & keyof AggregateDocumentHistory]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateDocumentHistory[P]>
      : GetScalarType<T[P], AggregateDocumentHistory[P]>
  }




  export type DocumentHistoryGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: DocumentHistoryWhereInput
    orderBy?: DocumentHistoryOrderByWithAggregationInput | DocumentHistoryOrderByWithAggregationInput[]
    by: DocumentHistoryScalarFieldEnum[] | DocumentHistoryScalarFieldEnum
    having?: DocumentHistoryScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: DocumentHistoryCountAggregateInputType | true
    _min?: DocumentHistoryMinAggregateInputType
    _max?: DocumentHistoryMaxAggregateInputType
  }

  export type DocumentHistoryGroupByOutputType = {
    id: string
    document_id: string
    text: string | null
    is_deleted: boolean
    created_at: Date
    updated_at: Date
    deleted_at: Date | null
    _count: DocumentHistoryCountAggregateOutputType | null
    _min: DocumentHistoryMinAggregateOutputType | null
    _max: DocumentHistoryMaxAggregateOutputType | null
  }

  type GetDocumentHistoryGroupByPayload<T extends DocumentHistoryGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<DocumentHistoryGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof DocumentHistoryGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], DocumentHistoryGroupByOutputType[P]>
            : GetScalarType<T[P], DocumentHistoryGroupByOutputType[P]>
        }
      >
    >


  export type DocumentHistorySelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    document_id?: boolean
    text?: boolean
    is_deleted?: boolean
    created_at?: boolean
    updated_at?: boolean
    deleted_at?: boolean
    document?: boolean | MeetWiseDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["documentHistory"]>

  export type DocumentHistorySelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    document_id?: boolean
    text?: boolean
    is_deleted?: boolean
    created_at?: boolean
    updated_at?: boolean
    deleted_at?: boolean
    document?: boolean | MeetWiseDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["documentHistory"]>

  export type DocumentHistorySelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    document_id?: boolean
    text?: boolean
    is_deleted?: boolean
    created_at?: boolean
    updated_at?: boolean
    deleted_at?: boolean
    document?: boolean | MeetWiseDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["documentHistory"]>

  export type DocumentHistorySelectScalar = {
    id?: boolean
    document_id?: boolean
    text?: boolean
    is_deleted?: boolean
    created_at?: boolean
    updated_at?: boolean
    deleted_at?: boolean
  }

  export type DocumentHistoryOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "document_id" | "text" | "is_deleted" | "created_at" | "updated_at" | "deleted_at", ExtArgs["result"]["documentHistory"]>
  export type DocumentHistoryInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    document?: boolean | MeetWiseDefaultArgs<ExtArgs>
  }
  export type DocumentHistoryIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    document?: boolean | MeetWiseDefaultArgs<ExtArgs>
  }
  export type DocumentHistoryIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    document?: boolean | MeetWiseDefaultArgs<ExtArgs>
  }

  export type $DocumentHistoryPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "DocumentHistory"
    objects: {
      document: Prisma.$MeetWisePayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      document_id: string
      text: string | null
      is_deleted: boolean
      created_at: Date
      updated_at: Date
      deleted_at: Date | null
    }, ExtArgs["result"]["documentHistory"]>
    composites: {}
  }

  type DocumentHistoryGetPayload<S extends boolean | null | undefined | DocumentHistoryDefaultArgs> = $Result.GetResult<Prisma.$DocumentHistoryPayload, S>

  type DocumentHistoryCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<DocumentHistoryFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: DocumentHistoryCountAggregateInputType | true
    }

  export interface DocumentHistoryDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['DocumentHistory'], meta: { name: 'DocumentHistory' } }
    /**
     * Find zero or one DocumentHistory that matches the filter.
     * @param {DocumentHistoryFindUniqueArgs} args - Arguments to find a DocumentHistory
     * @example
     * // Get one DocumentHistory
     * const documentHistory = await prisma.documentHistory.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends DocumentHistoryFindUniqueArgs>(args: SelectSubset<T, DocumentHistoryFindUniqueArgs<ExtArgs>>): Prisma__DocumentHistoryClient<$Result.GetResult<Prisma.$DocumentHistoryPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one DocumentHistory that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {DocumentHistoryFindUniqueOrThrowArgs} args - Arguments to find a DocumentHistory
     * @example
     * // Get one DocumentHistory
     * const documentHistory = await prisma.documentHistory.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends DocumentHistoryFindUniqueOrThrowArgs>(args: SelectSubset<T, DocumentHistoryFindUniqueOrThrowArgs<ExtArgs>>): Prisma__DocumentHistoryClient<$Result.GetResult<Prisma.$DocumentHistoryPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first DocumentHistory that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DocumentHistoryFindFirstArgs} args - Arguments to find a DocumentHistory
     * @example
     * // Get one DocumentHistory
     * const documentHistory = await prisma.documentHistory.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends DocumentHistoryFindFirstArgs>(args?: SelectSubset<T, DocumentHistoryFindFirstArgs<ExtArgs>>): Prisma__DocumentHistoryClient<$Result.GetResult<Prisma.$DocumentHistoryPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first DocumentHistory that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DocumentHistoryFindFirstOrThrowArgs} args - Arguments to find a DocumentHistory
     * @example
     * // Get one DocumentHistory
     * const documentHistory = await prisma.documentHistory.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends DocumentHistoryFindFirstOrThrowArgs>(args?: SelectSubset<T, DocumentHistoryFindFirstOrThrowArgs<ExtArgs>>): Prisma__DocumentHistoryClient<$Result.GetResult<Prisma.$DocumentHistoryPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more DocumentHistories that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DocumentHistoryFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all DocumentHistories
     * const documentHistories = await prisma.documentHistory.findMany()
     * 
     * // Get first 10 DocumentHistories
     * const documentHistories = await prisma.documentHistory.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const documentHistoryWithIdOnly = await prisma.documentHistory.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends DocumentHistoryFindManyArgs>(args?: SelectSubset<T, DocumentHistoryFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DocumentHistoryPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a DocumentHistory.
     * @param {DocumentHistoryCreateArgs} args - Arguments to create a DocumentHistory.
     * @example
     * // Create one DocumentHistory
     * const DocumentHistory = await prisma.documentHistory.create({
     *   data: {
     *     // ... data to create a DocumentHistory
     *   }
     * })
     * 
     */
    create<T extends DocumentHistoryCreateArgs>(args: SelectSubset<T, DocumentHistoryCreateArgs<ExtArgs>>): Prisma__DocumentHistoryClient<$Result.GetResult<Prisma.$DocumentHistoryPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many DocumentHistories.
     * @param {DocumentHistoryCreateManyArgs} args - Arguments to create many DocumentHistories.
     * @example
     * // Create many DocumentHistories
     * const documentHistory = await prisma.documentHistory.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends DocumentHistoryCreateManyArgs>(args?: SelectSubset<T, DocumentHistoryCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many DocumentHistories and returns the data saved in the database.
     * @param {DocumentHistoryCreateManyAndReturnArgs} args - Arguments to create many DocumentHistories.
     * @example
     * // Create many DocumentHistories
     * const documentHistory = await prisma.documentHistory.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many DocumentHistories and only return the `id`
     * const documentHistoryWithIdOnly = await prisma.documentHistory.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends DocumentHistoryCreateManyAndReturnArgs>(args?: SelectSubset<T, DocumentHistoryCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DocumentHistoryPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a DocumentHistory.
     * @param {DocumentHistoryDeleteArgs} args - Arguments to delete one DocumentHistory.
     * @example
     * // Delete one DocumentHistory
     * const DocumentHistory = await prisma.documentHistory.delete({
     *   where: {
     *     // ... filter to delete one DocumentHistory
     *   }
     * })
     * 
     */
    delete<T extends DocumentHistoryDeleteArgs>(args: SelectSubset<T, DocumentHistoryDeleteArgs<ExtArgs>>): Prisma__DocumentHistoryClient<$Result.GetResult<Prisma.$DocumentHistoryPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one DocumentHistory.
     * @param {DocumentHistoryUpdateArgs} args - Arguments to update one DocumentHistory.
     * @example
     * // Update one DocumentHistory
     * const documentHistory = await prisma.documentHistory.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends DocumentHistoryUpdateArgs>(args: SelectSubset<T, DocumentHistoryUpdateArgs<ExtArgs>>): Prisma__DocumentHistoryClient<$Result.GetResult<Prisma.$DocumentHistoryPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more DocumentHistories.
     * @param {DocumentHistoryDeleteManyArgs} args - Arguments to filter DocumentHistories to delete.
     * @example
     * // Delete a few DocumentHistories
     * const { count } = await prisma.documentHistory.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends DocumentHistoryDeleteManyArgs>(args?: SelectSubset<T, DocumentHistoryDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more DocumentHistories.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DocumentHistoryUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many DocumentHistories
     * const documentHistory = await prisma.documentHistory.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends DocumentHistoryUpdateManyArgs>(args: SelectSubset<T, DocumentHistoryUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more DocumentHistories and returns the data updated in the database.
     * @param {DocumentHistoryUpdateManyAndReturnArgs} args - Arguments to update many DocumentHistories.
     * @example
     * // Update many DocumentHistories
     * const documentHistory = await prisma.documentHistory.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more DocumentHistories and only return the `id`
     * const documentHistoryWithIdOnly = await prisma.documentHistory.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends DocumentHistoryUpdateManyAndReturnArgs>(args: SelectSubset<T, DocumentHistoryUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DocumentHistoryPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one DocumentHistory.
     * @param {DocumentHistoryUpsertArgs} args - Arguments to update or create a DocumentHistory.
     * @example
     * // Update or create a DocumentHistory
     * const documentHistory = await prisma.documentHistory.upsert({
     *   create: {
     *     // ... data to create a DocumentHistory
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the DocumentHistory we want to update
     *   }
     * })
     */
    upsert<T extends DocumentHistoryUpsertArgs>(args: SelectSubset<T, DocumentHistoryUpsertArgs<ExtArgs>>): Prisma__DocumentHistoryClient<$Result.GetResult<Prisma.$DocumentHistoryPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of DocumentHistories.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DocumentHistoryCountArgs} args - Arguments to filter DocumentHistories to count.
     * @example
     * // Count the number of DocumentHistories
     * const count = await prisma.documentHistory.count({
     *   where: {
     *     // ... the filter for the DocumentHistories we want to count
     *   }
     * })
    **/
    count<T extends DocumentHistoryCountArgs>(
      args?: Subset<T, DocumentHistoryCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], DocumentHistoryCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a DocumentHistory.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DocumentHistoryAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends DocumentHistoryAggregateArgs>(args: Subset<T, DocumentHistoryAggregateArgs>): Prisma.PrismaPromise<GetDocumentHistoryAggregateType<T>>

    /**
     * Group by DocumentHistory.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DocumentHistoryGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends DocumentHistoryGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: DocumentHistoryGroupByArgs['orderBy'] }
        : { orderBy?: DocumentHistoryGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, DocumentHistoryGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetDocumentHistoryGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the DocumentHistory model
   */
  readonly fields: DocumentHistoryFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for DocumentHistory.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__DocumentHistoryClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    document<T extends MeetWiseDefaultArgs<ExtArgs> = {}>(args?: Subset<T, MeetWiseDefaultArgs<ExtArgs>>): Prisma__MeetWiseClient<$Result.GetResult<Prisma.$MeetWisePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the DocumentHistory model
   */
  interface DocumentHistoryFieldRefs {
    readonly id: FieldRef<"DocumentHistory", 'String'>
    readonly document_id: FieldRef<"DocumentHistory", 'String'>
    readonly text: FieldRef<"DocumentHistory", 'String'>
    readonly is_deleted: FieldRef<"DocumentHistory", 'Boolean'>
    readonly created_at: FieldRef<"DocumentHistory", 'DateTime'>
    readonly updated_at: FieldRef<"DocumentHistory", 'DateTime'>
    readonly deleted_at: FieldRef<"DocumentHistory", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * DocumentHistory findUnique
   */
  export type DocumentHistoryFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DocumentHistory
     */
    select?: DocumentHistorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the DocumentHistory
     */
    omit?: DocumentHistoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DocumentHistoryInclude<ExtArgs> | null
    /**
     * Filter, which DocumentHistory to fetch.
     */
    where: DocumentHistoryWhereUniqueInput
  }

  /**
   * DocumentHistory findUniqueOrThrow
   */
  export type DocumentHistoryFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DocumentHistory
     */
    select?: DocumentHistorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the DocumentHistory
     */
    omit?: DocumentHistoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DocumentHistoryInclude<ExtArgs> | null
    /**
     * Filter, which DocumentHistory to fetch.
     */
    where: DocumentHistoryWhereUniqueInput
  }

  /**
   * DocumentHistory findFirst
   */
  export type DocumentHistoryFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DocumentHistory
     */
    select?: DocumentHistorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the DocumentHistory
     */
    omit?: DocumentHistoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DocumentHistoryInclude<ExtArgs> | null
    /**
     * Filter, which DocumentHistory to fetch.
     */
    where?: DocumentHistoryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DocumentHistories to fetch.
     */
    orderBy?: DocumentHistoryOrderByWithRelationInput | DocumentHistoryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for DocumentHistories.
     */
    cursor?: DocumentHistoryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DocumentHistories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DocumentHistories.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of DocumentHistories.
     */
    distinct?: DocumentHistoryScalarFieldEnum | DocumentHistoryScalarFieldEnum[]
  }

  /**
   * DocumentHistory findFirstOrThrow
   */
  export type DocumentHistoryFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DocumentHistory
     */
    select?: DocumentHistorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the DocumentHistory
     */
    omit?: DocumentHistoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DocumentHistoryInclude<ExtArgs> | null
    /**
     * Filter, which DocumentHistory to fetch.
     */
    where?: DocumentHistoryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DocumentHistories to fetch.
     */
    orderBy?: DocumentHistoryOrderByWithRelationInput | DocumentHistoryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for DocumentHistories.
     */
    cursor?: DocumentHistoryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DocumentHistories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DocumentHistories.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of DocumentHistories.
     */
    distinct?: DocumentHistoryScalarFieldEnum | DocumentHistoryScalarFieldEnum[]
  }

  /**
   * DocumentHistory findMany
   */
  export type DocumentHistoryFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DocumentHistory
     */
    select?: DocumentHistorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the DocumentHistory
     */
    omit?: DocumentHistoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DocumentHistoryInclude<ExtArgs> | null
    /**
     * Filter, which DocumentHistories to fetch.
     */
    where?: DocumentHistoryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DocumentHistories to fetch.
     */
    orderBy?: DocumentHistoryOrderByWithRelationInput | DocumentHistoryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing DocumentHistories.
     */
    cursor?: DocumentHistoryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DocumentHistories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DocumentHistories.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of DocumentHistories.
     */
    distinct?: DocumentHistoryScalarFieldEnum | DocumentHistoryScalarFieldEnum[]
  }

  /**
   * DocumentHistory create
   */
  export type DocumentHistoryCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DocumentHistory
     */
    select?: DocumentHistorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the DocumentHistory
     */
    omit?: DocumentHistoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DocumentHistoryInclude<ExtArgs> | null
    /**
     * The data needed to create a DocumentHistory.
     */
    data: XOR<DocumentHistoryCreateInput, DocumentHistoryUncheckedCreateInput>
  }

  /**
   * DocumentHistory createMany
   */
  export type DocumentHistoryCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many DocumentHistories.
     */
    data: DocumentHistoryCreateManyInput | DocumentHistoryCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * DocumentHistory createManyAndReturn
   */
  export type DocumentHistoryCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DocumentHistory
     */
    select?: DocumentHistorySelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the DocumentHistory
     */
    omit?: DocumentHistoryOmit<ExtArgs> | null
    /**
     * The data used to create many DocumentHistories.
     */
    data: DocumentHistoryCreateManyInput | DocumentHistoryCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DocumentHistoryIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * DocumentHistory update
   */
  export type DocumentHistoryUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DocumentHistory
     */
    select?: DocumentHistorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the DocumentHistory
     */
    omit?: DocumentHistoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DocumentHistoryInclude<ExtArgs> | null
    /**
     * The data needed to update a DocumentHistory.
     */
    data: XOR<DocumentHistoryUpdateInput, DocumentHistoryUncheckedUpdateInput>
    /**
     * Choose, which DocumentHistory to update.
     */
    where: DocumentHistoryWhereUniqueInput
  }

  /**
   * DocumentHistory updateMany
   */
  export type DocumentHistoryUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update DocumentHistories.
     */
    data: XOR<DocumentHistoryUpdateManyMutationInput, DocumentHistoryUncheckedUpdateManyInput>
    /**
     * Filter which DocumentHistories to update
     */
    where?: DocumentHistoryWhereInput
    /**
     * Limit how many DocumentHistories to update.
     */
    limit?: number
  }

  /**
   * DocumentHistory updateManyAndReturn
   */
  export type DocumentHistoryUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DocumentHistory
     */
    select?: DocumentHistorySelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the DocumentHistory
     */
    omit?: DocumentHistoryOmit<ExtArgs> | null
    /**
     * The data used to update DocumentHistories.
     */
    data: XOR<DocumentHistoryUpdateManyMutationInput, DocumentHistoryUncheckedUpdateManyInput>
    /**
     * Filter which DocumentHistories to update
     */
    where?: DocumentHistoryWhereInput
    /**
     * Limit how many DocumentHistories to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DocumentHistoryIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * DocumentHistory upsert
   */
  export type DocumentHistoryUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DocumentHistory
     */
    select?: DocumentHistorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the DocumentHistory
     */
    omit?: DocumentHistoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DocumentHistoryInclude<ExtArgs> | null
    /**
     * The filter to search for the DocumentHistory to update in case it exists.
     */
    where: DocumentHistoryWhereUniqueInput
    /**
     * In case the DocumentHistory found by the `where` argument doesn't exist, create a new DocumentHistory with this data.
     */
    create: XOR<DocumentHistoryCreateInput, DocumentHistoryUncheckedCreateInput>
    /**
     * In case the DocumentHistory was found with the provided `where` argument, update it with this data.
     */
    update: XOR<DocumentHistoryUpdateInput, DocumentHistoryUncheckedUpdateInput>
  }

  /**
   * DocumentHistory delete
   */
  export type DocumentHistoryDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DocumentHistory
     */
    select?: DocumentHistorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the DocumentHistory
     */
    omit?: DocumentHistoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DocumentHistoryInclude<ExtArgs> | null
    /**
     * Filter which DocumentHistory to delete.
     */
    where: DocumentHistoryWhereUniqueInput
  }

  /**
   * DocumentHistory deleteMany
   */
  export type DocumentHistoryDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which DocumentHistories to delete
     */
    where?: DocumentHistoryWhereInput
    /**
     * Limit how many DocumentHistories to delete.
     */
    limit?: number
  }

  /**
   * DocumentHistory without action
   */
  export type DocumentHistoryDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DocumentHistory
     */
    select?: DocumentHistorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the DocumentHistory
     */
    omit?: DocumentHistoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DocumentHistoryInclude<ExtArgs> | null
  }


  /**
   * Model Notification
   */

  export type AggregateNotification = {
    _count: NotificationCountAggregateOutputType | null
    _min: NotificationMinAggregateOutputType | null
    _max: NotificationMaxAggregateOutputType | null
  }

  export type NotificationMinAggregateOutputType = {
    id: string | null
    title: string | null
    message: string | null
    type: $Enums.NotificationTypeName | null
    user_id: string | null
    is_read: boolean | null
    is_deleted: boolean | null
    created_at: Date | null
    updated_at: Date | null
    deleted_at: Date | null
  }

  export type NotificationMaxAggregateOutputType = {
    id: string | null
    title: string | null
    message: string | null
    type: $Enums.NotificationTypeName | null
    user_id: string | null
    is_read: boolean | null
    is_deleted: boolean | null
    created_at: Date | null
    updated_at: Date | null
    deleted_at: Date | null
  }

  export type NotificationCountAggregateOutputType = {
    id: number
    title: number
    message: number
    type: number
    user_id: number
    is_read: number
    is_deleted: number
    created_at: number
    updated_at: number
    deleted_at: number
    _all: number
  }


  export type NotificationMinAggregateInputType = {
    id?: true
    title?: true
    message?: true
    type?: true
    user_id?: true
    is_read?: true
    is_deleted?: true
    created_at?: true
    updated_at?: true
    deleted_at?: true
  }

  export type NotificationMaxAggregateInputType = {
    id?: true
    title?: true
    message?: true
    type?: true
    user_id?: true
    is_read?: true
    is_deleted?: true
    created_at?: true
    updated_at?: true
    deleted_at?: true
  }

  export type NotificationCountAggregateInputType = {
    id?: true
    title?: true
    message?: true
    type?: true
    user_id?: true
    is_read?: true
    is_deleted?: true
    created_at?: true
    updated_at?: true
    deleted_at?: true
    _all?: true
  }

  export type NotificationAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Notification to aggregate.
     */
    where?: NotificationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Notifications to fetch.
     */
    orderBy?: NotificationOrderByWithRelationInput | NotificationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: NotificationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Notifications from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Notifications.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Notifications
    **/
    _count?: true | NotificationCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: NotificationMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: NotificationMaxAggregateInputType
  }

  export type GetNotificationAggregateType<T extends NotificationAggregateArgs> = {
        [P in keyof T & keyof AggregateNotification]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateNotification[P]>
      : GetScalarType<T[P], AggregateNotification[P]>
  }




  export type NotificationGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: NotificationWhereInput
    orderBy?: NotificationOrderByWithAggregationInput | NotificationOrderByWithAggregationInput[]
    by: NotificationScalarFieldEnum[] | NotificationScalarFieldEnum
    having?: NotificationScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: NotificationCountAggregateInputType | true
    _min?: NotificationMinAggregateInputType
    _max?: NotificationMaxAggregateInputType
  }

  export type NotificationGroupByOutputType = {
    id: string
    title: string
    message: string
    type: $Enums.NotificationTypeName
    user_id: string
    is_read: boolean
    is_deleted: boolean
    created_at: Date
    updated_at: Date
    deleted_at: Date | null
    _count: NotificationCountAggregateOutputType | null
    _min: NotificationMinAggregateOutputType | null
    _max: NotificationMaxAggregateOutputType | null
  }

  type GetNotificationGroupByPayload<T extends NotificationGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<NotificationGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof NotificationGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], NotificationGroupByOutputType[P]>
            : GetScalarType<T[P], NotificationGroupByOutputType[P]>
        }
      >
    >


  export type NotificationSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    title?: boolean
    message?: boolean
    type?: boolean
    user_id?: boolean
    is_read?: boolean
    is_deleted?: boolean
    created_at?: boolean
    updated_at?: boolean
    deleted_at?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["notification"]>

  export type NotificationSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    title?: boolean
    message?: boolean
    type?: boolean
    user_id?: boolean
    is_read?: boolean
    is_deleted?: boolean
    created_at?: boolean
    updated_at?: boolean
    deleted_at?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["notification"]>

  export type NotificationSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    title?: boolean
    message?: boolean
    type?: boolean
    user_id?: boolean
    is_read?: boolean
    is_deleted?: boolean
    created_at?: boolean
    updated_at?: boolean
    deleted_at?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["notification"]>

  export type NotificationSelectScalar = {
    id?: boolean
    title?: boolean
    message?: boolean
    type?: boolean
    user_id?: boolean
    is_read?: boolean
    is_deleted?: boolean
    created_at?: boolean
    updated_at?: boolean
    deleted_at?: boolean
  }

  export type NotificationOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "title" | "message" | "type" | "user_id" | "is_read" | "is_deleted" | "created_at" | "updated_at" | "deleted_at", ExtArgs["result"]["notification"]>
  export type NotificationInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type NotificationIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type NotificationIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }

  export type $NotificationPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Notification"
    objects: {
      user: Prisma.$UserPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      title: string
      message: string
      type: $Enums.NotificationTypeName
      user_id: string
      is_read: boolean
      is_deleted: boolean
      created_at: Date
      updated_at: Date
      deleted_at: Date | null
    }, ExtArgs["result"]["notification"]>
    composites: {}
  }

  type NotificationGetPayload<S extends boolean | null | undefined | NotificationDefaultArgs> = $Result.GetResult<Prisma.$NotificationPayload, S>

  type NotificationCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<NotificationFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: NotificationCountAggregateInputType | true
    }

  export interface NotificationDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Notification'], meta: { name: 'Notification' } }
    /**
     * Find zero or one Notification that matches the filter.
     * @param {NotificationFindUniqueArgs} args - Arguments to find a Notification
     * @example
     * // Get one Notification
     * const notification = await prisma.notification.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends NotificationFindUniqueArgs>(args: SelectSubset<T, NotificationFindUniqueArgs<ExtArgs>>): Prisma__NotificationClient<$Result.GetResult<Prisma.$NotificationPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Notification that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {NotificationFindUniqueOrThrowArgs} args - Arguments to find a Notification
     * @example
     * // Get one Notification
     * const notification = await prisma.notification.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends NotificationFindUniqueOrThrowArgs>(args: SelectSubset<T, NotificationFindUniqueOrThrowArgs<ExtArgs>>): Prisma__NotificationClient<$Result.GetResult<Prisma.$NotificationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Notification that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NotificationFindFirstArgs} args - Arguments to find a Notification
     * @example
     * // Get one Notification
     * const notification = await prisma.notification.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends NotificationFindFirstArgs>(args?: SelectSubset<T, NotificationFindFirstArgs<ExtArgs>>): Prisma__NotificationClient<$Result.GetResult<Prisma.$NotificationPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Notification that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NotificationFindFirstOrThrowArgs} args - Arguments to find a Notification
     * @example
     * // Get one Notification
     * const notification = await prisma.notification.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends NotificationFindFirstOrThrowArgs>(args?: SelectSubset<T, NotificationFindFirstOrThrowArgs<ExtArgs>>): Prisma__NotificationClient<$Result.GetResult<Prisma.$NotificationPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Notifications that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NotificationFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Notifications
     * const notifications = await prisma.notification.findMany()
     * 
     * // Get first 10 Notifications
     * const notifications = await prisma.notification.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const notificationWithIdOnly = await prisma.notification.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends NotificationFindManyArgs>(args?: SelectSubset<T, NotificationFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$NotificationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Notification.
     * @param {NotificationCreateArgs} args - Arguments to create a Notification.
     * @example
     * // Create one Notification
     * const Notification = await prisma.notification.create({
     *   data: {
     *     // ... data to create a Notification
     *   }
     * })
     * 
     */
    create<T extends NotificationCreateArgs>(args: SelectSubset<T, NotificationCreateArgs<ExtArgs>>): Prisma__NotificationClient<$Result.GetResult<Prisma.$NotificationPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Notifications.
     * @param {NotificationCreateManyArgs} args - Arguments to create many Notifications.
     * @example
     * // Create many Notifications
     * const notification = await prisma.notification.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends NotificationCreateManyArgs>(args?: SelectSubset<T, NotificationCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Notifications and returns the data saved in the database.
     * @param {NotificationCreateManyAndReturnArgs} args - Arguments to create many Notifications.
     * @example
     * // Create many Notifications
     * const notification = await prisma.notification.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Notifications and only return the `id`
     * const notificationWithIdOnly = await prisma.notification.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends NotificationCreateManyAndReturnArgs>(args?: SelectSubset<T, NotificationCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$NotificationPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Notification.
     * @param {NotificationDeleteArgs} args - Arguments to delete one Notification.
     * @example
     * // Delete one Notification
     * const Notification = await prisma.notification.delete({
     *   where: {
     *     // ... filter to delete one Notification
     *   }
     * })
     * 
     */
    delete<T extends NotificationDeleteArgs>(args: SelectSubset<T, NotificationDeleteArgs<ExtArgs>>): Prisma__NotificationClient<$Result.GetResult<Prisma.$NotificationPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Notification.
     * @param {NotificationUpdateArgs} args - Arguments to update one Notification.
     * @example
     * // Update one Notification
     * const notification = await prisma.notification.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends NotificationUpdateArgs>(args: SelectSubset<T, NotificationUpdateArgs<ExtArgs>>): Prisma__NotificationClient<$Result.GetResult<Prisma.$NotificationPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Notifications.
     * @param {NotificationDeleteManyArgs} args - Arguments to filter Notifications to delete.
     * @example
     * // Delete a few Notifications
     * const { count } = await prisma.notification.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends NotificationDeleteManyArgs>(args?: SelectSubset<T, NotificationDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Notifications.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NotificationUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Notifications
     * const notification = await prisma.notification.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends NotificationUpdateManyArgs>(args: SelectSubset<T, NotificationUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Notifications and returns the data updated in the database.
     * @param {NotificationUpdateManyAndReturnArgs} args - Arguments to update many Notifications.
     * @example
     * // Update many Notifications
     * const notification = await prisma.notification.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Notifications and only return the `id`
     * const notificationWithIdOnly = await prisma.notification.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends NotificationUpdateManyAndReturnArgs>(args: SelectSubset<T, NotificationUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$NotificationPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Notification.
     * @param {NotificationUpsertArgs} args - Arguments to update or create a Notification.
     * @example
     * // Update or create a Notification
     * const notification = await prisma.notification.upsert({
     *   create: {
     *     // ... data to create a Notification
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Notification we want to update
     *   }
     * })
     */
    upsert<T extends NotificationUpsertArgs>(args: SelectSubset<T, NotificationUpsertArgs<ExtArgs>>): Prisma__NotificationClient<$Result.GetResult<Prisma.$NotificationPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Notifications.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NotificationCountArgs} args - Arguments to filter Notifications to count.
     * @example
     * // Count the number of Notifications
     * const count = await prisma.notification.count({
     *   where: {
     *     // ... the filter for the Notifications we want to count
     *   }
     * })
    **/
    count<T extends NotificationCountArgs>(
      args?: Subset<T, NotificationCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], NotificationCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Notification.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NotificationAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends NotificationAggregateArgs>(args: Subset<T, NotificationAggregateArgs>): Prisma.PrismaPromise<GetNotificationAggregateType<T>>

    /**
     * Group by Notification.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NotificationGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends NotificationGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: NotificationGroupByArgs['orderBy'] }
        : { orderBy?: NotificationGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, NotificationGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetNotificationGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Notification model
   */
  readonly fields: NotificationFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Notification.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__NotificationClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    user<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Notification model
   */
  interface NotificationFieldRefs {
    readonly id: FieldRef<"Notification", 'String'>
    readonly title: FieldRef<"Notification", 'String'>
    readonly message: FieldRef<"Notification", 'String'>
    readonly type: FieldRef<"Notification", 'NotificationTypeName'>
    readonly user_id: FieldRef<"Notification", 'String'>
    readonly is_read: FieldRef<"Notification", 'Boolean'>
    readonly is_deleted: FieldRef<"Notification", 'Boolean'>
    readonly created_at: FieldRef<"Notification", 'DateTime'>
    readonly updated_at: FieldRef<"Notification", 'DateTime'>
    readonly deleted_at: FieldRef<"Notification", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Notification findUnique
   */
  export type NotificationFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Notification
     */
    select?: NotificationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Notification
     */
    omit?: NotificationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NotificationInclude<ExtArgs> | null
    /**
     * Filter, which Notification to fetch.
     */
    where: NotificationWhereUniqueInput
  }

  /**
   * Notification findUniqueOrThrow
   */
  export type NotificationFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Notification
     */
    select?: NotificationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Notification
     */
    omit?: NotificationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NotificationInclude<ExtArgs> | null
    /**
     * Filter, which Notification to fetch.
     */
    where: NotificationWhereUniqueInput
  }

  /**
   * Notification findFirst
   */
  export type NotificationFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Notification
     */
    select?: NotificationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Notification
     */
    omit?: NotificationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NotificationInclude<ExtArgs> | null
    /**
     * Filter, which Notification to fetch.
     */
    where?: NotificationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Notifications to fetch.
     */
    orderBy?: NotificationOrderByWithRelationInput | NotificationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Notifications.
     */
    cursor?: NotificationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Notifications from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Notifications.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Notifications.
     */
    distinct?: NotificationScalarFieldEnum | NotificationScalarFieldEnum[]
  }

  /**
   * Notification findFirstOrThrow
   */
  export type NotificationFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Notification
     */
    select?: NotificationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Notification
     */
    omit?: NotificationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NotificationInclude<ExtArgs> | null
    /**
     * Filter, which Notification to fetch.
     */
    where?: NotificationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Notifications to fetch.
     */
    orderBy?: NotificationOrderByWithRelationInput | NotificationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Notifications.
     */
    cursor?: NotificationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Notifications from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Notifications.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Notifications.
     */
    distinct?: NotificationScalarFieldEnum | NotificationScalarFieldEnum[]
  }

  /**
   * Notification findMany
   */
  export type NotificationFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Notification
     */
    select?: NotificationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Notification
     */
    omit?: NotificationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NotificationInclude<ExtArgs> | null
    /**
     * Filter, which Notifications to fetch.
     */
    where?: NotificationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Notifications to fetch.
     */
    orderBy?: NotificationOrderByWithRelationInput | NotificationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Notifications.
     */
    cursor?: NotificationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Notifications from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Notifications.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Notifications.
     */
    distinct?: NotificationScalarFieldEnum | NotificationScalarFieldEnum[]
  }

  /**
   * Notification create
   */
  export type NotificationCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Notification
     */
    select?: NotificationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Notification
     */
    omit?: NotificationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NotificationInclude<ExtArgs> | null
    /**
     * The data needed to create a Notification.
     */
    data: XOR<NotificationCreateInput, NotificationUncheckedCreateInput>
  }

  /**
   * Notification createMany
   */
  export type NotificationCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Notifications.
     */
    data: NotificationCreateManyInput | NotificationCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Notification createManyAndReturn
   */
  export type NotificationCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Notification
     */
    select?: NotificationSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Notification
     */
    omit?: NotificationOmit<ExtArgs> | null
    /**
     * The data used to create many Notifications.
     */
    data: NotificationCreateManyInput | NotificationCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NotificationIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Notification update
   */
  export type NotificationUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Notification
     */
    select?: NotificationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Notification
     */
    omit?: NotificationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NotificationInclude<ExtArgs> | null
    /**
     * The data needed to update a Notification.
     */
    data: XOR<NotificationUpdateInput, NotificationUncheckedUpdateInput>
    /**
     * Choose, which Notification to update.
     */
    where: NotificationWhereUniqueInput
  }

  /**
   * Notification updateMany
   */
  export type NotificationUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Notifications.
     */
    data: XOR<NotificationUpdateManyMutationInput, NotificationUncheckedUpdateManyInput>
    /**
     * Filter which Notifications to update
     */
    where?: NotificationWhereInput
    /**
     * Limit how many Notifications to update.
     */
    limit?: number
  }

  /**
   * Notification updateManyAndReturn
   */
  export type NotificationUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Notification
     */
    select?: NotificationSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Notification
     */
    omit?: NotificationOmit<ExtArgs> | null
    /**
     * The data used to update Notifications.
     */
    data: XOR<NotificationUpdateManyMutationInput, NotificationUncheckedUpdateManyInput>
    /**
     * Filter which Notifications to update
     */
    where?: NotificationWhereInput
    /**
     * Limit how many Notifications to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NotificationIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Notification upsert
   */
  export type NotificationUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Notification
     */
    select?: NotificationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Notification
     */
    omit?: NotificationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NotificationInclude<ExtArgs> | null
    /**
     * The filter to search for the Notification to update in case it exists.
     */
    where: NotificationWhereUniqueInput
    /**
     * In case the Notification found by the `where` argument doesn't exist, create a new Notification with this data.
     */
    create: XOR<NotificationCreateInput, NotificationUncheckedCreateInput>
    /**
     * In case the Notification was found with the provided `where` argument, update it with this data.
     */
    update: XOR<NotificationUpdateInput, NotificationUncheckedUpdateInput>
  }

  /**
   * Notification delete
   */
  export type NotificationDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Notification
     */
    select?: NotificationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Notification
     */
    omit?: NotificationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NotificationInclude<ExtArgs> | null
    /**
     * Filter which Notification to delete.
     */
    where: NotificationWhereUniqueInput
  }

  /**
   * Notification deleteMany
   */
  export type NotificationDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Notifications to delete
     */
    where?: NotificationWhereInput
    /**
     * Limit how many Notifications to delete.
     */
    limit?: number
  }

  /**
   * Notification without action
   */
  export type NotificationDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Notification
     */
    select?: NotificationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Notification
     */
    omit?: NotificationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NotificationInclude<ExtArgs> | null
  }


  /**
   * Model Reminder
   */

  export type AggregateReminder = {
    _count: ReminderCountAggregateOutputType | null
    _min: ReminderMinAggregateOutputType | null
    _max: ReminderMaxAggregateOutputType | null
  }

  export type ReminderMinAggregateOutputType = {
    id: string | null
    title: string | null
    timeline_activity: Date | null
    type: $Enums.ReminderTypeName | null
    user_id: string | null
    is_deleted: boolean | null
    created_at: Date | null
    updated_at: Date | null
    deleted_at: Date | null
  }

  export type ReminderMaxAggregateOutputType = {
    id: string | null
    title: string | null
    timeline_activity: Date | null
    type: $Enums.ReminderTypeName | null
    user_id: string | null
    is_deleted: boolean | null
    created_at: Date | null
    updated_at: Date | null
    deleted_at: Date | null
  }

  export type ReminderCountAggregateOutputType = {
    id: number
    title: number
    timeline_activity: number
    type: number
    user_id: number
    is_deleted: number
    created_at: number
    updated_at: number
    deleted_at: number
    _all: number
  }


  export type ReminderMinAggregateInputType = {
    id?: true
    title?: true
    timeline_activity?: true
    type?: true
    user_id?: true
    is_deleted?: true
    created_at?: true
    updated_at?: true
    deleted_at?: true
  }

  export type ReminderMaxAggregateInputType = {
    id?: true
    title?: true
    timeline_activity?: true
    type?: true
    user_id?: true
    is_deleted?: true
    created_at?: true
    updated_at?: true
    deleted_at?: true
  }

  export type ReminderCountAggregateInputType = {
    id?: true
    title?: true
    timeline_activity?: true
    type?: true
    user_id?: true
    is_deleted?: true
    created_at?: true
    updated_at?: true
    deleted_at?: true
    _all?: true
  }

  export type ReminderAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Reminder to aggregate.
     */
    where?: ReminderWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Reminders to fetch.
     */
    orderBy?: ReminderOrderByWithRelationInput | ReminderOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ReminderWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Reminders from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Reminders.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Reminders
    **/
    _count?: true | ReminderCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ReminderMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ReminderMaxAggregateInputType
  }

  export type GetReminderAggregateType<T extends ReminderAggregateArgs> = {
        [P in keyof T & keyof AggregateReminder]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateReminder[P]>
      : GetScalarType<T[P], AggregateReminder[P]>
  }




  export type ReminderGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ReminderWhereInput
    orderBy?: ReminderOrderByWithAggregationInput | ReminderOrderByWithAggregationInput[]
    by: ReminderScalarFieldEnum[] | ReminderScalarFieldEnum
    having?: ReminderScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ReminderCountAggregateInputType | true
    _min?: ReminderMinAggregateInputType
    _max?: ReminderMaxAggregateInputType
  }

  export type ReminderGroupByOutputType = {
    id: string
    title: string
    timeline_activity: Date
    type: $Enums.ReminderTypeName
    user_id: string
    is_deleted: boolean
    created_at: Date
    updated_at: Date
    deleted_at: Date | null
    _count: ReminderCountAggregateOutputType | null
    _min: ReminderMinAggregateOutputType | null
    _max: ReminderMaxAggregateOutputType | null
  }

  type GetReminderGroupByPayload<T extends ReminderGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ReminderGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ReminderGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ReminderGroupByOutputType[P]>
            : GetScalarType<T[P], ReminderGroupByOutputType[P]>
        }
      >
    >


  export type ReminderSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    title?: boolean
    timeline_activity?: boolean
    type?: boolean
    user_id?: boolean
    is_deleted?: boolean
    created_at?: boolean
    updated_at?: boolean
    deleted_at?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["reminder"]>

  export type ReminderSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    title?: boolean
    timeline_activity?: boolean
    type?: boolean
    user_id?: boolean
    is_deleted?: boolean
    created_at?: boolean
    updated_at?: boolean
    deleted_at?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["reminder"]>

  export type ReminderSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    title?: boolean
    timeline_activity?: boolean
    type?: boolean
    user_id?: boolean
    is_deleted?: boolean
    created_at?: boolean
    updated_at?: boolean
    deleted_at?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["reminder"]>

  export type ReminderSelectScalar = {
    id?: boolean
    title?: boolean
    timeline_activity?: boolean
    type?: boolean
    user_id?: boolean
    is_deleted?: boolean
    created_at?: boolean
    updated_at?: boolean
    deleted_at?: boolean
  }

  export type ReminderOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "title" | "timeline_activity" | "type" | "user_id" | "is_deleted" | "created_at" | "updated_at" | "deleted_at", ExtArgs["result"]["reminder"]>
  export type ReminderInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type ReminderIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type ReminderIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }

  export type $ReminderPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Reminder"
    objects: {
      user: Prisma.$UserPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      title: string
      timeline_activity: Date
      type: $Enums.ReminderTypeName
      user_id: string
      is_deleted: boolean
      created_at: Date
      updated_at: Date
      deleted_at: Date | null
    }, ExtArgs["result"]["reminder"]>
    composites: {}
  }

  type ReminderGetPayload<S extends boolean | null | undefined | ReminderDefaultArgs> = $Result.GetResult<Prisma.$ReminderPayload, S>

  type ReminderCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ReminderFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ReminderCountAggregateInputType | true
    }

  export interface ReminderDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Reminder'], meta: { name: 'Reminder' } }
    /**
     * Find zero or one Reminder that matches the filter.
     * @param {ReminderFindUniqueArgs} args - Arguments to find a Reminder
     * @example
     * // Get one Reminder
     * const reminder = await prisma.reminder.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ReminderFindUniqueArgs>(args: SelectSubset<T, ReminderFindUniqueArgs<ExtArgs>>): Prisma__ReminderClient<$Result.GetResult<Prisma.$ReminderPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Reminder that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ReminderFindUniqueOrThrowArgs} args - Arguments to find a Reminder
     * @example
     * // Get one Reminder
     * const reminder = await prisma.reminder.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ReminderFindUniqueOrThrowArgs>(args: SelectSubset<T, ReminderFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ReminderClient<$Result.GetResult<Prisma.$ReminderPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Reminder that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ReminderFindFirstArgs} args - Arguments to find a Reminder
     * @example
     * // Get one Reminder
     * const reminder = await prisma.reminder.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ReminderFindFirstArgs>(args?: SelectSubset<T, ReminderFindFirstArgs<ExtArgs>>): Prisma__ReminderClient<$Result.GetResult<Prisma.$ReminderPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Reminder that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ReminderFindFirstOrThrowArgs} args - Arguments to find a Reminder
     * @example
     * // Get one Reminder
     * const reminder = await prisma.reminder.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ReminderFindFirstOrThrowArgs>(args?: SelectSubset<T, ReminderFindFirstOrThrowArgs<ExtArgs>>): Prisma__ReminderClient<$Result.GetResult<Prisma.$ReminderPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Reminders that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ReminderFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Reminders
     * const reminders = await prisma.reminder.findMany()
     * 
     * // Get first 10 Reminders
     * const reminders = await prisma.reminder.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const reminderWithIdOnly = await prisma.reminder.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ReminderFindManyArgs>(args?: SelectSubset<T, ReminderFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ReminderPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Reminder.
     * @param {ReminderCreateArgs} args - Arguments to create a Reminder.
     * @example
     * // Create one Reminder
     * const Reminder = await prisma.reminder.create({
     *   data: {
     *     // ... data to create a Reminder
     *   }
     * })
     * 
     */
    create<T extends ReminderCreateArgs>(args: SelectSubset<T, ReminderCreateArgs<ExtArgs>>): Prisma__ReminderClient<$Result.GetResult<Prisma.$ReminderPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Reminders.
     * @param {ReminderCreateManyArgs} args - Arguments to create many Reminders.
     * @example
     * // Create many Reminders
     * const reminder = await prisma.reminder.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ReminderCreateManyArgs>(args?: SelectSubset<T, ReminderCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Reminders and returns the data saved in the database.
     * @param {ReminderCreateManyAndReturnArgs} args - Arguments to create many Reminders.
     * @example
     * // Create many Reminders
     * const reminder = await prisma.reminder.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Reminders and only return the `id`
     * const reminderWithIdOnly = await prisma.reminder.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ReminderCreateManyAndReturnArgs>(args?: SelectSubset<T, ReminderCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ReminderPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Reminder.
     * @param {ReminderDeleteArgs} args - Arguments to delete one Reminder.
     * @example
     * // Delete one Reminder
     * const Reminder = await prisma.reminder.delete({
     *   where: {
     *     // ... filter to delete one Reminder
     *   }
     * })
     * 
     */
    delete<T extends ReminderDeleteArgs>(args: SelectSubset<T, ReminderDeleteArgs<ExtArgs>>): Prisma__ReminderClient<$Result.GetResult<Prisma.$ReminderPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Reminder.
     * @param {ReminderUpdateArgs} args - Arguments to update one Reminder.
     * @example
     * // Update one Reminder
     * const reminder = await prisma.reminder.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ReminderUpdateArgs>(args: SelectSubset<T, ReminderUpdateArgs<ExtArgs>>): Prisma__ReminderClient<$Result.GetResult<Prisma.$ReminderPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Reminders.
     * @param {ReminderDeleteManyArgs} args - Arguments to filter Reminders to delete.
     * @example
     * // Delete a few Reminders
     * const { count } = await prisma.reminder.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ReminderDeleteManyArgs>(args?: SelectSubset<T, ReminderDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Reminders.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ReminderUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Reminders
     * const reminder = await prisma.reminder.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ReminderUpdateManyArgs>(args: SelectSubset<T, ReminderUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Reminders and returns the data updated in the database.
     * @param {ReminderUpdateManyAndReturnArgs} args - Arguments to update many Reminders.
     * @example
     * // Update many Reminders
     * const reminder = await prisma.reminder.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Reminders and only return the `id`
     * const reminderWithIdOnly = await prisma.reminder.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends ReminderUpdateManyAndReturnArgs>(args: SelectSubset<T, ReminderUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ReminderPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Reminder.
     * @param {ReminderUpsertArgs} args - Arguments to update or create a Reminder.
     * @example
     * // Update or create a Reminder
     * const reminder = await prisma.reminder.upsert({
     *   create: {
     *     // ... data to create a Reminder
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Reminder we want to update
     *   }
     * })
     */
    upsert<T extends ReminderUpsertArgs>(args: SelectSubset<T, ReminderUpsertArgs<ExtArgs>>): Prisma__ReminderClient<$Result.GetResult<Prisma.$ReminderPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Reminders.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ReminderCountArgs} args - Arguments to filter Reminders to count.
     * @example
     * // Count the number of Reminders
     * const count = await prisma.reminder.count({
     *   where: {
     *     // ... the filter for the Reminders we want to count
     *   }
     * })
    **/
    count<T extends ReminderCountArgs>(
      args?: Subset<T, ReminderCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ReminderCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Reminder.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ReminderAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ReminderAggregateArgs>(args: Subset<T, ReminderAggregateArgs>): Prisma.PrismaPromise<GetReminderAggregateType<T>>

    /**
     * Group by Reminder.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ReminderGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ReminderGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ReminderGroupByArgs['orderBy'] }
        : { orderBy?: ReminderGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ReminderGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetReminderGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Reminder model
   */
  readonly fields: ReminderFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Reminder.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ReminderClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    user<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Reminder model
   */
  interface ReminderFieldRefs {
    readonly id: FieldRef<"Reminder", 'String'>
    readonly title: FieldRef<"Reminder", 'String'>
    readonly timeline_activity: FieldRef<"Reminder", 'DateTime'>
    readonly type: FieldRef<"Reminder", 'ReminderTypeName'>
    readonly user_id: FieldRef<"Reminder", 'String'>
    readonly is_deleted: FieldRef<"Reminder", 'Boolean'>
    readonly created_at: FieldRef<"Reminder", 'DateTime'>
    readonly updated_at: FieldRef<"Reminder", 'DateTime'>
    readonly deleted_at: FieldRef<"Reminder", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Reminder findUnique
   */
  export type ReminderFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Reminder
     */
    select?: ReminderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Reminder
     */
    omit?: ReminderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ReminderInclude<ExtArgs> | null
    /**
     * Filter, which Reminder to fetch.
     */
    where: ReminderWhereUniqueInput
  }

  /**
   * Reminder findUniqueOrThrow
   */
  export type ReminderFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Reminder
     */
    select?: ReminderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Reminder
     */
    omit?: ReminderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ReminderInclude<ExtArgs> | null
    /**
     * Filter, which Reminder to fetch.
     */
    where: ReminderWhereUniqueInput
  }

  /**
   * Reminder findFirst
   */
  export type ReminderFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Reminder
     */
    select?: ReminderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Reminder
     */
    omit?: ReminderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ReminderInclude<ExtArgs> | null
    /**
     * Filter, which Reminder to fetch.
     */
    where?: ReminderWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Reminders to fetch.
     */
    orderBy?: ReminderOrderByWithRelationInput | ReminderOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Reminders.
     */
    cursor?: ReminderWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Reminders from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Reminders.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Reminders.
     */
    distinct?: ReminderScalarFieldEnum | ReminderScalarFieldEnum[]
  }

  /**
   * Reminder findFirstOrThrow
   */
  export type ReminderFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Reminder
     */
    select?: ReminderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Reminder
     */
    omit?: ReminderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ReminderInclude<ExtArgs> | null
    /**
     * Filter, which Reminder to fetch.
     */
    where?: ReminderWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Reminders to fetch.
     */
    orderBy?: ReminderOrderByWithRelationInput | ReminderOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Reminders.
     */
    cursor?: ReminderWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Reminders from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Reminders.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Reminders.
     */
    distinct?: ReminderScalarFieldEnum | ReminderScalarFieldEnum[]
  }

  /**
   * Reminder findMany
   */
  export type ReminderFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Reminder
     */
    select?: ReminderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Reminder
     */
    omit?: ReminderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ReminderInclude<ExtArgs> | null
    /**
     * Filter, which Reminders to fetch.
     */
    where?: ReminderWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Reminders to fetch.
     */
    orderBy?: ReminderOrderByWithRelationInput | ReminderOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Reminders.
     */
    cursor?: ReminderWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Reminders from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Reminders.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Reminders.
     */
    distinct?: ReminderScalarFieldEnum | ReminderScalarFieldEnum[]
  }

  /**
   * Reminder create
   */
  export type ReminderCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Reminder
     */
    select?: ReminderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Reminder
     */
    omit?: ReminderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ReminderInclude<ExtArgs> | null
    /**
     * The data needed to create a Reminder.
     */
    data: XOR<ReminderCreateInput, ReminderUncheckedCreateInput>
  }

  /**
   * Reminder createMany
   */
  export type ReminderCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Reminders.
     */
    data: ReminderCreateManyInput | ReminderCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Reminder createManyAndReturn
   */
  export type ReminderCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Reminder
     */
    select?: ReminderSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Reminder
     */
    omit?: ReminderOmit<ExtArgs> | null
    /**
     * The data used to create many Reminders.
     */
    data: ReminderCreateManyInput | ReminderCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ReminderIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Reminder update
   */
  export type ReminderUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Reminder
     */
    select?: ReminderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Reminder
     */
    omit?: ReminderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ReminderInclude<ExtArgs> | null
    /**
     * The data needed to update a Reminder.
     */
    data: XOR<ReminderUpdateInput, ReminderUncheckedUpdateInput>
    /**
     * Choose, which Reminder to update.
     */
    where: ReminderWhereUniqueInput
  }

  /**
   * Reminder updateMany
   */
  export type ReminderUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Reminders.
     */
    data: XOR<ReminderUpdateManyMutationInput, ReminderUncheckedUpdateManyInput>
    /**
     * Filter which Reminders to update
     */
    where?: ReminderWhereInput
    /**
     * Limit how many Reminders to update.
     */
    limit?: number
  }

  /**
   * Reminder updateManyAndReturn
   */
  export type ReminderUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Reminder
     */
    select?: ReminderSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Reminder
     */
    omit?: ReminderOmit<ExtArgs> | null
    /**
     * The data used to update Reminders.
     */
    data: XOR<ReminderUpdateManyMutationInput, ReminderUncheckedUpdateManyInput>
    /**
     * Filter which Reminders to update
     */
    where?: ReminderWhereInput
    /**
     * Limit how many Reminders to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ReminderIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Reminder upsert
   */
  export type ReminderUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Reminder
     */
    select?: ReminderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Reminder
     */
    omit?: ReminderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ReminderInclude<ExtArgs> | null
    /**
     * The filter to search for the Reminder to update in case it exists.
     */
    where: ReminderWhereUniqueInput
    /**
     * In case the Reminder found by the `where` argument doesn't exist, create a new Reminder with this data.
     */
    create: XOR<ReminderCreateInput, ReminderUncheckedCreateInput>
    /**
     * In case the Reminder was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ReminderUpdateInput, ReminderUncheckedUpdateInput>
  }

  /**
   * Reminder delete
   */
  export type ReminderDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Reminder
     */
    select?: ReminderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Reminder
     */
    omit?: ReminderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ReminderInclude<ExtArgs> | null
    /**
     * Filter which Reminder to delete.
     */
    where: ReminderWhereUniqueInput
  }

  /**
   * Reminder deleteMany
   */
  export type ReminderDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Reminders to delete
     */
    where?: ReminderWhereInput
    /**
     * Limit how many Reminders to delete.
     */
    limit?: number
  }

  /**
   * Reminder without action
   */
  export type ReminderDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Reminder
     */
    select?: ReminderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Reminder
     */
    omit?: ReminderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ReminderInclude<ExtArgs> | null
  }


  /**
   * Model FollowUp
   */

  export type AggregateFollowUp = {
    _count: FollowUpCountAggregateOutputType | null
    _min: FollowUpMinAggregateOutputType | null
    _max: FollowUpMaxAggregateOutputType | null
  }

  export type FollowUpMinAggregateOutputType = {
    id: string | null
    title: string | null
    meeting_title: string | null
    description: string | null
    priority: $Enums.FollowUpPriorityName | null
    status: $Enums.FollowUpStatusName | null
    due_date: Date | null
    assignee_id: string | null
    created_by_id: string | null
    is_deleted: boolean | null
    deleted_at: Date | null
    created_at: Date | null
    updated_at: Date | null
  }

  export type FollowUpMaxAggregateOutputType = {
    id: string | null
    title: string | null
    meeting_title: string | null
    description: string | null
    priority: $Enums.FollowUpPriorityName | null
    status: $Enums.FollowUpStatusName | null
    due_date: Date | null
    assignee_id: string | null
    created_by_id: string | null
    is_deleted: boolean | null
    deleted_at: Date | null
    created_at: Date | null
    updated_at: Date | null
  }

  export type FollowUpCountAggregateOutputType = {
    id: number
    title: number
    meeting_title: number
    description: number
    priority: number
    status: number
    due_date: number
    assignee_id: number
    created_by_id: number
    is_deleted: number
    deleted_at: number
    created_at: number
    updated_at: number
    _all: number
  }


  export type FollowUpMinAggregateInputType = {
    id?: true
    title?: true
    meeting_title?: true
    description?: true
    priority?: true
    status?: true
    due_date?: true
    assignee_id?: true
    created_by_id?: true
    is_deleted?: true
    deleted_at?: true
    created_at?: true
    updated_at?: true
  }

  export type FollowUpMaxAggregateInputType = {
    id?: true
    title?: true
    meeting_title?: true
    description?: true
    priority?: true
    status?: true
    due_date?: true
    assignee_id?: true
    created_by_id?: true
    is_deleted?: true
    deleted_at?: true
    created_at?: true
    updated_at?: true
  }

  export type FollowUpCountAggregateInputType = {
    id?: true
    title?: true
    meeting_title?: true
    description?: true
    priority?: true
    status?: true
    due_date?: true
    assignee_id?: true
    created_by_id?: true
    is_deleted?: true
    deleted_at?: true
    created_at?: true
    updated_at?: true
    _all?: true
  }

  export type FollowUpAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which FollowUp to aggregate.
     */
    where?: FollowUpWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of FollowUps to fetch.
     */
    orderBy?: FollowUpOrderByWithRelationInput | FollowUpOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: FollowUpWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` FollowUps from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` FollowUps.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned FollowUps
    **/
    _count?: true | FollowUpCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: FollowUpMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: FollowUpMaxAggregateInputType
  }

  export type GetFollowUpAggregateType<T extends FollowUpAggregateArgs> = {
        [P in keyof T & keyof AggregateFollowUp]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateFollowUp[P]>
      : GetScalarType<T[P], AggregateFollowUp[P]>
  }




  export type FollowUpGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: FollowUpWhereInput
    orderBy?: FollowUpOrderByWithAggregationInput | FollowUpOrderByWithAggregationInput[]
    by: FollowUpScalarFieldEnum[] | FollowUpScalarFieldEnum
    having?: FollowUpScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: FollowUpCountAggregateInputType | true
    _min?: FollowUpMinAggregateInputType
    _max?: FollowUpMaxAggregateInputType
  }

  export type FollowUpGroupByOutputType = {
    id: string
    title: string
    meeting_title: string | null
    description: string | null
    priority: $Enums.FollowUpPriorityName
    status: $Enums.FollowUpStatusName
    due_date: Date | null
    assignee_id: string | null
    created_by_id: string
    is_deleted: boolean
    deleted_at: Date | null
    created_at: Date
    updated_at: Date
    _count: FollowUpCountAggregateOutputType | null
    _min: FollowUpMinAggregateOutputType | null
    _max: FollowUpMaxAggregateOutputType | null
  }

  type GetFollowUpGroupByPayload<T extends FollowUpGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<FollowUpGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof FollowUpGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], FollowUpGroupByOutputType[P]>
            : GetScalarType<T[P], FollowUpGroupByOutputType[P]>
        }
      >
    >


  export type FollowUpSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    title?: boolean
    meeting_title?: boolean
    description?: boolean
    priority?: boolean
    status?: boolean
    due_date?: boolean
    assignee_id?: boolean
    created_by_id?: boolean
    is_deleted?: boolean
    deleted_at?: boolean
    created_at?: boolean
    updated_at?: boolean
    assignee?: boolean | FollowUp$assigneeArgs<ExtArgs>
    created_by?: boolean | UserDefaultArgs<ExtArgs>
    tasks?: boolean | FollowUp$tasksArgs<ExtArgs>
    _count?: boolean | FollowUpCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["followUp"]>

  export type FollowUpSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    title?: boolean
    meeting_title?: boolean
    description?: boolean
    priority?: boolean
    status?: boolean
    due_date?: boolean
    assignee_id?: boolean
    created_by_id?: boolean
    is_deleted?: boolean
    deleted_at?: boolean
    created_at?: boolean
    updated_at?: boolean
    assignee?: boolean | FollowUp$assigneeArgs<ExtArgs>
    created_by?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["followUp"]>

  export type FollowUpSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    title?: boolean
    meeting_title?: boolean
    description?: boolean
    priority?: boolean
    status?: boolean
    due_date?: boolean
    assignee_id?: boolean
    created_by_id?: boolean
    is_deleted?: boolean
    deleted_at?: boolean
    created_at?: boolean
    updated_at?: boolean
    assignee?: boolean | FollowUp$assigneeArgs<ExtArgs>
    created_by?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["followUp"]>

  export type FollowUpSelectScalar = {
    id?: boolean
    title?: boolean
    meeting_title?: boolean
    description?: boolean
    priority?: boolean
    status?: boolean
    due_date?: boolean
    assignee_id?: boolean
    created_by_id?: boolean
    is_deleted?: boolean
    deleted_at?: boolean
    created_at?: boolean
    updated_at?: boolean
  }

  export type FollowUpOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "title" | "meeting_title" | "description" | "priority" | "status" | "due_date" | "assignee_id" | "created_by_id" | "is_deleted" | "deleted_at" | "created_at" | "updated_at", ExtArgs["result"]["followUp"]>
  export type FollowUpInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    assignee?: boolean | FollowUp$assigneeArgs<ExtArgs>
    created_by?: boolean | UserDefaultArgs<ExtArgs>
    tasks?: boolean | FollowUp$tasksArgs<ExtArgs>
    _count?: boolean | FollowUpCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type FollowUpIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    assignee?: boolean | FollowUp$assigneeArgs<ExtArgs>
    created_by?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type FollowUpIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    assignee?: boolean | FollowUp$assigneeArgs<ExtArgs>
    created_by?: boolean | UserDefaultArgs<ExtArgs>
  }

  export type $FollowUpPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "FollowUp"
    objects: {
      assignee: Prisma.$UserPayload<ExtArgs> | null
      created_by: Prisma.$UserPayload<ExtArgs>
      tasks: Prisma.$TaskPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      title: string
      meeting_title: string | null
      description: string | null
      priority: $Enums.FollowUpPriorityName
      status: $Enums.FollowUpStatusName
      due_date: Date | null
      assignee_id: string | null
      created_by_id: string
      is_deleted: boolean
      deleted_at: Date | null
      created_at: Date
      updated_at: Date
    }, ExtArgs["result"]["followUp"]>
    composites: {}
  }

  type FollowUpGetPayload<S extends boolean | null | undefined | FollowUpDefaultArgs> = $Result.GetResult<Prisma.$FollowUpPayload, S>

  type FollowUpCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<FollowUpFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: FollowUpCountAggregateInputType | true
    }

  export interface FollowUpDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['FollowUp'], meta: { name: 'FollowUp' } }
    /**
     * Find zero or one FollowUp that matches the filter.
     * @param {FollowUpFindUniqueArgs} args - Arguments to find a FollowUp
     * @example
     * // Get one FollowUp
     * const followUp = await prisma.followUp.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends FollowUpFindUniqueArgs>(args: SelectSubset<T, FollowUpFindUniqueArgs<ExtArgs>>): Prisma__FollowUpClient<$Result.GetResult<Prisma.$FollowUpPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one FollowUp that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {FollowUpFindUniqueOrThrowArgs} args - Arguments to find a FollowUp
     * @example
     * // Get one FollowUp
     * const followUp = await prisma.followUp.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends FollowUpFindUniqueOrThrowArgs>(args: SelectSubset<T, FollowUpFindUniqueOrThrowArgs<ExtArgs>>): Prisma__FollowUpClient<$Result.GetResult<Prisma.$FollowUpPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first FollowUp that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FollowUpFindFirstArgs} args - Arguments to find a FollowUp
     * @example
     * // Get one FollowUp
     * const followUp = await prisma.followUp.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends FollowUpFindFirstArgs>(args?: SelectSubset<T, FollowUpFindFirstArgs<ExtArgs>>): Prisma__FollowUpClient<$Result.GetResult<Prisma.$FollowUpPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first FollowUp that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FollowUpFindFirstOrThrowArgs} args - Arguments to find a FollowUp
     * @example
     * // Get one FollowUp
     * const followUp = await prisma.followUp.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends FollowUpFindFirstOrThrowArgs>(args?: SelectSubset<T, FollowUpFindFirstOrThrowArgs<ExtArgs>>): Prisma__FollowUpClient<$Result.GetResult<Prisma.$FollowUpPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more FollowUps that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FollowUpFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all FollowUps
     * const followUps = await prisma.followUp.findMany()
     * 
     * // Get first 10 FollowUps
     * const followUps = await prisma.followUp.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const followUpWithIdOnly = await prisma.followUp.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends FollowUpFindManyArgs>(args?: SelectSubset<T, FollowUpFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FollowUpPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a FollowUp.
     * @param {FollowUpCreateArgs} args - Arguments to create a FollowUp.
     * @example
     * // Create one FollowUp
     * const FollowUp = await prisma.followUp.create({
     *   data: {
     *     // ... data to create a FollowUp
     *   }
     * })
     * 
     */
    create<T extends FollowUpCreateArgs>(args: SelectSubset<T, FollowUpCreateArgs<ExtArgs>>): Prisma__FollowUpClient<$Result.GetResult<Prisma.$FollowUpPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many FollowUps.
     * @param {FollowUpCreateManyArgs} args - Arguments to create many FollowUps.
     * @example
     * // Create many FollowUps
     * const followUp = await prisma.followUp.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends FollowUpCreateManyArgs>(args?: SelectSubset<T, FollowUpCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many FollowUps and returns the data saved in the database.
     * @param {FollowUpCreateManyAndReturnArgs} args - Arguments to create many FollowUps.
     * @example
     * // Create many FollowUps
     * const followUp = await prisma.followUp.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many FollowUps and only return the `id`
     * const followUpWithIdOnly = await prisma.followUp.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends FollowUpCreateManyAndReturnArgs>(args?: SelectSubset<T, FollowUpCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FollowUpPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a FollowUp.
     * @param {FollowUpDeleteArgs} args - Arguments to delete one FollowUp.
     * @example
     * // Delete one FollowUp
     * const FollowUp = await prisma.followUp.delete({
     *   where: {
     *     // ... filter to delete one FollowUp
     *   }
     * })
     * 
     */
    delete<T extends FollowUpDeleteArgs>(args: SelectSubset<T, FollowUpDeleteArgs<ExtArgs>>): Prisma__FollowUpClient<$Result.GetResult<Prisma.$FollowUpPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one FollowUp.
     * @param {FollowUpUpdateArgs} args - Arguments to update one FollowUp.
     * @example
     * // Update one FollowUp
     * const followUp = await prisma.followUp.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends FollowUpUpdateArgs>(args: SelectSubset<T, FollowUpUpdateArgs<ExtArgs>>): Prisma__FollowUpClient<$Result.GetResult<Prisma.$FollowUpPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more FollowUps.
     * @param {FollowUpDeleteManyArgs} args - Arguments to filter FollowUps to delete.
     * @example
     * // Delete a few FollowUps
     * const { count } = await prisma.followUp.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends FollowUpDeleteManyArgs>(args?: SelectSubset<T, FollowUpDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more FollowUps.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FollowUpUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many FollowUps
     * const followUp = await prisma.followUp.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends FollowUpUpdateManyArgs>(args: SelectSubset<T, FollowUpUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more FollowUps and returns the data updated in the database.
     * @param {FollowUpUpdateManyAndReturnArgs} args - Arguments to update many FollowUps.
     * @example
     * // Update many FollowUps
     * const followUp = await prisma.followUp.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more FollowUps and only return the `id`
     * const followUpWithIdOnly = await prisma.followUp.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends FollowUpUpdateManyAndReturnArgs>(args: SelectSubset<T, FollowUpUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FollowUpPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one FollowUp.
     * @param {FollowUpUpsertArgs} args - Arguments to update or create a FollowUp.
     * @example
     * // Update or create a FollowUp
     * const followUp = await prisma.followUp.upsert({
     *   create: {
     *     // ... data to create a FollowUp
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the FollowUp we want to update
     *   }
     * })
     */
    upsert<T extends FollowUpUpsertArgs>(args: SelectSubset<T, FollowUpUpsertArgs<ExtArgs>>): Prisma__FollowUpClient<$Result.GetResult<Prisma.$FollowUpPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of FollowUps.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FollowUpCountArgs} args - Arguments to filter FollowUps to count.
     * @example
     * // Count the number of FollowUps
     * const count = await prisma.followUp.count({
     *   where: {
     *     // ... the filter for the FollowUps we want to count
     *   }
     * })
    **/
    count<T extends FollowUpCountArgs>(
      args?: Subset<T, FollowUpCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], FollowUpCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a FollowUp.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FollowUpAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends FollowUpAggregateArgs>(args: Subset<T, FollowUpAggregateArgs>): Prisma.PrismaPromise<GetFollowUpAggregateType<T>>

    /**
     * Group by FollowUp.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FollowUpGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends FollowUpGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: FollowUpGroupByArgs['orderBy'] }
        : { orderBy?: FollowUpGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, FollowUpGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetFollowUpGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the FollowUp model
   */
  readonly fields: FollowUpFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for FollowUp.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__FollowUpClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    assignee<T extends FollowUp$assigneeArgs<ExtArgs> = {}>(args?: Subset<T, FollowUp$assigneeArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    created_by<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    tasks<T extends FollowUp$tasksArgs<ExtArgs> = {}>(args?: Subset<T, FollowUp$tasksArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TaskPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the FollowUp model
   */
  interface FollowUpFieldRefs {
    readonly id: FieldRef<"FollowUp", 'String'>
    readonly title: FieldRef<"FollowUp", 'String'>
    readonly meeting_title: FieldRef<"FollowUp", 'String'>
    readonly description: FieldRef<"FollowUp", 'String'>
    readonly priority: FieldRef<"FollowUp", 'FollowUpPriorityName'>
    readonly status: FieldRef<"FollowUp", 'FollowUpStatusName'>
    readonly due_date: FieldRef<"FollowUp", 'DateTime'>
    readonly assignee_id: FieldRef<"FollowUp", 'String'>
    readonly created_by_id: FieldRef<"FollowUp", 'String'>
    readonly is_deleted: FieldRef<"FollowUp", 'Boolean'>
    readonly deleted_at: FieldRef<"FollowUp", 'DateTime'>
    readonly created_at: FieldRef<"FollowUp", 'DateTime'>
    readonly updated_at: FieldRef<"FollowUp", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * FollowUp findUnique
   */
  export type FollowUpFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FollowUp
     */
    select?: FollowUpSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FollowUp
     */
    omit?: FollowUpOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FollowUpInclude<ExtArgs> | null
    /**
     * Filter, which FollowUp to fetch.
     */
    where: FollowUpWhereUniqueInput
  }

  /**
   * FollowUp findUniqueOrThrow
   */
  export type FollowUpFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FollowUp
     */
    select?: FollowUpSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FollowUp
     */
    omit?: FollowUpOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FollowUpInclude<ExtArgs> | null
    /**
     * Filter, which FollowUp to fetch.
     */
    where: FollowUpWhereUniqueInput
  }

  /**
   * FollowUp findFirst
   */
  export type FollowUpFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FollowUp
     */
    select?: FollowUpSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FollowUp
     */
    omit?: FollowUpOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FollowUpInclude<ExtArgs> | null
    /**
     * Filter, which FollowUp to fetch.
     */
    where?: FollowUpWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of FollowUps to fetch.
     */
    orderBy?: FollowUpOrderByWithRelationInput | FollowUpOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for FollowUps.
     */
    cursor?: FollowUpWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` FollowUps from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` FollowUps.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of FollowUps.
     */
    distinct?: FollowUpScalarFieldEnum | FollowUpScalarFieldEnum[]
  }

  /**
   * FollowUp findFirstOrThrow
   */
  export type FollowUpFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FollowUp
     */
    select?: FollowUpSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FollowUp
     */
    omit?: FollowUpOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FollowUpInclude<ExtArgs> | null
    /**
     * Filter, which FollowUp to fetch.
     */
    where?: FollowUpWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of FollowUps to fetch.
     */
    orderBy?: FollowUpOrderByWithRelationInput | FollowUpOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for FollowUps.
     */
    cursor?: FollowUpWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` FollowUps from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` FollowUps.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of FollowUps.
     */
    distinct?: FollowUpScalarFieldEnum | FollowUpScalarFieldEnum[]
  }

  /**
   * FollowUp findMany
   */
  export type FollowUpFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FollowUp
     */
    select?: FollowUpSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FollowUp
     */
    omit?: FollowUpOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FollowUpInclude<ExtArgs> | null
    /**
     * Filter, which FollowUps to fetch.
     */
    where?: FollowUpWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of FollowUps to fetch.
     */
    orderBy?: FollowUpOrderByWithRelationInput | FollowUpOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing FollowUps.
     */
    cursor?: FollowUpWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` FollowUps from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` FollowUps.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of FollowUps.
     */
    distinct?: FollowUpScalarFieldEnum | FollowUpScalarFieldEnum[]
  }

  /**
   * FollowUp create
   */
  export type FollowUpCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FollowUp
     */
    select?: FollowUpSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FollowUp
     */
    omit?: FollowUpOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FollowUpInclude<ExtArgs> | null
    /**
     * The data needed to create a FollowUp.
     */
    data: XOR<FollowUpCreateInput, FollowUpUncheckedCreateInput>
  }

  /**
   * FollowUp createMany
   */
  export type FollowUpCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many FollowUps.
     */
    data: FollowUpCreateManyInput | FollowUpCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * FollowUp createManyAndReturn
   */
  export type FollowUpCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FollowUp
     */
    select?: FollowUpSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the FollowUp
     */
    omit?: FollowUpOmit<ExtArgs> | null
    /**
     * The data used to create many FollowUps.
     */
    data: FollowUpCreateManyInput | FollowUpCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FollowUpIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * FollowUp update
   */
  export type FollowUpUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FollowUp
     */
    select?: FollowUpSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FollowUp
     */
    omit?: FollowUpOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FollowUpInclude<ExtArgs> | null
    /**
     * The data needed to update a FollowUp.
     */
    data: XOR<FollowUpUpdateInput, FollowUpUncheckedUpdateInput>
    /**
     * Choose, which FollowUp to update.
     */
    where: FollowUpWhereUniqueInput
  }

  /**
   * FollowUp updateMany
   */
  export type FollowUpUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update FollowUps.
     */
    data: XOR<FollowUpUpdateManyMutationInput, FollowUpUncheckedUpdateManyInput>
    /**
     * Filter which FollowUps to update
     */
    where?: FollowUpWhereInput
    /**
     * Limit how many FollowUps to update.
     */
    limit?: number
  }

  /**
   * FollowUp updateManyAndReturn
   */
  export type FollowUpUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FollowUp
     */
    select?: FollowUpSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the FollowUp
     */
    omit?: FollowUpOmit<ExtArgs> | null
    /**
     * The data used to update FollowUps.
     */
    data: XOR<FollowUpUpdateManyMutationInput, FollowUpUncheckedUpdateManyInput>
    /**
     * Filter which FollowUps to update
     */
    where?: FollowUpWhereInput
    /**
     * Limit how many FollowUps to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FollowUpIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * FollowUp upsert
   */
  export type FollowUpUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FollowUp
     */
    select?: FollowUpSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FollowUp
     */
    omit?: FollowUpOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FollowUpInclude<ExtArgs> | null
    /**
     * The filter to search for the FollowUp to update in case it exists.
     */
    where: FollowUpWhereUniqueInput
    /**
     * In case the FollowUp found by the `where` argument doesn't exist, create a new FollowUp with this data.
     */
    create: XOR<FollowUpCreateInput, FollowUpUncheckedCreateInput>
    /**
     * In case the FollowUp was found with the provided `where` argument, update it with this data.
     */
    update: XOR<FollowUpUpdateInput, FollowUpUncheckedUpdateInput>
  }

  /**
   * FollowUp delete
   */
  export type FollowUpDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FollowUp
     */
    select?: FollowUpSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FollowUp
     */
    omit?: FollowUpOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FollowUpInclude<ExtArgs> | null
    /**
     * Filter which FollowUp to delete.
     */
    where: FollowUpWhereUniqueInput
  }

  /**
   * FollowUp deleteMany
   */
  export type FollowUpDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which FollowUps to delete
     */
    where?: FollowUpWhereInput
    /**
     * Limit how many FollowUps to delete.
     */
    limit?: number
  }

  /**
   * FollowUp.assignee
   */
  export type FollowUp$assigneeArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    where?: UserWhereInput
  }

  /**
   * FollowUp.tasks
   */
  export type FollowUp$tasksArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Task
     */
    select?: TaskSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Task
     */
    omit?: TaskOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TaskInclude<ExtArgs> | null
    where?: TaskWhereInput
    orderBy?: TaskOrderByWithRelationInput | TaskOrderByWithRelationInput[]
    cursor?: TaskWhereUniqueInput
    take?: number
    skip?: number
    distinct?: TaskScalarFieldEnum | TaskScalarFieldEnum[]
  }

  /**
   * FollowUp without action
   */
  export type FollowUpDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FollowUp
     */
    select?: FollowUpSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FollowUp
     */
    omit?: FollowUpOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FollowUpInclude<ExtArgs> | null
  }


  /**
   * Model Task
   */

  export type AggregateTask = {
    _count: TaskCountAggregateOutputType | null
    _min: TaskMinAggregateOutputType | null
    _max: TaskMaxAggregateOutputType | null
  }

  export type TaskMinAggregateOutputType = {
    id: string | null
    follow_up_id: string | null
    title: string | null
    description: string | null
    is_completed: boolean | null
    is_deleted: boolean | null
    deleted_at: Date | null
    created_at: Date | null
    updated_at: Date | null
  }

  export type TaskMaxAggregateOutputType = {
    id: string | null
    follow_up_id: string | null
    title: string | null
    description: string | null
    is_completed: boolean | null
    is_deleted: boolean | null
    deleted_at: Date | null
    created_at: Date | null
    updated_at: Date | null
  }

  export type TaskCountAggregateOutputType = {
    id: number
    follow_up_id: number
    title: number
    description: number
    is_completed: number
    is_deleted: number
    deleted_at: number
    created_at: number
    updated_at: number
    _all: number
  }


  export type TaskMinAggregateInputType = {
    id?: true
    follow_up_id?: true
    title?: true
    description?: true
    is_completed?: true
    is_deleted?: true
    deleted_at?: true
    created_at?: true
    updated_at?: true
  }

  export type TaskMaxAggregateInputType = {
    id?: true
    follow_up_id?: true
    title?: true
    description?: true
    is_completed?: true
    is_deleted?: true
    deleted_at?: true
    created_at?: true
    updated_at?: true
  }

  export type TaskCountAggregateInputType = {
    id?: true
    follow_up_id?: true
    title?: true
    description?: true
    is_completed?: true
    is_deleted?: true
    deleted_at?: true
    created_at?: true
    updated_at?: true
    _all?: true
  }

  export type TaskAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Task to aggregate.
     */
    where?: TaskWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Tasks to fetch.
     */
    orderBy?: TaskOrderByWithRelationInput | TaskOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: TaskWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Tasks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Tasks.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Tasks
    **/
    _count?: true | TaskCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: TaskMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: TaskMaxAggregateInputType
  }

  export type GetTaskAggregateType<T extends TaskAggregateArgs> = {
        [P in keyof T & keyof AggregateTask]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateTask[P]>
      : GetScalarType<T[P], AggregateTask[P]>
  }




  export type TaskGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: TaskWhereInput
    orderBy?: TaskOrderByWithAggregationInput | TaskOrderByWithAggregationInput[]
    by: TaskScalarFieldEnum[] | TaskScalarFieldEnum
    having?: TaskScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: TaskCountAggregateInputType | true
    _min?: TaskMinAggregateInputType
    _max?: TaskMaxAggregateInputType
  }

  export type TaskGroupByOutputType = {
    id: string
    follow_up_id: string
    title: string
    description: string | null
    is_completed: boolean
    is_deleted: boolean
    deleted_at: Date | null
    created_at: Date
    updated_at: Date
    _count: TaskCountAggregateOutputType | null
    _min: TaskMinAggregateOutputType | null
    _max: TaskMaxAggregateOutputType | null
  }

  type GetTaskGroupByPayload<T extends TaskGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<TaskGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof TaskGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], TaskGroupByOutputType[P]>
            : GetScalarType<T[P], TaskGroupByOutputType[P]>
        }
      >
    >


  export type TaskSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    follow_up_id?: boolean
    title?: boolean
    description?: boolean
    is_completed?: boolean
    is_deleted?: boolean
    deleted_at?: boolean
    created_at?: boolean
    updated_at?: boolean
    follow_up?: boolean | FollowUpDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["task"]>

  export type TaskSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    follow_up_id?: boolean
    title?: boolean
    description?: boolean
    is_completed?: boolean
    is_deleted?: boolean
    deleted_at?: boolean
    created_at?: boolean
    updated_at?: boolean
    follow_up?: boolean | FollowUpDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["task"]>

  export type TaskSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    follow_up_id?: boolean
    title?: boolean
    description?: boolean
    is_completed?: boolean
    is_deleted?: boolean
    deleted_at?: boolean
    created_at?: boolean
    updated_at?: boolean
    follow_up?: boolean | FollowUpDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["task"]>

  export type TaskSelectScalar = {
    id?: boolean
    follow_up_id?: boolean
    title?: boolean
    description?: boolean
    is_completed?: boolean
    is_deleted?: boolean
    deleted_at?: boolean
    created_at?: boolean
    updated_at?: boolean
  }

  export type TaskOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "follow_up_id" | "title" | "description" | "is_completed" | "is_deleted" | "deleted_at" | "created_at" | "updated_at", ExtArgs["result"]["task"]>
  export type TaskInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    follow_up?: boolean | FollowUpDefaultArgs<ExtArgs>
  }
  export type TaskIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    follow_up?: boolean | FollowUpDefaultArgs<ExtArgs>
  }
  export type TaskIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    follow_up?: boolean | FollowUpDefaultArgs<ExtArgs>
  }

  export type $TaskPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Task"
    objects: {
      follow_up: Prisma.$FollowUpPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      follow_up_id: string
      title: string
      description: string | null
      is_completed: boolean
      is_deleted: boolean
      deleted_at: Date | null
      created_at: Date
      updated_at: Date
    }, ExtArgs["result"]["task"]>
    composites: {}
  }

  type TaskGetPayload<S extends boolean | null | undefined | TaskDefaultArgs> = $Result.GetResult<Prisma.$TaskPayload, S>

  type TaskCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<TaskFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: TaskCountAggregateInputType | true
    }

  export interface TaskDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Task'], meta: { name: 'Task' } }
    /**
     * Find zero or one Task that matches the filter.
     * @param {TaskFindUniqueArgs} args - Arguments to find a Task
     * @example
     * // Get one Task
     * const task = await prisma.task.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends TaskFindUniqueArgs>(args: SelectSubset<T, TaskFindUniqueArgs<ExtArgs>>): Prisma__TaskClient<$Result.GetResult<Prisma.$TaskPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Task that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {TaskFindUniqueOrThrowArgs} args - Arguments to find a Task
     * @example
     * // Get one Task
     * const task = await prisma.task.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends TaskFindUniqueOrThrowArgs>(args: SelectSubset<T, TaskFindUniqueOrThrowArgs<ExtArgs>>): Prisma__TaskClient<$Result.GetResult<Prisma.$TaskPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Task that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TaskFindFirstArgs} args - Arguments to find a Task
     * @example
     * // Get one Task
     * const task = await prisma.task.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends TaskFindFirstArgs>(args?: SelectSubset<T, TaskFindFirstArgs<ExtArgs>>): Prisma__TaskClient<$Result.GetResult<Prisma.$TaskPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Task that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TaskFindFirstOrThrowArgs} args - Arguments to find a Task
     * @example
     * // Get one Task
     * const task = await prisma.task.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends TaskFindFirstOrThrowArgs>(args?: SelectSubset<T, TaskFindFirstOrThrowArgs<ExtArgs>>): Prisma__TaskClient<$Result.GetResult<Prisma.$TaskPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Tasks that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TaskFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Tasks
     * const tasks = await prisma.task.findMany()
     * 
     * // Get first 10 Tasks
     * const tasks = await prisma.task.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const taskWithIdOnly = await prisma.task.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends TaskFindManyArgs>(args?: SelectSubset<T, TaskFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TaskPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Task.
     * @param {TaskCreateArgs} args - Arguments to create a Task.
     * @example
     * // Create one Task
     * const Task = await prisma.task.create({
     *   data: {
     *     // ... data to create a Task
     *   }
     * })
     * 
     */
    create<T extends TaskCreateArgs>(args: SelectSubset<T, TaskCreateArgs<ExtArgs>>): Prisma__TaskClient<$Result.GetResult<Prisma.$TaskPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Tasks.
     * @param {TaskCreateManyArgs} args - Arguments to create many Tasks.
     * @example
     * // Create many Tasks
     * const task = await prisma.task.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends TaskCreateManyArgs>(args?: SelectSubset<T, TaskCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Tasks and returns the data saved in the database.
     * @param {TaskCreateManyAndReturnArgs} args - Arguments to create many Tasks.
     * @example
     * // Create many Tasks
     * const task = await prisma.task.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Tasks and only return the `id`
     * const taskWithIdOnly = await prisma.task.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends TaskCreateManyAndReturnArgs>(args?: SelectSubset<T, TaskCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TaskPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Task.
     * @param {TaskDeleteArgs} args - Arguments to delete one Task.
     * @example
     * // Delete one Task
     * const Task = await prisma.task.delete({
     *   where: {
     *     // ... filter to delete one Task
     *   }
     * })
     * 
     */
    delete<T extends TaskDeleteArgs>(args: SelectSubset<T, TaskDeleteArgs<ExtArgs>>): Prisma__TaskClient<$Result.GetResult<Prisma.$TaskPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Task.
     * @param {TaskUpdateArgs} args - Arguments to update one Task.
     * @example
     * // Update one Task
     * const task = await prisma.task.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends TaskUpdateArgs>(args: SelectSubset<T, TaskUpdateArgs<ExtArgs>>): Prisma__TaskClient<$Result.GetResult<Prisma.$TaskPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Tasks.
     * @param {TaskDeleteManyArgs} args - Arguments to filter Tasks to delete.
     * @example
     * // Delete a few Tasks
     * const { count } = await prisma.task.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends TaskDeleteManyArgs>(args?: SelectSubset<T, TaskDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Tasks.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TaskUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Tasks
     * const task = await prisma.task.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends TaskUpdateManyArgs>(args: SelectSubset<T, TaskUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Tasks and returns the data updated in the database.
     * @param {TaskUpdateManyAndReturnArgs} args - Arguments to update many Tasks.
     * @example
     * // Update many Tasks
     * const task = await prisma.task.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Tasks and only return the `id`
     * const taskWithIdOnly = await prisma.task.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends TaskUpdateManyAndReturnArgs>(args: SelectSubset<T, TaskUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TaskPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Task.
     * @param {TaskUpsertArgs} args - Arguments to update or create a Task.
     * @example
     * // Update or create a Task
     * const task = await prisma.task.upsert({
     *   create: {
     *     // ... data to create a Task
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Task we want to update
     *   }
     * })
     */
    upsert<T extends TaskUpsertArgs>(args: SelectSubset<T, TaskUpsertArgs<ExtArgs>>): Prisma__TaskClient<$Result.GetResult<Prisma.$TaskPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Tasks.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TaskCountArgs} args - Arguments to filter Tasks to count.
     * @example
     * // Count the number of Tasks
     * const count = await prisma.task.count({
     *   where: {
     *     // ... the filter for the Tasks we want to count
     *   }
     * })
    **/
    count<T extends TaskCountArgs>(
      args?: Subset<T, TaskCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], TaskCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Task.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TaskAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends TaskAggregateArgs>(args: Subset<T, TaskAggregateArgs>): Prisma.PrismaPromise<GetTaskAggregateType<T>>

    /**
     * Group by Task.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TaskGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends TaskGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: TaskGroupByArgs['orderBy'] }
        : { orderBy?: TaskGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, TaskGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetTaskGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Task model
   */
  readonly fields: TaskFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Task.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__TaskClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    follow_up<T extends FollowUpDefaultArgs<ExtArgs> = {}>(args?: Subset<T, FollowUpDefaultArgs<ExtArgs>>): Prisma__FollowUpClient<$Result.GetResult<Prisma.$FollowUpPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Task model
   */
  interface TaskFieldRefs {
    readonly id: FieldRef<"Task", 'String'>
    readonly follow_up_id: FieldRef<"Task", 'String'>
    readonly title: FieldRef<"Task", 'String'>
    readonly description: FieldRef<"Task", 'String'>
    readonly is_completed: FieldRef<"Task", 'Boolean'>
    readonly is_deleted: FieldRef<"Task", 'Boolean'>
    readonly deleted_at: FieldRef<"Task", 'DateTime'>
    readonly created_at: FieldRef<"Task", 'DateTime'>
    readonly updated_at: FieldRef<"Task", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Task findUnique
   */
  export type TaskFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Task
     */
    select?: TaskSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Task
     */
    omit?: TaskOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TaskInclude<ExtArgs> | null
    /**
     * Filter, which Task to fetch.
     */
    where: TaskWhereUniqueInput
  }

  /**
   * Task findUniqueOrThrow
   */
  export type TaskFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Task
     */
    select?: TaskSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Task
     */
    omit?: TaskOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TaskInclude<ExtArgs> | null
    /**
     * Filter, which Task to fetch.
     */
    where: TaskWhereUniqueInput
  }

  /**
   * Task findFirst
   */
  export type TaskFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Task
     */
    select?: TaskSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Task
     */
    omit?: TaskOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TaskInclude<ExtArgs> | null
    /**
     * Filter, which Task to fetch.
     */
    where?: TaskWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Tasks to fetch.
     */
    orderBy?: TaskOrderByWithRelationInput | TaskOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Tasks.
     */
    cursor?: TaskWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Tasks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Tasks.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Tasks.
     */
    distinct?: TaskScalarFieldEnum | TaskScalarFieldEnum[]
  }

  /**
   * Task findFirstOrThrow
   */
  export type TaskFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Task
     */
    select?: TaskSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Task
     */
    omit?: TaskOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TaskInclude<ExtArgs> | null
    /**
     * Filter, which Task to fetch.
     */
    where?: TaskWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Tasks to fetch.
     */
    orderBy?: TaskOrderByWithRelationInput | TaskOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Tasks.
     */
    cursor?: TaskWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Tasks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Tasks.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Tasks.
     */
    distinct?: TaskScalarFieldEnum | TaskScalarFieldEnum[]
  }

  /**
   * Task findMany
   */
  export type TaskFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Task
     */
    select?: TaskSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Task
     */
    omit?: TaskOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TaskInclude<ExtArgs> | null
    /**
     * Filter, which Tasks to fetch.
     */
    where?: TaskWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Tasks to fetch.
     */
    orderBy?: TaskOrderByWithRelationInput | TaskOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Tasks.
     */
    cursor?: TaskWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Tasks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Tasks.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Tasks.
     */
    distinct?: TaskScalarFieldEnum | TaskScalarFieldEnum[]
  }

  /**
   * Task create
   */
  export type TaskCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Task
     */
    select?: TaskSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Task
     */
    omit?: TaskOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TaskInclude<ExtArgs> | null
    /**
     * The data needed to create a Task.
     */
    data: XOR<TaskCreateInput, TaskUncheckedCreateInput>
  }

  /**
   * Task createMany
   */
  export type TaskCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Tasks.
     */
    data: TaskCreateManyInput | TaskCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Task createManyAndReturn
   */
  export type TaskCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Task
     */
    select?: TaskSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Task
     */
    omit?: TaskOmit<ExtArgs> | null
    /**
     * The data used to create many Tasks.
     */
    data: TaskCreateManyInput | TaskCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TaskIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Task update
   */
  export type TaskUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Task
     */
    select?: TaskSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Task
     */
    omit?: TaskOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TaskInclude<ExtArgs> | null
    /**
     * The data needed to update a Task.
     */
    data: XOR<TaskUpdateInput, TaskUncheckedUpdateInput>
    /**
     * Choose, which Task to update.
     */
    where: TaskWhereUniqueInput
  }

  /**
   * Task updateMany
   */
  export type TaskUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Tasks.
     */
    data: XOR<TaskUpdateManyMutationInput, TaskUncheckedUpdateManyInput>
    /**
     * Filter which Tasks to update
     */
    where?: TaskWhereInput
    /**
     * Limit how many Tasks to update.
     */
    limit?: number
  }

  /**
   * Task updateManyAndReturn
   */
  export type TaskUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Task
     */
    select?: TaskSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Task
     */
    omit?: TaskOmit<ExtArgs> | null
    /**
     * The data used to update Tasks.
     */
    data: XOR<TaskUpdateManyMutationInput, TaskUncheckedUpdateManyInput>
    /**
     * Filter which Tasks to update
     */
    where?: TaskWhereInput
    /**
     * Limit how many Tasks to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TaskIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Task upsert
   */
  export type TaskUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Task
     */
    select?: TaskSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Task
     */
    omit?: TaskOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TaskInclude<ExtArgs> | null
    /**
     * The filter to search for the Task to update in case it exists.
     */
    where: TaskWhereUniqueInput
    /**
     * In case the Task found by the `where` argument doesn't exist, create a new Task with this data.
     */
    create: XOR<TaskCreateInput, TaskUncheckedCreateInput>
    /**
     * In case the Task was found with the provided `where` argument, update it with this data.
     */
    update: XOR<TaskUpdateInput, TaskUncheckedUpdateInput>
  }

  /**
   * Task delete
   */
  export type TaskDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Task
     */
    select?: TaskSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Task
     */
    omit?: TaskOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TaskInclude<ExtArgs> | null
    /**
     * Filter which Task to delete.
     */
    where: TaskWhereUniqueInput
  }

  /**
   * Task deleteMany
   */
  export type TaskDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Tasks to delete
     */
    where?: TaskWhereInput
    /**
     * Limit how many Tasks to delete.
     */
    limit?: number
  }

  /**
   * Task without action
   */
  export type TaskDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Task
     */
    select?: TaskSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Task
     */
    omit?: TaskOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TaskInclude<ExtArgs> | null
  }


  /**
   * Model ChatSubReminderHistory
   */

  export type AggregateChatSubReminderHistory = {
    _count: ChatSubReminderHistoryCountAggregateOutputType | null
    _min: ChatSubReminderHistoryMinAggregateOutputType | null
    _max: ChatSubReminderHistoryMaxAggregateOutputType | null
  }

  export type ChatSubReminderHistoryMinAggregateOutputType = {
    id: string | null
    title: string | null
    user_id: string | null
    created_at: Date | null
    updated_at: Date | null
    deleted_at: Date | null
  }

  export type ChatSubReminderHistoryMaxAggregateOutputType = {
    id: string | null
    title: string | null
    user_id: string | null
    created_at: Date | null
    updated_at: Date | null
    deleted_at: Date | null
  }

  export type ChatSubReminderHistoryCountAggregateOutputType = {
    id: number
    title: number
    user_id: number
    created_at: number
    updated_at: number
    deleted_at: number
    _all: number
  }


  export type ChatSubReminderHistoryMinAggregateInputType = {
    id?: true
    title?: true
    user_id?: true
    created_at?: true
    updated_at?: true
    deleted_at?: true
  }

  export type ChatSubReminderHistoryMaxAggregateInputType = {
    id?: true
    title?: true
    user_id?: true
    created_at?: true
    updated_at?: true
    deleted_at?: true
  }

  export type ChatSubReminderHistoryCountAggregateInputType = {
    id?: true
    title?: true
    user_id?: true
    created_at?: true
    updated_at?: true
    deleted_at?: true
    _all?: true
  }

  export type ChatSubReminderHistoryAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ChatSubReminderHistory to aggregate.
     */
    where?: ChatSubReminderHistoryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ChatSubReminderHistories to fetch.
     */
    orderBy?: ChatSubReminderHistoryOrderByWithRelationInput | ChatSubReminderHistoryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ChatSubReminderHistoryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ChatSubReminderHistories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ChatSubReminderHistories.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned ChatSubReminderHistories
    **/
    _count?: true | ChatSubReminderHistoryCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ChatSubReminderHistoryMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ChatSubReminderHistoryMaxAggregateInputType
  }

  export type GetChatSubReminderHistoryAggregateType<T extends ChatSubReminderHistoryAggregateArgs> = {
        [P in keyof T & keyof AggregateChatSubReminderHistory]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateChatSubReminderHistory[P]>
      : GetScalarType<T[P], AggregateChatSubReminderHistory[P]>
  }




  export type ChatSubReminderHistoryGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ChatSubReminderHistoryWhereInput
    orderBy?: ChatSubReminderHistoryOrderByWithAggregationInput | ChatSubReminderHistoryOrderByWithAggregationInput[]
    by: ChatSubReminderHistoryScalarFieldEnum[] | ChatSubReminderHistoryScalarFieldEnum
    having?: ChatSubReminderHistoryScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ChatSubReminderHistoryCountAggregateInputType | true
    _min?: ChatSubReminderHistoryMinAggregateInputType
    _max?: ChatSubReminderHistoryMaxAggregateInputType
  }

  export type ChatSubReminderHistoryGroupByOutputType = {
    id: string
    title: string
    user_id: string
    created_at: Date
    updated_at: Date
    deleted_at: Date | null
    _count: ChatSubReminderHistoryCountAggregateOutputType | null
    _min: ChatSubReminderHistoryMinAggregateOutputType | null
    _max: ChatSubReminderHistoryMaxAggregateOutputType | null
  }

  type GetChatSubReminderHistoryGroupByPayload<T extends ChatSubReminderHistoryGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ChatSubReminderHistoryGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ChatSubReminderHistoryGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ChatSubReminderHistoryGroupByOutputType[P]>
            : GetScalarType<T[P], ChatSubReminderHistoryGroupByOutputType[P]>
        }
      >
    >


  export type ChatSubReminderHistorySelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    title?: boolean
    user_id?: boolean
    created_at?: boolean
    updated_at?: boolean
    deleted_at?: boolean
    details?: boolean | ChatSubReminderHistory$detailsArgs<ExtArgs>
    user?: boolean | UserDefaultArgs<ExtArgs>
    _count?: boolean | ChatSubReminderHistoryCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["chatSubReminderHistory"]>

  export type ChatSubReminderHistorySelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    title?: boolean
    user_id?: boolean
    created_at?: boolean
    updated_at?: boolean
    deleted_at?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["chatSubReminderHistory"]>

  export type ChatSubReminderHistorySelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    title?: boolean
    user_id?: boolean
    created_at?: boolean
    updated_at?: boolean
    deleted_at?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["chatSubReminderHistory"]>

  export type ChatSubReminderHistorySelectScalar = {
    id?: boolean
    title?: boolean
    user_id?: boolean
    created_at?: boolean
    updated_at?: boolean
    deleted_at?: boolean
  }

  export type ChatSubReminderHistoryOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "title" | "user_id" | "created_at" | "updated_at" | "deleted_at", ExtArgs["result"]["chatSubReminderHistory"]>
  export type ChatSubReminderHistoryInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    details?: boolean | ChatSubReminderHistory$detailsArgs<ExtArgs>
    user?: boolean | UserDefaultArgs<ExtArgs>
    _count?: boolean | ChatSubReminderHistoryCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type ChatSubReminderHistoryIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type ChatSubReminderHistoryIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }

  export type $ChatSubReminderHistoryPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ChatSubReminderHistory"
    objects: {
      details: Prisma.$ChatReminderHistoryDetailPayload<ExtArgs>[]
      user: Prisma.$UserPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      title: string
      user_id: string
      created_at: Date
      updated_at: Date
      deleted_at: Date | null
    }, ExtArgs["result"]["chatSubReminderHistory"]>
    composites: {}
  }

  type ChatSubReminderHistoryGetPayload<S extends boolean | null | undefined | ChatSubReminderHistoryDefaultArgs> = $Result.GetResult<Prisma.$ChatSubReminderHistoryPayload, S>

  type ChatSubReminderHistoryCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ChatSubReminderHistoryFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ChatSubReminderHistoryCountAggregateInputType | true
    }

  export interface ChatSubReminderHistoryDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ChatSubReminderHistory'], meta: { name: 'ChatSubReminderHistory' } }
    /**
     * Find zero or one ChatSubReminderHistory that matches the filter.
     * @param {ChatSubReminderHistoryFindUniqueArgs} args - Arguments to find a ChatSubReminderHistory
     * @example
     * // Get one ChatSubReminderHistory
     * const chatSubReminderHistory = await prisma.chatSubReminderHistory.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ChatSubReminderHistoryFindUniqueArgs>(args: SelectSubset<T, ChatSubReminderHistoryFindUniqueArgs<ExtArgs>>): Prisma__ChatSubReminderHistoryClient<$Result.GetResult<Prisma.$ChatSubReminderHistoryPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one ChatSubReminderHistory that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ChatSubReminderHistoryFindUniqueOrThrowArgs} args - Arguments to find a ChatSubReminderHistory
     * @example
     * // Get one ChatSubReminderHistory
     * const chatSubReminderHistory = await prisma.chatSubReminderHistory.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ChatSubReminderHistoryFindUniqueOrThrowArgs>(args: SelectSubset<T, ChatSubReminderHistoryFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ChatSubReminderHistoryClient<$Result.GetResult<Prisma.$ChatSubReminderHistoryPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ChatSubReminderHistory that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ChatSubReminderHistoryFindFirstArgs} args - Arguments to find a ChatSubReminderHistory
     * @example
     * // Get one ChatSubReminderHistory
     * const chatSubReminderHistory = await prisma.chatSubReminderHistory.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ChatSubReminderHistoryFindFirstArgs>(args?: SelectSubset<T, ChatSubReminderHistoryFindFirstArgs<ExtArgs>>): Prisma__ChatSubReminderHistoryClient<$Result.GetResult<Prisma.$ChatSubReminderHistoryPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ChatSubReminderHistory that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ChatSubReminderHistoryFindFirstOrThrowArgs} args - Arguments to find a ChatSubReminderHistory
     * @example
     * // Get one ChatSubReminderHistory
     * const chatSubReminderHistory = await prisma.chatSubReminderHistory.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ChatSubReminderHistoryFindFirstOrThrowArgs>(args?: SelectSubset<T, ChatSubReminderHistoryFindFirstOrThrowArgs<ExtArgs>>): Prisma__ChatSubReminderHistoryClient<$Result.GetResult<Prisma.$ChatSubReminderHistoryPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more ChatSubReminderHistories that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ChatSubReminderHistoryFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ChatSubReminderHistories
     * const chatSubReminderHistories = await prisma.chatSubReminderHistory.findMany()
     * 
     * // Get first 10 ChatSubReminderHistories
     * const chatSubReminderHistories = await prisma.chatSubReminderHistory.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const chatSubReminderHistoryWithIdOnly = await prisma.chatSubReminderHistory.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ChatSubReminderHistoryFindManyArgs>(args?: SelectSubset<T, ChatSubReminderHistoryFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ChatSubReminderHistoryPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a ChatSubReminderHistory.
     * @param {ChatSubReminderHistoryCreateArgs} args - Arguments to create a ChatSubReminderHistory.
     * @example
     * // Create one ChatSubReminderHistory
     * const ChatSubReminderHistory = await prisma.chatSubReminderHistory.create({
     *   data: {
     *     // ... data to create a ChatSubReminderHistory
     *   }
     * })
     * 
     */
    create<T extends ChatSubReminderHistoryCreateArgs>(args: SelectSubset<T, ChatSubReminderHistoryCreateArgs<ExtArgs>>): Prisma__ChatSubReminderHistoryClient<$Result.GetResult<Prisma.$ChatSubReminderHistoryPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many ChatSubReminderHistories.
     * @param {ChatSubReminderHistoryCreateManyArgs} args - Arguments to create many ChatSubReminderHistories.
     * @example
     * // Create many ChatSubReminderHistories
     * const chatSubReminderHistory = await prisma.chatSubReminderHistory.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ChatSubReminderHistoryCreateManyArgs>(args?: SelectSubset<T, ChatSubReminderHistoryCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many ChatSubReminderHistories and returns the data saved in the database.
     * @param {ChatSubReminderHistoryCreateManyAndReturnArgs} args - Arguments to create many ChatSubReminderHistories.
     * @example
     * // Create many ChatSubReminderHistories
     * const chatSubReminderHistory = await prisma.chatSubReminderHistory.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many ChatSubReminderHistories and only return the `id`
     * const chatSubReminderHistoryWithIdOnly = await prisma.chatSubReminderHistory.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ChatSubReminderHistoryCreateManyAndReturnArgs>(args?: SelectSubset<T, ChatSubReminderHistoryCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ChatSubReminderHistoryPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a ChatSubReminderHistory.
     * @param {ChatSubReminderHistoryDeleteArgs} args - Arguments to delete one ChatSubReminderHistory.
     * @example
     * // Delete one ChatSubReminderHistory
     * const ChatSubReminderHistory = await prisma.chatSubReminderHistory.delete({
     *   where: {
     *     // ... filter to delete one ChatSubReminderHistory
     *   }
     * })
     * 
     */
    delete<T extends ChatSubReminderHistoryDeleteArgs>(args: SelectSubset<T, ChatSubReminderHistoryDeleteArgs<ExtArgs>>): Prisma__ChatSubReminderHistoryClient<$Result.GetResult<Prisma.$ChatSubReminderHistoryPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one ChatSubReminderHistory.
     * @param {ChatSubReminderHistoryUpdateArgs} args - Arguments to update one ChatSubReminderHistory.
     * @example
     * // Update one ChatSubReminderHistory
     * const chatSubReminderHistory = await prisma.chatSubReminderHistory.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ChatSubReminderHistoryUpdateArgs>(args: SelectSubset<T, ChatSubReminderHistoryUpdateArgs<ExtArgs>>): Prisma__ChatSubReminderHistoryClient<$Result.GetResult<Prisma.$ChatSubReminderHistoryPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more ChatSubReminderHistories.
     * @param {ChatSubReminderHistoryDeleteManyArgs} args - Arguments to filter ChatSubReminderHistories to delete.
     * @example
     * // Delete a few ChatSubReminderHistories
     * const { count } = await prisma.chatSubReminderHistory.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ChatSubReminderHistoryDeleteManyArgs>(args?: SelectSubset<T, ChatSubReminderHistoryDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ChatSubReminderHistories.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ChatSubReminderHistoryUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ChatSubReminderHistories
     * const chatSubReminderHistory = await prisma.chatSubReminderHistory.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ChatSubReminderHistoryUpdateManyArgs>(args: SelectSubset<T, ChatSubReminderHistoryUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ChatSubReminderHistories and returns the data updated in the database.
     * @param {ChatSubReminderHistoryUpdateManyAndReturnArgs} args - Arguments to update many ChatSubReminderHistories.
     * @example
     * // Update many ChatSubReminderHistories
     * const chatSubReminderHistory = await prisma.chatSubReminderHistory.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more ChatSubReminderHistories and only return the `id`
     * const chatSubReminderHistoryWithIdOnly = await prisma.chatSubReminderHistory.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends ChatSubReminderHistoryUpdateManyAndReturnArgs>(args: SelectSubset<T, ChatSubReminderHistoryUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ChatSubReminderHistoryPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one ChatSubReminderHistory.
     * @param {ChatSubReminderHistoryUpsertArgs} args - Arguments to update or create a ChatSubReminderHistory.
     * @example
     * // Update or create a ChatSubReminderHistory
     * const chatSubReminderHistory = await prisma.chatSubReminderHistory.upsert({
     *   create: {
     *     // ... data to create a ChatSubReminderHistory
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ChatSubReminderHistory we want to update
     *   }
     * })
     */
    upsert<T extends ChatSubReminderHistoryUpsertArgs>(args: SelectSubset<T, ChatSubReminderHistoryUpsertArgs<ExtArgs>>): Prisma__ChatSubReminderHistoryClient<$Result.GetResult<Prisma.$ChatSubReminderHistoryPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of ChatSubReminderHistories.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ChatSubReminderHistoryCountArgs} args - Arguments to filter ChatSubReminderHistories to count.
     * @example
     * // Count the number of ChatSubReminderHistories
     * const count = await prisma.chatSubReminderHistory.count({
     *   where: {
     *     // ... the filter for the ChatSubReminderHistories we want to count
     *   }
     * })
    **/
    count<T extends ChatSubReminderHistoryCountArgs>(
      args?: Subset<T, ChatSubReminderHistoryCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ChatSubReminderHistoryCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ChatSubReminderHistory.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ChatSubReminderHistoryAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ChatSubReminderHistoryAggregateArgs>(args: Subset<T, ChatSubReminderHistoryAggregateArgs>): Prisma.PrismaPromise<GetChatSubReminderHistoryAggregateType<T>>

    /**
     * Group by ChatSubReminderHistory.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ChatSubReminderHistoryGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ChatSubReminderHistoryGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ChatSubReminderHistoryGroupByArgs['orderBy'] }
        : { orderBy?: ChatSubReminderHistoryGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ChatSubReminderHistoryGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetChatSubReminderHistoryGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ChatSubReminderHistory model
   */
  readonly fields: ChatSubReminderHistoryFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ChatSubReminderHistory.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ChatSubReminderHistoryClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    details<T extends ChatSubReminderHistory$detailsArgs<ExtArgs> = {}>(args?: Subset<T, ChatSubReminderHistory$detailsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ChatReminderHistoryDetailPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    user<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the ChatSubReminderHistory model
   */
  interface ChatSubReminderHistoryFieldRefs {
    readonly id: FieldRef<"ChatSubReminderHistory", 'String'>
    readonly title: FieldRef<"ChatSubReminderHistory", 'String'>
    readonly user_id: FieldRef<"ChatSubReminderHistory", 'String'>
    readonly created_at: FieldRef<"ChatSubReminderHistory", 'DateTime'>
    readonly updated_at: FieldRef<"ChatSubReminderHistory", 'DateTime'>
    readonly deleted_at: FieldRef<"ChatSubReminderHistory", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * ChatSubReminderHistory findUnique
   */
  export type ChatSubReminderHistoryFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ChatSubReminderHistory
     */
    select?: ChatSubReminderHistorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the ChatSubReminderHistory
     */
    omit?: ChatSubReminderHistoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ChatSubReminderHistoryInclude<ExtArgs> | null
    /**
     * Filter, which ChatSubReminderHistory to fetch.
     */
    where: ChatSubReminderHistoryWhereUniqueInput
  }

  /**
   * ChatSubReminderHistory findUniqueOrThrow
   */
  export type ChatSubReminderHistoryFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ChatSubReminderHistory
     */
    select?: ChatSubReminderHistorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the ChatSubReminderHistory
     */
    omit?: ChatSubReminderHistoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ChatSubReminderHistoryInclude<ExtArgs> | null
    /**
     * Filter, which ChatSubReminderHistory to fetch.
     */
    where: ChatSubReminderHistoryWhereUniqueInput
  }

  /**
   * ChatSubReminderHistory findFirst
   */
  export type ChatSubReminderHistoryFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ChatSubReminderHistory
     */
    select?: ChatSubReminderHistorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the ChatSubReminderHistory
     */
    omit?: ChatSubReminderHistoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ChatSubReminderHistoryInclude<ExtArgs> | null
    /**
     * Filter, which ChatSubReminderHistory to fetch.
     */
    where?: ChatSubReminderHistoryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ChatSubReminderHistories to fetch.
     */
    orderBy?: ChatSubReminderHistoryOrderByWithRelationInput | ChatSubReminderHistoryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ChatSubReminderHistories.
     */
    cursor?: ChatSubReminderHistoryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ChatSubReminderHistories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ChatSubReminderHistories.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ChatSubReminderHistories.
     */
    distinct?: ChatSubReminderHistoryScalarFieldEnum | ChatSubReminderHistoryScalarFieldEnum[]
  }

  /**
   * ChatSubReminderHistory findFirstOrThrow
   */
  export type ChatSubReminderHistoryFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ChatSubReminderHistory
     */
    select?: ChatSubReminderHistorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the ChatSubReminderHistory
     */
    omit?: ChatSubReminderHistoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ChatSubReminderHistoryInclude<ExtArgs> | null
    /**
     * Filter, which ChatSubReminderHistory to fetch.
     */
    where?: ChatSubReminderHistoryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ChatSubReminderHistories to fetch.
     */
    orderBy?: ChatSubReminderHistoryOrderByWithRelationInput | ChatSubReminderHistoryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ChatSubReminderHistories.
     */
    cursor?: ChatSubReminderHistoryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ChatSubReminderHistories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ChatSubReminderHistories.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ChatSubReminderHistories.
     */
    distinct?: ChatSubReminderHistoryScalarFieldEnum | ChatSubReminderHistoryScalarFieldEnum[]
  }

  /**
   * ChatSubReminderHistory findMany
   */
  export type ChatSubReminderHistoryFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ChatSubReminderHistory
     */
    select?: ChatSubReminderHistorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the ChatSubReminderHistory
     */
    omit?: ChatSubReminderHistoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ChatSubReminderHistoryInclude<ExtArgs> | null
    /**
     * Filter, which ChatSubReminderHistories to fetch.
     */
    where?: ChatSubReminderHistoryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ChatSubReminderHistories to fetch.
     */
    orderBy?: ChatSubReminderHistoryOrderByWithRelationInput | ChatSubReminderHistoryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing ChatSubReminderHistories.
     */
    cursor?: ChatSubReminderHistoryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ChatSubReminderHistories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ChatSubReminderHistories.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ChatSubReminderHistories.
     */
    distinct?: ChatSubReminderHistoryScalarFieldEnum | ChatSubReminderHistoryScalarFieldEnum[]
  }

  /**
   * ChatSubReminderHistory create
   */
  export type ChatSubReminderHistoryCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ChatSubReminderHistory
     */
    select?: ChatSubReminderHistorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the ChatSubReminderHistory
     */
    omit?: ChatSubReminderHistoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ChatSubReminderHistoryInclude<ExtArgs> | null
    /**
     * The data needed to create a ChatSubReminderHistory.
     */
    data: XOR<ChatSubReminderHistoryCreateInput, ChatSubReminderHistoryUncheckedCreateInput>
  }

  /**
   * ChatSubReminderHistory createMany
   */
  export type ChatSubReminderHistoryCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ChatSubReminderHistories.
     */
    data: ChatSubReminderHistoryCreateManyInput | ChatSubReminderHistoryCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ChatSubReminderHistory createManyAndReturn
   */
  export type ChatSubReminderHistoryCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ChatSubReminderHistory
     */
    select?: ChatSubReminderHistorySelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ChatSubReminderHistory
     */
    omit?: ChatSubReminderHistoryOmit<ExtArgs> | null
    /**
     * The data used to create many ChatSubReminderHistories.
     */
    data: ChatSubReminderHistoryCreateManyInput | ChatSubReminderHistoryCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ChatSubReminderHistoryIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * ChatSubReminderHistory update
   */
  export type ChatSubReminderHistoryUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ChatSubReminderHistory
     */
    select?: ChatSubReminderHistorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the ChatSubReminderHistory
     */
    omit?: ChatSubReminderHistoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ChatSubReminderHistoryInclude<ExtArgs> | null
    /**
     * The data needed to update a ChatSubReminderHistory.
     */
    data: XOR<ChatSubReminderHistoryUpdateInput, ChatSubReminderHistoryUncheckedUpdateInput>
    /**
     * Choose, which ChatSubReminderHistory to update.
     */
    where: ChatSubReminderHistoryWhereUniqueInput
  }

  /**
   * ChatSubReminderHistory updateMany
   */
  export type ChatSubReminderHistoryUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ChatSubReminderHistories.
     */
    data: XOR<ChatSubReminderHistoryUpdateManyMutationInput, ChatSubReminderHistoryUncheckedUpdateManyInput>
    /**
     * Filter which ChatSubReminderHistories to update
     */
    where?: ChatSubReminderHistoryWhereInput
    /**
     * Limit how many ChatSubReminderHistories to update.
     */
    limit?: number
  }

  /**
   * ChatSubReminderHistory updateManyAndReturn
   */
  export type ChatSubReminderHistoryUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ChatSubReminderHistory
     */
    select?: ChatSubReminderHistorySelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ChatSubReminderHistory
     */
    omit?: ChatSubReminderHistoryOmit<ExtArgs> | null
    /**
     * The data used to update ChatSubReminderHistories.
     */
    data: XOR<ChatSubReminderHistoryUpdateManyMutationInput, ChatSubReminderHistoryUncheckedUpdateManyInput>
    /**
     * Filter which ChatSubReminderHistories to update
     */
    where?: ChatSubReminderHistoryWhereInput
    /**
     * Limit how many ChatSubReminderHistories to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ChatSubReminderHistoryIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * ChatSubReminderHistory upsert
   */
  export type ChatSubReminderHistoryUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ChatSubReminderHistory
     */
    select?: ChatSubReminderHistorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the ChatSubReminderHistory
     */
    omit?: ChatSubReminderHistoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ChatSubReminderHistoryInclude<ExtArgs> | null
    /**
     * The filter to search for the ChatSubReminderHistory to update in case it exists.
     */
    where: ChatSubReminderHistoryWhereUniqueInput
    /**
     * In case the ChatSubReminderHistory found by the `where` argument doesn't exist, create a new ChatSubReminderHistory with this data.
     */
    create: XOR<ChatSubReminderHistoryCreateInput, ChatSubReminderHistoryUncheckedCreateInput>
    /**
     * In case the ChatSubReminderHistory was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ChatSubReminderHistoryUpdateInput, ChatSubReminderHistoryUncheckedUpdateInput>
  }

  /**
   * ChatSubReminderHistory delete
   */
  export type ChatSubReminderHistoryDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ChatSubReminderHistory
     */
    select?: ChatSubReminderHistorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the ChatSubReminderHistory
     */
    omit?: ChatSubReminderHistoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ChatSubReminderHistoryInclude<ExtArgs> | null
    /**
     * Filter which ChatSubReminderHistory to delete.
     */
    where: ChatSubReminderHistoryWhereUniqueInput
  }

  /**
   * ChatSubReminderHistory deleteMany
   */
  export type ChatSubReminderHistoryDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ChatSubReminderHistories to delete
     */
    where?: ChatSubReminderHistoryWhereInput
    /**
     * Limit how many ChatSubReminderHistories to delete.
     */
    limit?: number
  }

  /**
   * ChatSubReminderHistory.details
   */
  export type ChatSubReminderHistory$detailsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ChatReminderHistoryDetail
     */
    select?: ChatReminderHistoryDetailSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ChatReminderHistoryDetail
     */
    omit?: ChatReminderHistoryDetailOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ChatReminderHistoryDetailInclude<ExtArgs> | null
    where?: ChatReminderHistoryDetailWhereInput
    orderBy?: ChatReminderHistoryDetailOrderByWithRelationInput | ChatReminderHistoryDetailOrderByWithRelationInput[]
    cursor?: ChatReminderHistoryDetailWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ChatReminderHistoryDetailScalarFieldEnum | ChatReminderHistoryDetailScalarFieldEnum[]
  }

  /**
   * ChatSubReminderHistory without action
   */
  export type ChatSubReminderHistoryDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ChatSubReminderHistory
     */
    select?: ChatSubReminderHistorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the ChatSubReminderHistory
     */
    omit?: ChatSubReminderHistoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ChatSubReminderHistoryInclude<ExtArgs> | null
  }


  /**
   * Model ChatReminderHistoryDetail
   */

  export type AggregateChatReminderHistoryDetail = {
    _count: ChatReminderHistoryDetailCountAggregateOutputType | null
    _avg: ChatReminderHistoryDetailAvgAggregateOutputType | null
    _sum: ChatReminderHistoryDetailSumAggregateOutputType | null
    _min: ChatReminderHistoryDetailMinAggregateOutputType | null
    _max: ChatReminderHistoryDetailMaxAggregateOutputType | null
  }

  export type ChatReminderHistoryDetailAvgAggregateOutputType = {
    message_length: number | null
  }

  export type ChatReminderHistoryDetailSumAggregateOutputType = {
    message_length: number | null
  }

  export type ChatReminderHistoryDetailMinAggregateOutputType = {
    id: string | null
    message: string | null
    message_length: number | null
    parent_chat_id: string | null
    user_id: string | null
    created_at: Date | null
  }

  export type ChatReminderHistoryDetailMaxAggregateOutputType = {
    id: string | null
    message: string | null
    message_length: number | null
    parent_chat_id: string | null
    user_id: string | null
    created_at: Date | null
  }

  export type ChatReminderHistoryDetailCountAggregateOutputType = {
    id: number
    message: number
    message_length: number
    parent_chat_id: number
    user_id: number
    created_at: number
    _all: number
  }


  export type ChatReminderHistoryDetailAvgAggregateInputType = {
    message_length?: true
  }

  export type ChatReminderHistoryDetailSumAggregateInputType = {
    message_length?: true
  }

  export type ChatReminderHistoryDetailMinAggregateInputType = {
    id?: true
    message?: true
    message_length?: true
    parent_chat_id?: true
    user_id?: true
    created_at?: true
  }

  export type ChatReminderHistoryDetailMaxAggregateInputType = {
    id?: true
    message?: true
    message_length?: true
    parent_chat_id?: true
    user_id?: true
    created_at?: true
  }

  export type ChatReminderHistoryDetailCountAggregateInputType = {
    id?: true
    message?: true
    message_length?: true
    parent_chat_id?: true
    user_id?: true
    created_at?: true
    _all?: true
  }

  export type ChatReminderHistoryDetailAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ChatReminderHistoryDetail to aggregate.
     */
    where?: ChatReminderHistoryDetailWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ChatReminderHistoryDetails to fetch.
     */
    orderBy?: ChatReminderHistoryDetailOrderByWithRelationInput | ChatReminderHistoryDetailOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ChatReminderHistoryDetailWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ChatReminderHistoryDetails from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ChatReminderHistoryDetails.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned ChatReminderHistoryDetails
    **/
    _count?: true | ChatReminderHistoryDetailCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ChatReminderHistoryDetailAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ChatReminderHistoryDetailSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ChatReminderHistoryDetailMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ChatReminderHistoryDetailMaxAggregateInputType
  }

  export type GetChatReminderHistoryDetailAggregateType<T extends ChatReminderHistoryDetailAggregateArgs> = {
        [P in keyof T & keyof AggregateChatReminderHistoryDetail]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateChatReminderHistoryDetail[P]>
      : GetScalarType<T[P], AggregateChatReminderHistoryDetail[P]>
  }




  export type ChatReminderHistoryDetailGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ChatReminderHistoryDetailWhereInput
    orderBy?: ChatReminderHistoryDetailOrderByWithAggregationInput | ChatReminderHistoryDetailOrderByWithAggregationInput[]
    by: ChatReminderHistoryDetailScalarFieldEnum[] | ChatReminderHistoryDetailScalarFieldEnum
    having?: ChatReminderHistoryDetailScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ChatReminderHistoryDetailCountAggregateInputType | true
    _avg?: ChatReminderHistoryDetailAvgAggregateInputType
    _sum?: ChatReminderHistoryDetailSumAggregateInputType
    _min?: ChatReminderHistoryDetailMinAggregateInputType
    _max?: ChatReminderHistoryDetailMaxAggregateInputType
  }

  export type ChatReminderHistoryDetailGroupByOutputType = {
    id: string
    message: string
    message_length: number
    parent_chat_id: string
    user_id: string
    created_at: Date
    _count: ChatReminderHistoryDetailCountAggregateOutputType | null
    _avg: ChatReminderHistoryDetailAvgAggregateOutputType | null
    _sum: ChatReminderHistoryDetailSumAggregateOutputType | null
    _min: ChatReminderHistoryDetailMinAggregateOutputType | null
    _max: ChatReminderHistoryDetailMaxAggregateOutputType | null
  }

  type GetChatReminderHistoryDetailGroupByPayload<T extends ChatReminderHistoryDetailGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ChatReminderHistoryDetailGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ChatReminderHistoryDetailGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ChatReminderHistoryDetailGroupByOutputType[P]>
            : GetScalarType<T[P], ChatReminderHistoryDetailGroupByOutputType[P]>
        }
      >
    >


  export type ChatReminderHistoryDetailSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    message?: boolean
    message_length?: boolean
    parent_chat_id?: boolean
    user_id?: boolean
    created_at?: boolean
    parent_chat?: boolean | ChatSubReminderHistoryDefaultArgs<ExtArgs>
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["chatReminderHistoryDetail"]>

  export type ChatReminderHistoryDetailSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    message?: boolean
    message_length?: boolean
    parent_chat_id?: boolean
    user_id?: boolean
    created_at?: boolean
    parent_chat?: boolean | ChatSubReminderHistoryDefaultArgs<ExtArgs>
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["chatReminderHistoryDetail"]>

  export type ChatReminderHistoryDetailSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    message?: boolean
    message_length?: boolean
    parent_chat_id?: boolean
    user_id?: boolean
    created_at?: boolean
    parent_chat?: boolean | ChatSubReminderHistoryDefaultArgs<ExtArgs>
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["chatReminderHistoryDetail"]>

  export type ChatReminderHistoryDetailSelectScalar = {
    id?: boolean
    message?: boolean
    message_length?: boolean
    parent_chat_id?: boolean
    user_id?: boolean
    created_at?: boolean
  }

  export type ChatReminderHistoryDetailOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "message" | "message_length" | "parent_chat_id" | "user_id" | "created_at", ExtArgs["result"]["chatReminderHistoryDetail"]>
  export type ChatReminderHistoryDetailInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    parent_chat?: boolean | ChatSubReminderHistoryDefaultArgs<ExtArgs>
    user?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type ChatReminderHistoryDetailIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    parent_chat?: boolean | ChatSubReminderHistoryDefaultArgs<ExtArgs>
    user?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type ChatReminderHistoryDetailIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    parent_chat?: boolean | ChatSubReminderHistoryDefaultArgs<ExtArgs>
    user?: boolean | UserDefaultArgs<ExtArgs>
  }

  export type $ChatReminderHistoryDetailPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ChatReminderHistoryDetail"
    objects: {
      parent_chat: Prisma.$ChatSubReminderHistoryPayload<ExtArgs>
      user: Prisma.$UserPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      message: string
      message_length: number
      parent_chat_id: string
      user_id: string
      created_at: Date
    }, ExtArgs["result"]["chatReminderHistoryDetail"]>
    composites: {}
  }

  type ChatReminderHistoryDetailGetPayload<S extends boolean | null | undefined | ChatReminderHistoryDetailDefaultArgs> = $Result.GetResult<Prisma.$ChatReminderHistoryDetailPayload, S>

  type ChatReminderHistoryDetailCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ChatReminderHistoryDetailFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ChatReminderHistoryDetailCountAggregateInputType | true
    }

  export interface ChatReminderHistoryDetailDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ChatReminderHistoryDetail'], meta: { name: 'ChatReminderHistoryDetail' } }
    /**
     * Find zero or one ChatReminderHistoryDetail that matches the filter.
     * @param {ChatReminderHistoryDetailFindUniqueArgs} args - Arguments to find a ChatReminderHistoryDetail
     * @example
     * // Get one ChatReminderHistoryDetail
     * const chatReminderHistoryDetail = await prisma.chatReminderHistoryDetail.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ChatReminderHistoryDetailFindUniqueArgs>(args: SelectSubset<T, ChatReminderHistoryDetailFindUniqueArgs<ExtArgs>>): Prisma__ChatReminderHistoryDetailClient<$Result.GetResult<Prisma.$ChatReminderHistoryDetailPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one ChatReminderHistoryDetail that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ChatReminderHistoryDetailFindUniqueOrThrowArgs} args - Arguments to find a ChatReminderHistoryDetail
     * @example
     * // Get one ChatReminderHistoryDetail
     * const chatReminderHistoryDetail = await prisma.chatReminderHistoryDetail.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ChatReminderHistoryDetailFindUniqueOrThrowArgs>(args: SelectSubset<T, ChatReminderHistoryDetailFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ChatReminderHistoryDetailClient<$Result.GetResult<Prisma.$ChatReminderHistoryDetailPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ChatReminderHistoryDetail that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ChatReminderHistoryDetailFindFirstArgs} args - Arguments to find a ChatReminderHistoryDetail
     * @example
     * // Get one ChatReminderHistoryDetail
     * const chatReminderHistoryDetail = await prisma.chatReminderHistoryDetail.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ChatReminderHistoryDetailFindFirstArgs>(args?: SelectSubset<T, ChatReminderHistoryDetailFindFirstArgs<ExtArgs>>): Prisma__ChatReminderHistoryDetailClient<$Result.GetResult<Prisma.$ChatReminderHistoryDetailPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ChatReminderHistoryDetail that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ChatReminderHistoryDetailFindFirstOrThrowArgs} args - Arguments to find a ChatReminderHistoryDetail
     * @example
     * // Get one ChatReminderHistoryDetail
     * const chatReminderHistoryDetail = await prisma.chatReminderHistoryDetail.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ChatReminderHistoryDetailFindFirstOrThrowArgs>(args?: SelectSubset<T, ChatReminderHistoryDetailFindFirstOrThrowArgs<ExtArgs>>): Prisma__ChatReminderHistoryDetailClient<$Result.GetResult<Prisma.$ChatReminderHistoryDetailPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more ChatReminderHistoryDetails that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ChatReminderHistoryDetailFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ChatReminderHistoryDetails
     * const chatReminderHistoryDetails = await prisma.chatReminderHistoryDetail.findMany()
     * 
     * // Get first 10 ChatReminderHistoryDetails
     * const chatReminderHistoryDetails = await prisma.chatReminderHistoryDetail.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const chatReminderHistoryDetailWithIdOnly = await prisma.chatReminderHistoryDetail.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ChatReminderHistoryDetailFindManyArgs>(args?: SelectSubset<T, ChatReminderHistoryDetailFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ChatReminderHistoryDetailPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a ChatReminderHistoryDetail.
     * @param {ChatReminderHistoryDetailCreateArgs} args - Arguments to create a ChatReminderHistoryDetail.
     * @example
     * // Create one ChatReminderHistoryDetail
     * const ChatReminderHistoryDetail = await prisma.chatReminderHistoryDetail.create({
     *   data: {
     *     // ... data to create a ChatReminderHistoryDetail
     *   }
     * })
     * 
     */
    create<T extends ChatReminderHistoryDetailCreateArgs>(args: SelectSubset<T, ChatReminderHistoryDetailCreateArgs<ExtArgs>>): Prisma__ChatReminderHistoryDetailClient<$Result.GetResult<Prisma.$ChatReminderHistoryDetailPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many ChatReminderHistoryDetails.
     * @param {ChatReminderHistoryDetailCreateManyArgs} args - Arguments to create many ChatReminderHistoryDetails.
     * @example
     * // Create many ChatReminderHistoryDetails
     * const chatReminderHistoryDetail = await prisma.chatReminderHistoryDetail.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ChatReminderHistoryDetailCreateManyArgs>(args?: SelectSubset<T, ChatReminderHistoryDetailCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many ChatReminderHistoryDetails and returns the data saved in the database.
     * @param {ChatReminderHistoryDetailCreateManyAndReturnArgs} args - Arguments to create many ChatReminderHistoryDetails.
     * @example
     * // Create many ChatReminderHistoryDetails
     * const chatReminderHistoryDetail = await prisma.chatReminderHistoryDetail.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many ChatReminderHistoryDetails and only return the `id`
     * const chatReminderHistoryDetailWithIdOnly = await prisma.chatReminderHistoryDetail.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ChatReminderHistoryDetailCreateManyAndReturnArgs>(args?: SelectSubset<T, ChatReminderHistoryDetailCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ChatReminderHistoryDetailPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a ChatReminderHistoryDetail.
     * @param {ChatReminderHistoryDetailDeleteArgs} args - Arguments to delete one ChatReminderHistoryDetail.
     * @example
     * // Delete one ChatReminderHistoryDetail
     * const ChatReminderHistoryDetail = await prisma.chatReminderHistoryDetail.delete({
     *   where: {
     *     // ... filter to delete one ChatReminderHistoryDetail
     *   }
     * })
     * 
     */
    delete<T extends ChatReminderHistoryDetailDeleteArgs>(args: SelectSubset<T, ChatReminderHistoryDetailDeleteArgs<ExtArgs>>): Prisma__ChatReminderHistoryDetailClient<$Result.GetResult<Prisma.$ChatReminderHistoryDetailPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one ChatReminderHistoryDetail.
     * @param {ChatReminderHistoryDetailUpdateArgs} args - Arguments to update one ChatReminderHistoryDetail.
     * @example
     * // Update one ChatReminderHistoryDetail
     * const chatReminderHistoryDetail = await prisma.chatReminderHistoryDetail.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ChatReminderHistoryDetailUpdateArgs>(args: SelectSubset<T, ChatReminderHistoryDetailUpdateArgs<ExtArgs>>): Prisma__ChatReminderHistoryDetailClient<$Result.GetResult<Prisma.$ChatReminderHistoryDetailPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more ChatReminderHistoryDetails.
     * @param {ChatReminderHistoryDetailDeleteManyArgs} args - Arguments to filter ChatReminderHistoryDetails to delete.
     * @example
     * // Delete a few ChatReminderHistoryDetails
     * const { count } = await prisma.chatReminderHistoryDetail.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ChatReminderHistoryDetailDeleteManyArgs>(args?: SelectSubset<T, ChatReminderHistoryDetailDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ChatReminderHistoryDetails.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ChatReminderHistoryDetailUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ChatReminderHistoryDetails
     * const chatReminderHistoryDetail = await prisma.chatReminderHistoryDetail.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ChatReminderHistoryDetailUpdateManyArgs>(args: SelectSubset<T, ChatReminderHistoryDetailUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ChatReminderHistoryDetails and returns the data updated in the database.
     * @param {ChatReminderHistoryDetailUpdateManyAndReturnArgs} args - Arguments to update many ChatReminderHistoryDetails.
     * @example
     * // Update many ChatReminderHistoryDetails
     * const chatReminderHistoryDetail = await prisma.chatReminderHistoryDetail.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more ChatReminderHistoryDetails and only return the `id`
     * const chatReminderHistoryDetailWithIdOnly = await prisma.chatReminderHistoryDetail.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends ChatReminderHistoryDetailUpdateManyAndReturnArgs>(args: SelectSubset<T, ChatReminderHistoryDetailUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ChatReminderHistoryDetailPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one ChatReminderHistoryDetail.
     * @param {ChatReminderHistoryDetailUpsertArgs} args - Arguments to update or create a ChatReminderHistoryDetail.
     * @example
     * // Update or create a ChatReminderHistoryDetail
     * const chatReminderHistoryDetail = await prisma.chatReminderHistoryDetail.upsert({
     *   create: {
     *     // ... data to create a ChatReminderHistoryDetail
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ChatReminderHistoryDetail we want to update
     *   }
     * })
     */
    upsert<T extends ChatReminderHistoryDetailUpsertArgs>(args: SelectSubset<T, ChatReminderHistoryDetailUpsertArgs<ExtArgs>>): Prisma__ChatReminderHistoryDetailClient<$Result.GetResult<Prisma.$ChatReminderHistoryDetailPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of ChatReminderHistoryDetails.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ChatReminderHistoryDetailCountArgs} args - Arguments to filter ChatReminderHistoryDetails to count.
     * @example
     * // Count the number of ChatReminderHistoryDetails
     * const count = await prisma.chatReminderHistoryDetail.count({
     *   where: {
     *     // ... the filter for the ChatReminderHistoryDetails we want to count
     *   }
     * })
    **/
    count<T extends ChatReminderHistoryDetailCountArgs>(
      args?: Subset<T, ChatReminderHistoryDetailCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ChatReminderHistoryDetailCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ChatReminderHistoryDetail.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ChatReminderHistoryDetailAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ChatReminderHistoryDetailAggregateArgs>(args: Subset<T, ChatReminderHistoryDetailAggregateArgs>): Prisma.PrismaPromise<GetChatReminderHistoryDetailAggregateType<T>>

    /**
     * Group by ChatReminderHistoryDetail.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ChatReminderHistoryDetailGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ChatReminderHistoryDetailGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ChatReminderHistoryDetailGroupByArgs['orderBy'] }
        : { orderBy?: ChatReminderHistoryDetailGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ChatReminderHistoryDetailGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetChatReminderHistoryDetailGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ChatReminderHistoryDetail model
   */
  readonly fields: ChatReminderHistoryDetailFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ChatReminderHistoryDetail.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ChatReminderHistoryDetailClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    parent_chat<T extends ChatSubReminderHistoryDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ChatSubReminderHistoryDefaultArgs<ExtArgs>>): Prisma__ChatSubReminderHistoryClient<$Result.GetResult<Prisma.$ChatSubReminderHistoryPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    user<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the ChatReminderHistoryDetail model
   */
  interface ChatReminderHistoryDetailFieldRefs {
    readonly id: FieldRef<"ChatReminderHistoryDetail", 'String'>
    readonly message: FieldRef<"ChatReminderHistoryDetail", 'String'>
    readonly message_length: FieldRef<"ChatReminderHistoryDetail", 'Int'>
    readonly parent_chat_id: FieldRef<"ChatReminderHistoryDetail", 'String'>
    readonly user_id: FieldRef<"ChatReminderHistoryDetail", 'String'>
    readonly created_at: FieldRef<"ChatReminderHistoryDetail", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * ChatReminderHistoryDetail findUnique
   */
  export type ChatReminderHistoryDetailFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ChatReminderHistoryDetail
     */
    select?: ChatReminderHistoryDetailSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ChatReminderHistoryDetail
     */
    omit?: ChatReminderHistoryDetailOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ChatReminderHistoryDetailInclude<ExtArgs> | null
    /**
     * Filter, which ChatReminderHistoryDetail to fetch.
     */
    where: ChatReminderHistoryDetailWhereUniqueInput
  }

  /**
   * ChatReminderHistoryDetail findUniqueOrThrow
   */
  export type ChatReminderHistoryDetailFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ChatReminderHistoryDetail
     */
    select?: ChatReminderHistoryDetailSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ChatReminderHistoryDetail
     */
    omit?: ChatReminderHistoryDetailOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ChatReminderHistoryDetailInclude<ExtArgs> | null
    /**
     * Filter, which ChatReminderHistoryDetail to fetch.
     */
    where: ChatReminderHistoryDetailWhereUniqueInput
  }

  /**
   * ChatReminderHistoryDetail findFirst
   */
  export type ChatReminderHistoryDetailFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ChatReminderHistoryDetail
     */
    select?: ChatReminderHistoryDetailSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ChatReminderHistoryDetail
     */
    omit?: ChatReminderHistoryDetailOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ChatReminderHistoryDetailInclude<ExtArgs> | null
    /**
     * Filter, which ChatReminderHistoryDetail to fetch.
     */
    where?: ChatReminderHistoryDetailWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ChatReminderHistoryDetails to fetch.
     */
    orderBy?: ChatReminderHistoryDetailOrderByWithRelationInput | ChatReminderHistoryDetailOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ChatReminderHistoryDetails.
     */
    cursor?: ChatReminderHistoryDetailWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ChatReminderHistoryDetails from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ChatReminderHistoryDetails.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ChatReminderHistoryDetails.
     */
    distinct?: ChatReminderHistoryDetailScalarFieldEnum | ChatReminderHistoryDetailScalarFieldEnum[]
  }

  /**
   * ChatReminderHistoryDetail findFirstOrThrow
   */
  export type ChatReminderHistoryDetailFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ChatReminderHistoryDetail
     */
    select?: ChatReminderHistoryDetailSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ChatReminderHistoryDetail
     */
    omit?: ChatReminderHistoryDetailOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ChatReminderHistoryDetailInclude<ExtArgs> | null
    /**
     * Filter, which ChatReminderHistoryDetail to fetch.
     */
    where?: ChatReminderHistoryDetailWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ChatReminderHistoryDetails to fetch.
     */
    orderBy?: ChatReminderHistoryDetailOrderByWithRelationInput | ChatReminderHistoryDetailOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ChatReminderHistoryDetails.
     */
    cursor?: ChatReminderHistoryDetailWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ChatReminderHistoryDetails from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ChatReminderHistoryDetails.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ChatReminderHistoryDetails.
     */
    distinct?: ChatReminderHistoryDetailScalarFieldEnum | ChatReminderHistoryDetailScalarFieldEnum[]
  }

  /**
   * ChatReminderHistoryDetail findMany
   */
  export type ChatReminderHistoryDetailFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ChatReminderHistoryDetail
     */
    select?: ChatReminderHistoryDetailSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ChatReminderHistoryDetail
     */
    omit?: ChatReminderHistoryDetailOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ChatReminderHistoryDetailInclude<ExtArgs> | null
    /**
     * Filter, which ChatReminderHistoryDetails to fetch.
     */
    where?: ChatReminderHistoryDetailWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ChatReminderHistoryDetails to fetch.
     */
    orderBy?: ChatReminderHistoryDetailOrderByWithRelationInput | ChatReminderHistoryDetailOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing ChatReminderHistoryDetails.
     */
    cursor?: ChatReminderHistoryDetailWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ChatReminderHistoryDetails from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ChatReminderHistoryDetails.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ChatReminderHistoryDetails.
     */
    distinct?: ChatReminderHistoryDetailScalarFieldEnum | ChatReminderHistoryDetailScalarFieldEnum[]
  }

  /**
   * ChatReminderHistoryDetail create
   */
  export type ChatReminderHistoryDetailCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ChatReminderHistoryDetail
     */
    select?: ChatReminderHistoryDetailSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ChatReminderHistoryDetail
     */
    omit?: ChatReminderHistoryDetailOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ChatReminderHistoryDetailInclude<ExtArgs> | null
    /**
     * The data needed to create a ChatReminderHistoryDetail.
     */
    data: XOR<ChatReminderHistoryDetailCreateInput, ChatReminderHistoryDetailUncheckedCreateInput>
  }

  /**
   * ChatReminderHistoryDetail createMany
   */
  export type ChatReminderHistoryDetailCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ChatReminderHistoryDetails.
     */
    data: ChatReminderHistoryDetailCreateManyInput | ChatReminderHistoryDetailCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ChatReminderHistoryDetail createManyAndReturn
   */
  export type ChatReminderHistoryDetailCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ChatReminderHistoryDetail
     */
    select?: ChatReminderHistoryDetailSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ChatReminderHistoryDetail
     */
    omit?: ChatReminderHistoryDetailOmit<ExtArgs> | null
    /**
     * The data used to create many ChatReminderHistoryDetails.
     */
    data: ChatReminderHistoryDetailCreateManyInput | ChatReminderHistoryDetailCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ChatReminderHistoryDetailIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * ChatReminderHistoryDetail update
   */
  export type ChatReminderHistoryDetailUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ChatReminderHistoryDetail
     */
    select?: ChatReminderHistoryDetailSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ChatReminderHistoryDetail
     */
    omit?: ChatReminderHistoryDetailOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ChatReminderHistoryDetailInclude<ExtArgs> | null
    /**
     * The data needed to update a ChatReminderHistoryDetail.
     */
    data: XOR<ChatReminderHistoryDetailUpdateInput, ChatReminderHistoryDetailUncheckedUpdateInput>
    /**
     * Choose, which ChatReminderHistoryDetail to update.
     */
    where: ChatReminderHistoryDetailWhereUniqueInput
  }

  /**
   * ChatReminderHistoryDetail updateMany
   */
  export type ChatReminderHistoryDetailUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ChatReminderHistoryDetails.
     */
    data: XOR<ChatReminderHistoryDetailUpdateManyMutationInput, ChatReminderHistoryDetailUncheckedUpdateManyInput>
    /**
     * Filter which ChatReminderHistoryDetails to update
     */
    where?: ChatReminderHistoryDetailWhereInput
    /**
     * Limit how many ChatReminderHistoryDetails to update.
     */
    limit?: number
  }

  /**
   * ChatReminderHistoryDetail updateManyAndReturn
   */
  export type ChatReminderHistoryDetailUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ChatReminderHistoryDetail
     */
    select?: ChatReminderHistoryDetailSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ChatReminderHistoryDetail
     */
    omit?: ChatReminderHistoryDetailOmit<ExtArgs> | null
    /**
     * The data used to update ChatReminderHistoryDetails.
     */
    data: XOR<ChatReminderHistoryDetailUpdateManyMutationInput, ChatReminderHistoryDetailUncheckedUpdateManyInput>
    /**
     * Filter which ChatReminderHistoryDetails to update
     */
    where?: ChatReminderHistoryDetailWhereInput
    /**
     * Limit how many ChatReminderHistoryDetails to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ChatReminderHistoryDetailIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * ChatReminderHistoryDetail upsert
   */
  export type ChatReminderHistoryDetailUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ChatReminderHistoryDetail
     */
    select?: ChatReminderHistoryDetailSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ChatReminderHistoryDetail
     */
    omit?: ChatReminderHistoryDetailOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ChatReminderHistoryDetailInclude<ExtArgs> | null
    /**
     * The filter to search for the ChatReminderHistoryDetail to update in case it exists.
     */
    where: ChatReminderHistoryDetailWhereUniqueInput
    /**
     * In case the ChatReminderHistoryDetail found by the `where` argument doesn't exist, create a new ChatReminderHistoryDetail with this data.
     */
    create: XOR<ChatReminderHistoryDetailCreateInput, ChatReminderHistoryDetailUncheckedCreateInput>
    /**
     * In case the ChatReminderHistoryDetail was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ChatReminderHistoryDetailUpdateInput, ChatReminderHistoryDetailUncheckedUpdateInput>
  }

  /**
   * ChatReminderHistoryDetail delete
   */
  export type ChatReminderHistoryDetailDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ChatReminderHistoryDetail
     */
    select?: ChatReminderHistoryDetailSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ChatReminderHistoryDetail
     */
    omit?: ChatReminderHistoryDetailOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ChatReminderHistoryDetailInclude<ExtArgs> | null
    /**
     * Filter which ChatReminderHistoryDetail to delete.
     */
    where: ChatReminderHistoryDetailWhereUniqueInput
  }

  /**
   * ChatReminderHistoryDetail deleteMany
   */
  export type ChatReminderHistoryDetailDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ChatReminderHistoryDetails to delete
     */
    where?: ChatReminderHistoryDetailWhereInput
    /**
     * Limit how many ChatReminderHistoryDetails to delete.
     */
    limit?: number
  }

  /**
   * ChatReminderHistoryDetail without action
   */
  export type ChatReminderHistoryDetailDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ChatReminderHistoryDetail
     */
    select?: ChatReminderHistoryDetailSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ChatReminderHistoryDetail
     */
    omit?: ChatReminderHistoryDetailOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ChatReminderHistoryDetailInclude<ExtArgs> | null
  }


  /**
   * Model notification_fd
   */

  export type AggregateNotification_fd = {
    _count: Notification_fdCountAggregateOutputType | null
    _avg: Notification_fdAvgAggregateOutputType | null
    _sum: Notification_fdSumAggregateOutputType | null
    _min: Notification_fdMinAggregateOutputType | null
    _max: Notification_fdMaxAggregateOutputType | null
  }

  export type Notification_fdAvgAggregateOutputType = {
    user_id: number | null
  }

  export type Notification_fdSumAggregateOutputType = {
    user_id: number | null
  }

  export type Notification_fdMinAggregateOutputType = {
    email: string | null
    phone_number: string | null
    title: string | null
    message: string | null
    type: $Enums.NotificationTypeName | null
    user_id: number | null
    is_deleted: boolean | null
    created_at: Date | null
    updated_at: Date | null
    deleted_at: Date | null
  }

  export type Notification_fdMaxAggregateOutputType = {
    email: string | null
    phone_number: string | null
    title: string | null
    message: string | null
    type: $Enums.NotificationTypeName | null
    user_id: number | null
    is_deleted: boolean | null
    created_at: Date | null
    updated_at: Date | null
    deleted_at: Date | null
  }

  export type Notification_fdCountAggregateOutputType = {
    email: number
    phone_number: number
    title: number
    message: number
    type: number
    user_id: number
    is_deleted: number
    created_at: number
    updated_at: number
    deleted_at: number
    _all: number
  }


  export type Notification_fdAvgAggregateInputType = {
    user_id?: true
  }

  export type Notification_fdSumAggregateInputType = {
    user_id?: true
  }

  export type Notification_fdMinAggregateInputType = {
    email?: true
    phone_number?: true
    title?: true
    message?: true
    type?: true
    user_id?: true
    is_deleted?: true
    created_at?: true
    updated_at?: true
    deleted_at?: true
  }

  export type Notification_fdMaxAggregateInputType = {
    email?: true
    phone_number?: true
    title?: true
    message?: true
    type?: true
    user_id?: true
    is_deleted?: true
    created_at?: true
    updated_at?: true
    deleted_at?: true
  }

  export type Notification_fdCountAggregateInputType = {
    email?: true
    phone_number?: true
    title?: true
    message?: true
    type?: true
    user_id?: true
    is_deleted?: true
    created_at?: true
    updated_at?: true
    deleted_at?: true
    _all?: true
  }

  export type Notification_fdAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which notification_fd to aggregate.
     */
    where?: notification_fdWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of notification_fds to fetch.
     */
    orderBy?: notification_fdOrderByWithRelationInput | notification_fdOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: notification_fdWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` notification_fds from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` notification_fds.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned notification_fds
    **/
    _count?: true | Notification_fdCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: Notification_fdAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: Notification_fdSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: Notification_fdMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: Notification_fdMaxAggregateInputType
  }

  export type GetNotification_fdAggregateType<T extends Notification_fdAggregateArgs> = {
        [P in keyof T & keyof AggregateNotification_fd]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateNotification_fd[P]>
      : GetScalarType<T[P], AggregateNotification_fd[P]>
  }




  export type notification_fdGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: notification_fdWhereInput
    orderBy?: notification_fdOrderByWithAggregationInput | notification_fdOrderByWithAggregationInput[]
    by: Notification_fdScalarFieldEnum[] | Notification_fdScalarFieldEnum
    having?: notification_fdScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: Notification_fdCountAggregateInputType | true
    _avg?: Notification_fdAvgAggregateInputType
    _sum?: Notification_fdSumAggregateInputType
    _min?: Notification_fdMinAggregateInputType
    _max?: Notification_fdMaxAggregateInputType
  }

  export type Notification_fdGroupByOutputType = {
    email: string
    phone_number: string
    title: string | null
    message: string | null
    type: $Enums.NotificationTypeName | null
    user_id: number
    is_deleted: boolean
    created_at: Date
    updated_at: Date
    deleted_at: Date | null
    _count: Notification_fdCountAggregateOutputType | null
    _avg: Notification_fdAvgAggregateOutputType | null
    _sum: Notification_fdSumAggregateOutputType | null
    _min: Notification_fdMinAggregateOutputType | null
    _max: Notification_fdMaxAggregateOutputType | null
  }

  type GetNotification_fdGroupByPayload<T extends notification_fdGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<Notification_fdGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof Notification_fdGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], Notification_fdGroupByOutputType[P]>
            : GetScalarType<T[P], Notification_fdGroupByOutputType[P]>
        }
      >
    >


  export type notification_fdSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    email?: boolean
    phone_number?: boolean
    title?: boolean
    message?: boolean
    type?: boolean
    user_id?: boolean
    is_deleted?: boolean
    created_at?: boolean
    updated_at?: boolean
    deleted_at?: boolean
  }, ExtArgs["result"]["notification_fd"]>

  export type notification_fdSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    email?: boolean
    phone_number?: boolean
    title?: boolean
    message?: boolean
    type?: boolean
    user_id?: boolean
    is_deleted?: boolean
    created_at?: boolean
    updated_at?: boolean
    deleted_at?: boolean
  }, ExtArgs["result"]["notification_fd"]>

  export type notification_fdSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    email?: boolean
    phone_number?: boolean
    title?: boolean
    message?: boolean
    type?: boolean
    user_id?: boolean
    is_deleted?: boolean
    created_at?: boolean
    updated_at?: boolean
    deleted_at?: boolean
  }, ExtArgs["result"]["notification_fd"]>

  export type notification_fdSelectScalar = {
    email?: boolean
    phone_number?: boolean
    title?: boolean
    message?: boolean
    type?: boolean
    user_id?: boolean
    is_deleted?: boolean
    created_at?: boolean
    updated_at?: boolean
    deleted_at?: boolean
  }

  export type notification_fdOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"email" | "phone_number" | "title" | "message" | "type" | "user_id" | "is_deleted" | "created_at" | "updated_at" | "deleted_at", ExtArgs["result"]["notification_fd"]>

  export type $notification_fdPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "notification_fd"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      email: string
      phone_number: string
      title: string | null
      message: string | null
      type: $Enums.NotificationTypeName | null
      user_id: number
      is_deleted: boolean
      created_at: Date
      updated_at: Date
      deleted_at: Date | null
    }, ExtArgs["result"]["notification_fd"]>
    composites: {}
  }

  type notification_fdGetPayload<S extends boolean | null | undefined | notification_fdDefaultArgs> = $Result.GetResult<Prisma.$notification_fdPayload, S>

  type notification_fdCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<notification_fdFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: Notification_fdCountAggregateInputType | true
    }

  export interface notification_fdDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['notification_fd'], meta: { name: 'notification_fd' } }
    /**
     * Find zero or one Notification_fd that matches the filter.
     * @param {notification_fdFindUniqueArgs} args - Arguments to find a Notification_fd
     * @example
     * // Get one Notification_fd
     * const notification_fd = await prisma.notification_fd.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends notification_fdFindUniqueArgs>(args: SelectSubset<T, notification_fdFindUniqueArgs<ExtArgs>>): Prisma__notification_fdClient<$Result.GetResult<Prisma.$notification_fdPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Notification_fd that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {notification_fdFindUniqueOrThrowArgs} args - Arguments to find a Notification_fd
     * @example
     * // Get one Notification_fd
     * const notification_fd = await prisma.notification_fd.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends notification_fdFindUniqueOrThrowArgs>(args: SelectSubset<T, notification_fdFindUniqueOrThrowArgs<ExtArgs>>): Prisma__notification_fdClient<$Result.GetResult<Prisma.$notification_fdPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Notification_fd that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {notification_fdFindFirstArgs} args - Arguments to find a Notification_fd
     * @example
     * // Get one Notification_fd
     * const notification_fd = await prisma.notification_fd.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends notification_fdFindFirstArgs>(args?: SelectSubset<T, notification_fdFindFirstArgs<ExtArgs>>): Prisma__notification_fdClient<$Result.GetResult<Prisma.$notification_fdPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Notification_fd that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {notification_fdFindFirstOrThrowArgs} args - Arguments to find a Notification_fd
     * @example
     * // Get one Notification_fd
     * const notification_fd = await prisma.notification_fd.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends notification_fdFindFirstOrThrowArgs>(args?: SelectSubset<T, notification_fdFindFirstOrThrowArgs<ExtArgs>>): Prisma__notification_fdClient<$Result.GetResult<Prisma.$notification_fdPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Notification_fds that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {notification_fdFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Notification_fds
     * const notification_fds = await prisma.notification_fd.findMany()
     * 
     * // Get first 10 Notification_fds
     * const notification_fds = await prisma.notification_fd.findMany({ take: 10 })
     * 
     * // Only select the `email`
     * const notification_fdWithEmailOnly = await prisma.notification_fd.findMany({ select: { email: true } })
     * 
     */
    findMany<T extends notification_fdFindManyArgs>(args?: SelectSubset<T, notification_fdFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$notification_fdPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Notification_fd.
     * @param {notification_fdCreateArgs} args - Arguments to create a Notification_fd.
     * @example
     * // Create one Notification_fd
     * const Notification_fd = await prisma.notification_fd.create({
     *   data: {
     *     // ... data to create a Notification_fd
     *   }
     * })
     * 
     */
    create<T extends notification_fdCreateArgs>(args: SelectSubset<T, notification_fdCreateArgs<ExtArgs>>): Prisma__notification_fdClient<$Result.GetResult<Prisma.$notification_fdPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Notification_fds.
     * @param {notification_fdCreateManyArgs} args - Arguments to create many Notification_fds.
     * @example
     * // Create many Notification_fds
     * const notification_fd = await prisma.notification_fd.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends notification_fdCreateManyArgs>(args?: SelectSubset<T, notification_fdCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Notification_fds and returns the data saved in the database.
     * @param {notification_fdCreateManyAndReturnArgs} args - Arguments to create many Notification_fds.
     * @example
     * // Create many Notification_fds
     * const notification_fd = await prisma.notification_fd.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Notification_fds and only return the `email`
     * const notification_fdWithEmailOnly = await prisma.notification_fd.createManyAndReturn({
     *   select: { email: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends notification_fdCreateManyAndReturnArgs>(args?: SelectSubset<T, notification_fdCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$notification_fdPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Notification_fd.
     * @param {notification_fdDeleteArgs} args - Arguments to delete one Notification_fd.
     * @example
     * // Delete one Notification_fd
     * const Notification_fd = await prisma.notification_fd.delete({
     *   where: {
     *     // ... filter to delete one Notification_fd
     *   }
     * })
     * 
     */
    delete<T extends notification_fdDeleteArgs>(args: SelectSubset<T, notification_fdDeleteArgs<ExtArgs>>): Prisma__notification_fdClient<$Result.GetResult<Prisma.$notification_fdPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Notification_fd.
     * @param {notification_fdUpdateArgs} args - Arguments to update one Notification_fd.
     * @example
     * // Update one Notification_fd
     * const notification_fd = await prisma.notification_fd.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends notification_fdUpdateArgs>(args: SelectSubset<T, notification_fdUpdateArgs<ExtArgs>>): Prisma__notification_fdClient<$Result.GetResult<Prisma.$notification_fdPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Notification_fds.
     * @param {notification_fdDeleteManyArgs} args - Arguments to filter Notification_fds to delete.
     * @example
     * // Delete a few Notification_fds
     * const { count } = await prisma.notification_fd.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends notification_fdDeleteManyArgs>(args?: SelectSubset<T, notification_fdDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Notification_fds.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {notification_fdUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Notification_fds
     * const notification_fd = await prisma.notification_fd.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends notification_fdUpdateManyArgs>(args: SelectSubset<T, notification_fdUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Notification_fds and returns the data updated in the database.
     * @param {notification_fdUpdateManyAndReturnArgs} args - Arguments to update many Notification_fds.
     * @example
     * // Update many Notification_fds
     * const notification_fd = await prisma.notification_fd.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Notification_fds and only return the `email`
     * const notification_fdWithEmailOnly = await prisma.notification_fd.updateManyAndReturn({
     *   select: { email: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends notification_fdUpdateManyAndReturnArgs>(args: SelectSubset<T, notification_fdUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$notification_fdPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Notification_fd.
     * @param {notification_fdUpsertArgs} args - Arguments to update or create a Notification_fd.
     * @example
     * // Update or create a Notification_fd
     * const notification_fd = await prisma.notification_fd.upsert({
     *   create: {
     *     // ... data to create a Notification_fd
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Notification_fd we want to update
     *   }
     * })
     */
    upsert<T extends notification_fdUpsertArgs>(args: SelectSubset<T, notification_fdUpsertArgs<ExtArgs>>): Prisma__notification_fdClient<$Result.GetResult<Prisma.$notification_fdPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Notification_fds.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {notification_fdCountArgs} args - Arguments to filter Notification_fds to count.
     * @example
     * // Count the number of Notification_fds
     * const count = await prisma.notification_fd.count({
     *   where: {
     *     // ... the filter for the Notification_fds we want to count
     *   }
     * })
    **/
    count<T extends notification_fdCountArgs>(
      args?: Subset<T, notification_fdCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], Notification_fdCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Notification_fd.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Notification_fdAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends Notification_fdAggregateArgs>(args: Subset<T, Notification_fdAggregateArgs>): Prisma.PrismaPromise<GetNotification_fdAggregateType<T>>

    /**
     * Group by Notification_fd.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {notification_fdGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends notification_fdGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: notification_fdGroupByArgs['orderBy'] }
        : { orderBy?: notification_fdGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, notification_fdGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetNotification_fdGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the notification_fd model
   */
  readonly fields: notification_fdFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for notification_fd.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__notification_fdClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the notification_fd model
   */
  interface notification_fdFieldRefs {
    readonly email: FieldRef<"notification_fd", 'String'>
    readonly phone_number: FieldRef<"notification_fd", 'String'>
    readonly title: FieldRef<"notification_fd", 'String'>
    readonly message: FieldRef<"notification_fd", 'String'>
    readonly type: FieldRef<"notification_fd", 'NotificationTypeName'>
    readonly user_id: FieldRef<"notification_fd", 'Int'>
    readonly is_deleted: FieldRef<"notification_fd", 'Boolean'>
    readonly created_at: FieldRef<"notification_fd", 'DateTime'>
    readonly updated_at: FieldRef<"notification_fd", 'DateTime'>
    readonly deleted_at: FieldRef<"notification_fd", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * notification_fd findUnique
   */
  export type notification_fdFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the notification_fd
     */
    select?: notification_fdSelect<ExtArgs> | null
    /**
     * Omit specific fields from the notification_fd
     */
    omit?: notification_fdOmit<ExtArgs> | null
    /**
     * Filter, which notification_fd to fetch.
     */
    where: notification_fdWhereUniqueInput
  }

  /**
   * notification_fd findUniqueOrThrow
   */
  export type notification_fdFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the notification_fd
     */
    select?: notification_fdSelect<ExtArgs> | null
    /**
     * Omit specific fields from the notification_fd
     */
    omit?: notification_fdOmit<ExtArgs> | null
    /**
     * Filter, which notification_fd to fetch.
     */
    where: notification_fdWhereUniqueInput
  }

  /**
   * notification_fd findFirst
   */
  export type notification_fdFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the notification_fd
     */
    select?: notification_fdSelect<ExtArgs> | null
    /**
     * Omit specific fields from the notification_fd
     */
    omit?: notification_fdOmit<ExtArgs> | null
    /**
     * Filter, which notification_fd to fetch.
     */
    where?: notification_fdWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of notification_fds to fetch.
     */
    orderBy?: notification_fdOrderByWithRelationInput | notification_fdOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for notification_fds.
     */
    cursor?: notification_fdWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` notification_fds from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` notification_fds.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of notification_fds.
     */
    distinct?: Notification_fdScalarFieldEnum | Notification_fdScalarFieldEnum[]
  }

  /**
   * notification_fd findFirstOrThrow
   */
  export type notification_fdFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the notification_fd
     */
    select?: notification_fdSelect<ExtArgs> | null
    /**
     * Omit specific fields from the notification_fd
     */
    omit?: notification_fdOmit<ExtArgs> | null
    /**
     * Filter, which notification_fd to fetch.
     */
    where?: notification_fdWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of notification_fds to fetch.
     */
    orderBy?: notification_fdOrderByWithRelationInput | notification_fdOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for notification_fds.
     */
    cursor?: notification_fdWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` notification_fds from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` notification_fds.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of notification_fds.
     */
    distinct?: Notification_fdScalarFieldEnum | Notification_fdScalarFieldEnum[]
  }

  /**
   * notification_fd findMany
   */
  export type notification_fdFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the notification_fd
     */
    select?: notification_fdSelect<ExtArgs> | null
    /**
     * Omit specific fields from the notification_fd
     */
    omit?: notification_fdOmit<ExtArgs> | null
    /**
     * Filter, which notification_fds to fetch.
     */
    where?: notification_fdWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of notification_fds to fetch.
     */
    orderBy?: notification_fdOrderByWithRelationInput | notification_fdOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing notification_fds.
     */
    cursor?: notification_fdWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` notification_fds from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` notification_fds.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of notification_fds.
     */
    distinct?: Notification_fdScalarFieldEnum | Notification_fdScalarFieldEnum[]
  }

  /**
   * notification_fd create
   */
  export type notification_fdCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the notification_fd
     */
    select?: notification_fdSelect<ExtArgs> | null
    /**
     * Omit specific fields from the notification_fd
     */
    omit?: notification_fdOmit<ExtArgs> | null
    /**
     * The data needed to create a notification_fd.
     */
    data: XOR<notification_fdCreateInput, notification_fdUncheckedCreateInput>
  }

  /**
   * notification_fd createMany
   */
  export type notification_fdCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many notification_fds.
     */
    data: notification_fdCreateManyInput | notification_fdCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * notification_fd createManyAndReturn
   */
  export type notification_fdCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the notification_fd
     */
    select?: notification_fdSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the notification_fd
     */
    omit?: notification_fdOmit<ExtArgs> | null
    /**
     * The data used to create many notification_fds.
     */
    data: notification_fdCreateManyInput | notification_fdCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * notification_fd update
   */
  export type notification_fdUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the notification_fd
     */
    select?: notification_fdSelect<ExtArgs> | null
    /**
     * Omit specific fields from the notification_fd
     */
    omit?: notification_fdOmit<ExtArgs> | null
    /**
     * The data needed to update a notification_fd.
     */
    data: XOR<notification_fdUpdateInput, notification_fdUncheckedUpdateInput>
    /**
     * Choose, which notification_fd to update.
     */
    where: notification_fdWhereUniqueInput
  }

  /**
   * notification_fd updateMany
   */
  export type notification_fdUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update notification_fds.
     */
    data: XOR<notification_fdUpdateManyMutationInput, notification_fdUncheckedUpdateManyInput>
    /**
     * Filter which notification_fds to update
     */
    where?: notification_fdWhereInput
    /**
     * Limit how many notification_fds to update.
     */
    limit?: number
  }

  /**
   * notification_fd updateManyAndReturn
   */
  export type notification_fdUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the notification_fd
     */
    select?: notification_fdSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the notification_fd
     */
    omit?: notification_fdOmit<ExtArgs> | null
    /**
     * The data used to update notification_fds.
     */
    data: XOR<notification_fdUpdateManyMutationInput, notification_fdUncheckedUpdateManyInput>
    /**
     * Filter which notification_fds to update
     */
    where?: notification_fdWhereInput
    /**
     * Limit how many notification_fds to update.
     */
    limit?: number
  }

  /**
   * notification_fd upsert
   */
  export type notification_fdUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the notification_fd
     */
    select?: notification_fdSelect<ExtArgs> | null
    /**
     * Omit specific fields from the notification_fd
     */
    omit?: notification_fdOmit<ExtArgs> | null
    /**
     * The filter to search for the notification_fd to update in case it exists.
     */
    where: notification_fdWhereUniqueInput
    /**
     * In case the notification_fd found by the `where` argument doesn't exist, create a new notification_fd with this data.
     */
    create: XOR<notification_fdCreateInput, notification_fdUncheckedCreateInput>
    /**
     * In case the notification_fd was found with the provided `where` argument, update it with this data.
     */
    update: XOR<notification_fdUpdateInput, notification_fdUncheckedUpdateInput>
  }

  /**
   * notification_fd delete
   */
  export type notification_fdDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the notification_fd
     */
    select?: notification_fdSelect<ExtArgs> | null
    /**
     * Omit specific fields from the notification_fd
     */
    omit?: notification_fdOmit<ExtArgs> | null
    /**
     * Filter which notification_fd to delete.
     */
    where: notification_fdWhereUniqueInput
  }

  /**
   * notification_fd deleteMany
   */
  export type notification_fdDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which notification_fds to delete
     */
    where?: notification_fdWhereInput
    /**
     * Limit how many notification_fds to delete.
     */
    limit?: number
  }

  /**
   * notification_fd without action
   */
  export type notification_fdDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the notification_fd
     */
    select?: notification_fdSelect<ExtArgs> | null
    /**
     * Omit specific fields from the notification_fd
     */
    omit?: notification_fdOmit<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const RoleScalarFieldEnum: {
    id: 'id',
    name: 'name',
    code: 'code',
    is_active: 'is_active',
    created_at: 'created_at',
    updated_at: 'updated_at'
  };

  export type RoleScalarFieldEnum = (typeof RoleScalarFieldEnum)[keyof typeof RoleScalarFieldEnum]


  export const UserScalarFieldEnum: {
    id: 'id',
    username: 'username',
    address: 'address',
    email: 'email',
    password_hash: 'password_hash',
    phone_number: 'phone_number',
    profile_picture: 'profile_picture',
    status: 'status',
    is_verified: 'is_verified',
    role_id: 'role_id',
    created_at: 'created_at',
    updated_at: 'updated_at',
    deleted_at: 'deleted_at'
  };

  export type UserScalarFieldEnum = (typeof UserScalarFieldEnum)[keyof typeof UserScalarFieldEnum]


  export const GoogleMeetCredentialScalarFieldEnum: {
    id: 'id',
    user_id: 'user_id',
    encrypted_tokens: 'encrypted_tokens',
    oauth_state_hash: 'oauth_state_hash',
    oauth_state_expires_at: 'oauth_state_expires_at',
    created_at: 'created_at',
    updated_at: 'updated_at'
  };

  export type GoogleMeetCredentialScalarFieldEnum = (typeof GoogleMeetCredentialScalarFieldEnum)[keyof typeof GoogleMeetCredentialScalarFieldEnum]


  export const GoogleMeetSessionScalarFieldEnum: {
    id: 'id',
    user_id: 'user_id',
    space_name: 'space_name',
    meeting_uri: 'meeting_uri',
    meeting_code: 'meeting_code',
    title: 'title',
    created_at: 'created_at',
    updated_at: 'updated_at'
  };

  export type GoogleMeetSessionScalarFieldEnum = (typeof GoogleMeetSessionScalarFieldEnum)[keyof typeof GoogleMeetSessionScalarFieldEnum]


  export const MeetWiseScalarFieldEnum: {
    id: 'id',
    name_document: 'name_document',
    author_id: 'author_id',
    text: 'text',
    pdf_path: 'pdf_path',
    is_deleted: 'is_deleted',
    created_at: 'created_at',
    updated_at: 'updated_at',
    deleted_at: 'deleted_at'
  };

  export type MeetWiseScalarFieldEnum = (typeof MeetWiseScalarFieldEnum)[keyof typeof MeetWiseScalarFieldEnum]


  export const DocumentHistoryScalarFieldEnum: {
    id: 'id',
    document_id: 'document_id',
    text: 'text',
    is_deleted: 'is_deleted',
    created_at: 'created_at',
    updated_at: 'updated_at',
    deleted_at: 'deleted_at'
  };

  export type DocumentHistoryScalarFieldEnum = (typeof DocumentHistoryScalarFieldEnum)[keyof typeof DocumentHistoryScalarFieldEnum]


  export const NotificationScalarFieldEnum: {
    id: 'id',
    title: 'title',
    message: 'message',
    type: 'type',
    user_id: 'user_id',
    is_read: 'is_read',
    is_deleted: 'is_deleted',
    created_at: 'created_at',
    updated_at: 'updated_at',
    deleted_at: 'deleted_at'
  };

  export type NotificationScalarFieldEnum = (typeof NotificationScalarFieldEnum)[keyof typeof NotificationScalarFieldEnum]


  export const ReminderScalarFieldEnum: {
    id: 'id',
    title: 'title',
    timeline_activity: 'timeline_activity',
    type: 'type',
    user_id: 'user_id',
    is_deleted: 'is_deleted',
    created_at: 'created_at',
    updated_at: 'updated_at',
    deleted_at: 'deleted_at'
  };

  export type ReminderScalarFieldEnum = (typeof ReminderScalarFieldEnum)[keyof typeof ReminderScalarFieldEnum]


  export const FollowUpScalarFieldEnum: {
    id: 'id',
    title: 'title',
    meeting_title: 'meeting_title',
    description: 'description',
    priority: 'priority',
    status: 'status',
    due_date: 'due_date',
    assignee_id: 'assignee_id',
    created_by_id: 'created_by_id',
    is_deleted: 'is_deleted',
    deleted_at: 'deleted_at',
    created_at: 'created_at',
    updated_at: 'updated_at'
  };

  export type FollowUpScalarFieldEnum = (typeof FollowUpScalarFieldEnum)[keyof typeof FollowUpScalarFieldEnum]


  export const TaskScalarFieldEnum: {
    id: 'id',
    follow_up_id: 'follow_up_id',
    title: 'title',
    description: 'description',
    is_completed: 'is_completed',
    is_deleted: 'is_deleted',
    deleted_at: 'deleted_at',
    created_at: 'created_at',
    updated_at: 'updated_at'
  };

  export type TaskScalarFieldEnum = (typeof TaskScalarFieldEnum)[keyof typeof TaskScalarFieldEnum]


  export const ChatSubReminderHistoryScalarFieldEnum: {
    id: 'id',
    title: 'title',
    user_id: 'user_id',
    created_at: 'created_at',
    updated_at: 'updated_at',
    deleted_at: 'deleted_at'
  };

  export type ChatSubReminderHistoryScalarFieldEnum = (typeof ChatSubReminderHistoryScalarFieldEnum)[keyof typeof ChatSubReminderHistoryScalarFieldEnum]


  export const ChatReminderHistoryDetailScalarFieldEnum: {
    id: 'id',
    message: 'message',
    message_length: 'message_length',
    parent_chat_id: 'parent_chat_id',
    user_id: 'user_id',
    created_at: 'created_at'
  };

  export type ChatReminderHistoryDetailScalarFieldEnum = (typeof ChatReminderHistoryDetailScalarFieldEnum)[keyof typeof ChatReminderHistoryDetailScalarFieldEnum]


  export const Notification_fdScalarFieldEnum: {
    email: 'email',
    phone_number: 'phone_number',
    title: 'title',
    message: 'message',
    type: 'type',
    user_id: 'user_id',
    is_deleted: 'is_deleted',
    created_at: 'created_at',
    updated_at: 'updated_at',
    deleted_at: 'deleted_at'
  };

  export type Notification_fdScalarFieldEnum = (typeof Notification_fdScalarFieldEnum)[keyof typeof Notification_fdScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const QueryMode: {
    default: 'default',
    insensitive: 'insensitive'
  };

  export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'String[]'
   */
  export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>
    


  /**
   * Reference to a field of type 'Boolean'
   */
  export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'DateTime[]'
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>
    


  /**
   * Reference to a field of type 'StatusUserName'
   */
  export type EnumStatusUserNameFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'StatusUserName'>
    


  /**
   * Reference to a field of type 'StatusUserName[]'
   */
  export type ListEnumStatusUserNameFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'StatusUserName[]'>
    


  /**
   * Reference to a field of type 'NotificationTypeName'
   */
  export type EnumNotificationTypeNameFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'NotificationTypeName'>
    


  /**
   * Reference to a field of type 'NotificationTypeName[]'
   */
  export type ListEnumNotificationTypeNameFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'NotificationTypeName[]'>
    


  /**
   * Reference to a field of type 'ReminderTypeName'
   */
  export type EnumReminderTypeNameFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ReminderTypeName'>
    


  /**
   * Reference to a field of type 'ReminderTypeName[]'
   */
  export type ListEnumReminderTypeNameFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ReminderTypeName[]'>
    


  /**
   * Reference to a field of type 'FollowUpPriorityName'
   */
  export type EnumFollowUpPriorityNameFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'FollowUpPriorityName'>
    


  /**
   * Reference to a field of type 'FollowUpPriorityName[]'
   */
  export type ListEnumFollowUpPriorityNameFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'FollowUpPriorityName[]'>
    


  /**
   * Reference to a field of type 'FollowUpStatusName'
   */
  export type EnumFollowUpStatusNameFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'FollowUpStatusName'>
    


  /**
   * Reference to a field of type 'FollowUpStatusName[]'
   */
  export type ListEnumFollowUpStatusNameFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'FollowUpStatusName[]'>
    


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    


  /**
   * Reference to a field of type 'Float[]'
   */
  export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>
    
  /**
   * Deep Input Types
   */


  export type RoleWhereInput = {
    AND?: RoleWhereInput | RoleWhereInput[]
    OR?: RoleWhereInput[]
    NOT?: RoleWhereInput | RoleWhereInput[]
    id?: StringFilter<"Role"> | string
    name?: StringFilter<"Role"> | string
    code?: StringFilter<"Role"> | string
    is_active?: BoolFilter<"Role"> | boolean
    created_at?: DateTimeFilter<"Role"> | Date | string
    updated_at?: DateTimeFilter<"Role"> | Date | string
    users?: UserListRelationFilter
  }

  export type RoleOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    code?: SortOrder
    is_active?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
    users?: UserOrderByRelationAggregateInput
  }

  export type RoleWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    name?: string
    code?: string
    AND?: RoleWhereInput | RoleWhereInput[]
    OR?: RoleWhereInput[]
    NOT?: RoleWhereInput | RoleWhereInput[]
    is_active?: BoolFilter<"Role"> | boolean
    created_at?: DateTimeFilter<"Role"> | Date | string
    updated_at?: DateTimeFilter<"Role"> | Date | string
    users?: UserListRelationFilter
  }, "id" | "name" | "code">

  export type RoleOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    code?: SortOrder
    is_active?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
    _count?: RoleCountOrderByAggregateInput
    _max?: RoleMaxOrderByAggregateInput
    _min?: RoleMinOrderByAggregateInput
  }

  export type RoleScalarWhereWithAggregatesInput = {
    AND?: RoleScalarWhereWithAggregatesInput | RoleScalarWhereWithAggregatesInput[]
    OR?: RoleScalarWhereWithAggregatesInput[]
    NOT?: RoleScalarWhereWithAggregatesInput | RoleScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Role"> | string
    name?: StringWithAggregatesFilter<"Role"> | string
    code?: StringWithAggregatesFilter<"Role"> | string
    is_active?: BoolWithAggregatesFilter<"Role"> | boolean
    created_at?: DateTimeWithAggregatesFilter<"Role"> | Date | string
    updated_at?: DateTimeWithAggregatesFilter<"Role"> | Date | string
  }

  export type UserWhereInput = {
    AND?: UserWhereInput | UserWhereInput[]
    OR?: UserWhereInput[]
    NOT?: UserWhereInput | UserWhereInput[]
    id?: StringFilter<"User"> | string
    username?: StringFilter<"User"> | string
    address?: StringNullableFilter<"User"> | string | null
    email?: StringFilter<"User"> | string
    password_hash?: StringFilter<"User"> | string
    phone_number?: StringNullableFilter<"User"> | string | null
    profile_picture?: StringNullableFilter<"User"> | string | null
    status?: EnumStatusUserNameFilter<"User"> | $Enums.StatusUserName
    is_verified?: BoolFilter<"User"> | boolean
    role_id?: StringFilter<"User"> | string
    created_at?: DateTimeFilter<"User"> | Date | string
    updated_at?: DateTimeFilter<"User"> | Date | string
    deleted_at?: DateTimeNullableFilter<"User"> | Date | string | null
    chat_reminder_details?: ChatReminderHistoryDetailListRelationFilter
    chat_sub_reminder_histories?: ChatSubReminderHistoryListRelationFilter
    google_meet_credential?: XOR<GoogleMeetCredentialNullableScalarRelationFilter, GoogleMeetCredentialWhereInput> | null
    google_meet_sessions?: GoogleMeetSessionListRelationFilter
    meetwise_documents?: MeetWiseListRelationFilter
    notifications?: NotificationListRelationFilter
    reminders?: ReminderListRelationFilter
    assigned_follow_ups?: FollowUpListRelationFilter
    created_follow_ups?: FollowUpListRelationFilter
    role?: XOR<RoleScalarRelationFilter, RoleWhereInput>
  }

  export type UserOrderByWithRelationInput = {
    id?: SortOrder
    username?: SortOrder
    address?: SortOrderInput | SortOrder
    email?: SortOrder
    password_hash?: SortOrder
    phone_number?: SortOrderInput | SortOrder
    profile_picture?: SortOrderInput | SortOrder
    status?: SortOrder
    is_verified?: SortOrder
    role_id?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
    deleted_at?: SortOrderInput | SortOrder
    chat_reminder_details?: ChatReminderHistoryDetailOrderByRelationAggregateInput
    chat_sub_reminder_histories?: ChatSubReminderHistoryOrderByRelationAggregateInput
    google_meet_credential?: GoogleMeetCredentialOrderByWithRelationInput
    google_meet_sessions?: GoogleMeetSessionOrderByRelationAggregateInput
    meetwise_documents?: MeetWiseOrderByRelationAggregateInput
    notifications?: NotificationOrderByRelationAggregateInput
    reminders?: ReminderOrderByRelationAggregateInput
    assigned_follow_ups?: FollowUpOrderByRelationAggregateInput
    created_follow_ups?: FollowUpOrderByRelationAggregateInput
    role?: RoleOrderByWithRelationInput
  }

  export type UserWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    username?: string
    email?: string
    AND?: UserWhereInput | UserWhereInput[]
    OR?: UserWhereInput[]
    NOT?: UserWhereInput | UserWhereInput[]
    address?: StringNullableFilter<"User"> | string | null
    password_hash?: StringFilter<"User"> | string
    phone_number?: StringNullableFilter<"User"> | string | null
    profile_picture?: StringNullableFilter<"User"> | string | null
    status?: EnumStatusUserNameFilter<"User"> | $Enums.StatusUserName
    is_verified?: BoolFilter<"User"> | boolean
    role_id?: StringFilter<"User"> | string
    created_at?: DateTimeFilter<"User"> | Date | string
    updated_at?: DateTimeFilter<"User"> | Date | string
    deleted_at?: DateTimeNullableFilter<"User"> | Date | string | null
    chat_reminder_details?: ChatReminderHistoryDetailListRelationFilter
    chat_sub_reminder_histories?: ChatSubReminderHistoryListRelationFilter
    google_meet_credential?: XOR<GoogleMeetCredentialNullableScalarRelationFilter, GoogleMeetCredentialWhereInput> | null
    google_meet_sessions?: GoogleMeetSessionListRelationFilter
    meetwise_documents?: MeetWiseListRelationFilter
    notifications?: NotificationListRelationFilter
    reminders?: ReminderListRelationFilter
    assigned_follow_ups?: FollowUpListRelationFilter
    created_follow_ups?: FollowUpListRelationFilter
    role?: XOR<RoleScalarRelationFilter, RoleWhereInput>
  }, "id" | "username" | "email">

  export type UserOrderByWithAggregationInput = {
    id?: SortOrder
    username?: SortOrder
    address?: SortOrderInput | SortOrder
    email?: SortOrder
    password_hash?: SortOrder
    phone_number?: SortOrderInput | SortOrder
    profile_picture?: SortOrderInput | SortOrder
    status?: SortOrder
    is_verified?: SortOrder
    role_id?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
    deleted_at?: SortOrderInput | SortOrder
    _count?: UserCountOrderByAggregateInput
    _max?: UserMaxOrderByAggregateInput
    _min?: UserMinOrderByAggregateInput
  }

  export type UserScalarWhereWithAggregatesInput = {
    AND?: UserScalarWhereWithAggregatesInput | UserScalarWhereWithAggregatesInput[]
    OR?: UserScalarWhereWithAggregatesInput[]
    NOT?: UserScalarWhereWithAggregatesInput | UserScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"User"> | string
    username?: StringWithAggregatesFilter<"User"> | string
    address?: StringNullableWithAggregatesFilter<"User"> | string | null
    email?: StringWithAggregatesFilter<"User"> | string
    password_hash?: StringWithAggregatesFilter<"User"> | string
    phone_number?: StringNullableWithAggregatesFilter<"User"> | string | null
    profile_picture?: StringNullableWithAggregatesFilter<"User"> | string | null
    status?: EnumStatusUserNameWithAggregatesFilter<"User"> | $Enums.StatusUserName
    is_verified?: BoolWithAggregatesFilter<"User"> | boolean
    role_id?: StringWithAggregatesFilter<"User"> | string
    created_at?: DateTimeWithAggregatesFilter<"User"> | Date | string
    updated_at?: DateTimeWithAggregatesFilter<"User"> | Date | string
    deleted_at?: DateTimeNullableWithAggregatesFilter<"User"> | Date | string | null
  }

  export type GoogleMeetCredentialWhereInput = {
    AND?: GoogleMeetCredentialWhereInput | GoogleMeetCredentialWhereInput[]
    OR?: GoogleMeetCredentialWhereInput[]
    NOT?: GoogleMeetCredentialWhereInput | GoogleMeetCredentialWhereInput[]
    id?: StringFilter<"GoogleMeetCredential"> | string
    user_id?: StringFilter<"GoogleMeetCredential"> | string
    encrypted_tokens?: StringNullableFilter<"GoogleMeetCredential"> | string | null
    oauth_state_hash?: StringNullableFilter<"GoogleMeetCredential"> | string | null
    oauth_state_expires_at?: DateTimeNullableFilter<"GoogleMeetCredential"> | Date | string | null
    created_at?: DateTimeFilter<"GoogleMeetCredential"> | Date | string
    updated_at?: DateTimeFilter<"GoogleMeetCredential"> | Date | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
  }

  export type GoogleMeetCredentialOrderByWithRelationInput = {
    id?: SortOrder
    user_id?: SortOrder
    encrypted_tokens?: SortOrderInput | SortOrder
    oauth_state_hash?: SortOrderInput | SortOrder
    oauth_state_expires_at?: SortOrderInput | SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
    user?: UserOrderByWithRelationInput
  }

  export type GoogleMeetCredentialWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    user_id?: string
    oauth_state_hash?: string
    AND?: GoogleMeetCredentialWhereInput | GoogleMeetCredentialWhereInput[]
    OR?: GoogleMeetCredentialWhereInput[]
    NOT?: GoogleMeetCredentialWhereInput | GoogleMeetCredentialWhereInput[]
    encrypted_tokens?: StringNullableFilter<"GoogleMeetCredential"> | string | null
    oauth_state_expires_at?: DateTimeNullableFilter<"GoogleMeetCredential"> | Date | string | null
    created_at?: DateTimeFilter<"GoogleMeetCredential"> | Date | string
    updated_at?: DateTimeFilter<"GoogleMeetCredential"> | Date | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
  }, "id" | "user_id" | "oauth_state_hash">

  export type GoogleMeetCredentialOrderByWithAggregationInput = {
    id?: SortOrder
    user_id?: SortOrder
    encrypted_tokens?: SortOrderInput | SortOrder
    oauth_state_hash?: SortOrderInput | SortOrder
    oauth_state_expires_at?: SortOrderInput | SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
    _count?: GoogleMeetCredentialCountOrderByAggregateInput
    _max?: GoogleMeetCredentialMaxOrderByAggregateInput
    _min?: GoogleMeetCredentialMinOrderByAggregateInput
  }

  export type GoogleMeetCredentialScalarWhereWithAggregatesInput = {
    AND?: GoogleMeetCredentialScalarWhereWithAggregatesInput | GoogleMeetCredentialScalarWhereWithAggregatesInput[]
    OR?: GoogleMeetCredentialScalarWhereWithAggregatesInput[]
    NOT?: GoogleMeetCredentialScalarWhereWithAggregatesInput | GoogleMeetCredentialScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"GoogleMeetCredential"> | string
    user_id?: StringWithAggregatesFilter<"GoogleMeetCredential"> | string
    encrypted_tokens?: StringNullableWithAggregatesFilter<"GoogleMeetCredential"> | string | null
    oauth_state_hash?: StringNullableWithAggregatesFilter<"GoogleMeetCredential"> | string | null
    oauth_state_expires_at?: DateTimeNullableWithAggregatesFilter<"GoogleMeetCredential"> | Date | string | null
    created_at?: DateTimeWithAggregatesFilter<"GoogleMeetCredential"> | Date | string
    updated_at?: DateTimeWithAggregatesFilter<"GoogleMeetCredential"> | Date | string
  }

  export type GoogleMeetSessionWhereInput = {
    AND?: GoogleMeetSessionWhereInput | GoogleMeetSessionWhereInput[]
    OR?: GoogleMeetSessionWhereInput[]
    NOT?: GoogleMeetSessionWhereInput | GoogleMeetSessionWhereInput[]
    id?: StringFilter<"GoogleMeetSession"> | string
    user_id?: StringFilter<"GoogleMeetSession"> | string
    space_name?: StringFilter<"GoogleMeetSession"> | string
    meeting_uri?: StringFilter<"GoogleMeetSession"> | string
    meeting_code?: StringNullableFilter<"GoogleMeetSession"> | string | null
    title?: StringFilter<"GoogleMeetSession"> | string
    created_at?: DateTimeFilter<"GoogleMeetSession"> | Date | string
    updated_at?: DateTimeFilter<"GoogleMeetSession"> | Date | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
  }

  export type GoogleMeetSessionOrderByWithRelationInput = {
    id?: SortOrder
    user_id?: SortOrder
    space_name?: SortOrder
    meeting_uri?: SortOrder
    meeting_code?: SortOrderInput | SortOrder
    title?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
    user?: UserOrderByWithRelationInput
  }

  export type GoogleMeetSessionWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    space_name?: string
    AND?: GoogleMeetSessionWhereInput | GoogleMeetSessionWhereInput[]
    OR?: GoogleMeetSessionWhereInput[]
    NOT?: GoogleMeetSessionWhereInput | GoogleMeetSessionWhereInput[]
    user_id?: StringFilter<"GoogleMeetSession"> | string
    meeting_uri?: StringFilter<"GoogleMeetSession"> | string
    meeting_code?: StringNullableFilter<"GoogleMeetSession"> | string | null
    title?: StringFilter<"GoogleMeetSession"> | string
    created_at?: DateTimeFilter<"GoogleMeetSession"> | Date | string
    updated_at?: DateTimeFilter<"GoogleMeetSession"> | Date | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
  }, "id" | "space_name">

  export type GoogleMeetSessionOrderByWithAggregationInput = {
    id?: SortOrder
    user_id?: SortOrder
    space_name?: SortOrder
    meeting_uri?: SortOrder
    meeting_code?: SortOrderInput | SortOrder
    title?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
    _count?: GoogleMeetSessionCountOrderByAggregateInput
    _max?: GoogleMeetSessionMaxOrderByAggregateInput
    _min?: GoogleMeetSessionMinOrderByAggregateInput
  }

  export type GoogleMeetSessionScalarWhereWithAggregatesInput = {
    AND?: GoogleMeetSessionScalarWhereWithAggregatesInput | GoogleMeetSessionScalarWhereWithAggregatesInput[]
    OR?: GoogleMeetSessionScalarWhereWithAggregatesInput[]
    NOT?: GoogleMeetSessionScalarWhereWithAggregatesInput | GoogleMeetSessionScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"GoogleMeetSession"> | string
    user_id?: StringWithAggregatesFilter<"GoogleMeetSession"> | string
    space_name?: StringWithAggregatesFilter<"GoogleMeetSession"> | string
    meeting_uri?: StringWithAggregatesFilter<"GoogleMeetSession"> | string
    meeting_code?: StringNullableWithAggregatesFilter<"GoogleMeetSession"> | string | null
    title?: StringWithAggregatesFilter<"GoogleMeetSession"> | string
    created_at?: DateTimeWithAggregatesFilter<"GoogleMeetSession"> | Date | string
    updated_at?: DateTimeWithAggregatesFilter<"GoogleMeetSession"> | Date | string
  }

  export type MeetWiseWhereInput = {
    AND?: MeetWiseWhereInput | MeetWiseWhereInput[]
    OR?: MeetWiseWhereInput[]
    NOT?: MeetWiseWhereInput | MeetWiseWhereInput[]
    id?: StringFilter<"MeetWise"> | string
    name_document?: StringFilter<"MeetWise"> | string
    author_id?: StringFilter<"MeetWise"> | string
    text?: StringNullableFilter<"MeetWise"> | string | null
    pdf_path?: StringNullableFilter<"MeetWise"> | string | null
    is_deleted?: BoolFilter<"MeetWise"> | boolean
    created_at?: DateTimeFilter<"MeetWise"> | Date | string
    updated_at?: DateTimeFilter<"MeetWise"> | Date | string
    deleted_at?: DateTimeNullableFilter<"MeetWise"> | Date | string | null
    document_histories?: DocumentHistoryListRelationFilter
    author?: XOR<UserScalarRelationFilter, UserWhereInput>
  }

  export type MeetWiseOrderByWithRelationInput = {
    id?: SortOrder
    name_document?: SortOrder
    author_id?: SortOrder
    text?: SortOrderInput | SortOrder
    pdf_path?: SortOrderInput | SortOrder
    is_deleted?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
    deleted_at?: SortOrderInput | SortOrder
    document_histories?: DocumentHistoryOrderByRelationAggregateInput
    author?: UserOrderByWithRelationInput
  }

  export type MeetWiseWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: MeetWiseWhereInput | MeetWiseWhereInput[]
    OR?: MeetWiseWhereInput[]
    NOT?: MeetWiseWhereInput | MeetWiseWhereInput[]
    name_document?: StringFilter<"MeetWise"> | string
    author_id?: StringFilter<"MeetWise"> | string
    text?: StringNullableFilter<"MeetWise"> | string | null
    pdf_path?: StringNullableFilter<"MeetWise"> | string | null
    is_deleted?: BoolFilter<"MeetWise"> | boolean
    created_at?: DateTimeFilter<"MeetWise"> | Date | string
    updated_at?: DateTimeFilter<"MeetWise"> | Date | string
    deleted_at?: DateTimeNullableFilter<"MeetWise"> | Date | string | null
    document_histories?: DocumentHistoryListRelationFilter
    author?: XOR<UserScalarRelationFilter, UserWhereInput>
  }, "id">

  export type MeetWiseOrderByWithAggregationInput = {
    id?: SortOrder
    name_document?: SortOrder
    author_id?: SortOrder
    text?: SortOrderInput | SortOrder
    pdf_path?: SortOrderInput | SortOrder
    is_deleted?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
    deleted_at?: SortOrderInput | SortOrder
    _count?: MeetWiseCountOrderByAggregateInput
    _max?: MeetWiseMaxOrderByAggregateInput
    _min?: MeetWiseMinOrderByAggregateInput
  }

  export type MeetWiseScalarWhereWithAggregatesInput = {
    AND?: MeetWiseScalarWhereWithAggregatesInput | MeetWiseScalarWhereWithAggregatesInput[]
    OR?: MeetWiseScalarWhereWithAggregatesInput[]
    NOT?: MeetWiseScalarWhereWithAggregatesInput | MeetWiseScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"MeetWise"> | string
    name_document?: StringWithAggregatesFilter<"MeetWise"> | string
    author_id?: StringWithAggregatesFilter<"MeetWise"> | string
    text?: StringNullableWithAggregatesFilter<"MeetWise"> | string | null
    pdf_path?: StringNullableWithAggregatesFilter<"MeetWise"> | string | null
    is_deleted?: BoolWithAggregatesFilter<"MeetWise"> | boolean
    created_at?: DateTimeWithAggregatesFilter<"MeetWise"> | Date | string
    updated_at?: DateTimeWithAggregatesFilter<"MeetWise"> | Date | string
    deleted_at?: DateTimeNullableWithAggregatesFilter<"MeetWise"> | Date | string | null
  }

  export type DocumentHistoryWhereInput = {
    AND?: DocumentHistoryWhereInput | DocumentHistoryWhereInput[]
    OR?: DocumentHistoryWhereInput[]
    NOT?: DocumentHistoryWhereInput | DocumentHistoryWhereInput[]
    id?: StringFilter<"DocumentHistory"> | string
    document_id?: StringFilter<"DocumentHistory"> | string
    text?: StringNullableFilter<"DocumentHistory"> | string | null
    is_deleted?: BoolFilter<"DocumentHistory"> | boolean
    created_at?: DateTimeFilter<"DocumentHistory"> | Date | string
    updated_at?: DateTimeFilter<"DocumentHistory"> | Date | string
    deleted_at?: DateTimeNullableFilter<"DocumentHistory"> | Date | string | null
    document?: XOR<MeetWiseScalarRelationFilter, MeetWiseWhereInput>
  }

  export type DocumentHistoryOrderByWithRelationInput = {
    id?: SortOrder
    document_id?: SortOrder
    text?: SortOrderInput | SortOrder
    is_deleted?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
    deleted_at?: SortOrderInput | SortOrder
    document?: MeetWiseOrderByWithRelationInput
  }

  export type DocumentHistoryWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: DocumentHistoryWhereInput | DocumentHistoryWhereInput[]
    OR?: DocumentHistoryWhereInput[]
    NOT?: DocumentHistoryWhereInput | DocumentHistoryWhereInput[]
    document_id?: StringFilter<"DocumentHistory"> | string
    text?: StringNullableFilter<"DocumentHistory"> | string | null
    is_deleted?: BoolFilter<"DocumentHistory"> | boolean
    created_at?: DateTimeFilter<"DocumentHistory"> | Date | string
    updated_at?: DateTimeFilter<"DocumentHistory"> | Date | string
    deleted_at?: DateTimeNullableFilter<"DocumentHistory"> | Date | string | null
    document?: XOR<MeetWiseScalarRelationFilter, MeetWiseWhereInput>
  }, "id">

  export type DocumentHistoryOrderByWithAggregationInput = {
    id?: SortOrder
    document_id?: SortOrder
    text?: SortOrderInput | SortOrder
    is_deleted?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
    deleted_at?: SortOrderInput | SortOrder
    _count?: DocumentHistoryCountOrderByAggregateInput
    _max?: DocumentHistoryMaxOrderByAggregateInput
    _min?: DocumentHistoryMinOrderByAggregateInput
  }

  export type DocumentHistoryScalarWhereWithAggregatesInput = {
    AND?: DocumentHistoryScalarWhereWithAggregatesInput | DocumentHistoryScalarWhereWithAggregatesInput[]
    OR?: DocumentHistoryScalarWhereWithAggregatesInput[]
    NOT?: DocumentHistoryScalarWhereWithAggregatesInput | DocumentHistoryScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"DocumentHistory"> | string
    document_id?: StringWithAggregatesFilter<"DocumentHistory"> | string
    text?: StringNullableWithAggregatesFilter<"DocumentHistory"> | string | null
    is_deleted?: BoolWithAggregatesFilter<"DocumentHistory"> | boolean
    created_at?: DateTimeWithAggregatesFilter<"DocumentHistory"> | Date | string
    updated_at?: DateTimeWithAggregatesFilter<"DocumentHistory"> | Date | string
    deleted_at?: DateTimeNullableWithAggregatesFilter<"DocumentHistory"> | Date | string | null
  }

  export type NotificationWhereInput = {
    AND?: NotificationWhereInput | NotificationWhereInput[]
    OR?: NotificationWhereInput[]
    NOT?: NotificationWhereInput | NotificationWhereInput[]
    id?: StringFilter<"Notification"> | string
    title?: StringFilter<"Notification"> | string
    message?: StringFilter<"Notification"> | string
    type?: EnumNotificationTypeNameFilter<"Notification"> | $Enums.NotificationTypeName
    user_id?: StringFilter<"Notification"> | string
    is_read?: BoolFilter<"Notification"> | boolean
    is_deleted?: BoolFilter<"Notification"> | boolean
    created_at?: DateTimeFilter<"Notification"> | Date | string
    updated_at?: DateTimeFilter<"Notification"> | Date | string
    deleted_at?: DateTimeNullableFilter<"Notification"> | Date | string | null
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
  }

  export type NotificationOrderByWithRelationInput = {
    id?: SortOrder
    title?: SortOrder
    message?: SortOrder
    type?: SortOrder
    user_id?: SortOrder
    is_read?: SortOrder
    is_deleted?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
    deleted_at?: SortOrderInput | SortOrder
    user?: UserOrderByWithRelationInput
  }

  export type NotificationWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: NotificationWhereInput | NotificationWhereInput[]
    OR?: NotificationWhereInput[]
    NOT?: NotificationWhereInput | NotificationWhereInput[]
    title?: StringFilter<"Notification"> | string
    message?: StringFilter<"Notification"> | string
    type?: EnumNotificationTypeNameFilter<"Notification"> | $Enums.NotificationTypeName
    user_id?: StringFilter<"Notification"> | string
    is_read?: BoolFilter<"Notification"> | boolean
    is_deleted?: BoolFilter<"Notification"> | boolean
    created_at?: DateTimeFilter<"Notification"> | Date | string
    updated_at?: DateTimeFilter<"Notification"> | Date | string
    deleted_at?: DateTimeNullableFilter<"Notification"> | Date | string | null
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
  }, "id">

  export type NotificationOrderByWithAggregationInput = {
    id?: SortOrder
    title?: SortOrder
    message?: SortOrder
    type?: SortOrder
    user_id?: SortOrder
    is_read?: SortOrder
    is_deleted?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
    deleted_at?: SortOrderInput | SortOrder
    _count?: NotificationCountOrderByAggregateInput
    _max?: NotificationMaxOrderByAggregateInput
    _min?: NotificationMinOrderByAggregateInput
  }

  export type NotificationScalarWhereWithAggregatesInput = {
    AND?: NotificationScalarWhereWithAggregatesInput | NotificationScalarWhereWithAggregatesInput[]
    OR?: NotificationScalarWhereWithAggregatesInput[]
    NOT?: NotificationScalarWhereWithAggregatesInput | NotificationScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Notification"> | string
    title?: StringWithAggregatesFilter<"Notification"> | string
    message?: StringWithAggregatesFilter<"Notification"> | string
    type?: EnumNotificationTypeNameWithAggregatesFilter<"Notification"> | $Enums.NotificationTypeName
    user_id?: StringWithAggregatesFilter<"Notification"> | string
    is_read?: BoolWithAggregatesFilter<"Notification"> | boolean
    is_deleted?: BoolWithAggregatesFilter<"Notification"> | boolean
    created_at?: DateTimeWithAggregatesFilter<"Notification"> | Date | string
    updated_at?: DateTimeWithAggregatesFilter<"Notification"> | Date | string
    deleted_at?: DateTimeNullableWithAggregatesFilter<"Notification"> | Date | string | null
  }

  export type ReminderWhereInput = {
    AND?: ReminderWhereInput | ReminderWhereInput[]
    OR?: ReminderWhereInput[]
    NOT?: ReminderWhereInput | ReminderWhereInput[]
    id?: StringFilter<"Reminder"> | string
    title?: StringFilter<"Reminder"> | string
    timeline_activity?: DateTimeFilter<"Reminder"> | Date | string
    type?: EnumReminderTypeNameFilter<"Reminder"> | $Enums.ReminderTypeName
    user_id?: StringFilter<"Reminder"> | string
    is_deleted?: BoolFilter<"Reminder"> | boolean
    created_at?: DateTimeFilter<"Reminder"> | Date | string
    updated_at?: DateTimeFilter<"Reminder"> | Date | string
    deleted_at?: DateTimeNullableFilter<"Reminder"> | Date | string | null
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
  }

  export type ReminderOrderByWithRelationInput = {
    id?: SortOrder
    title?: SortOrder
    timeline_activity?: SortOrder
    type?: SortOrder
    user_id?: SortOrder
    is_deleted?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
    deleted_at?: SortOrderInput | SortOrder
    user?: UserOrderByWithRelationInput
  }

  export type ReminderWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: ReminderWhereInput | ReminderWhereInput[]
    OR?: ReminderWhereInput[]
    NOT?: ReminderWhereInput | ReminderWhereInput[]
    title?: StringFilter<"Reminder"> | string
    timeline_activity?: DateTimeFilter<"Reminder"> | Date | string
    type?: EnumReminderTypeNameFilter<"Reminder"> | $Enums.ReminderTypeName
    user_id?: StringFilter<"Reminder"> | string
    is_deleted?: BoolFilter<"Reminder"> | boolean
    created_at?: DateTimeFilter<"Reminder"> | Date | string
    updated_at?: DateTimeFilter<"Reminder"> | Date | string
    deleted_at?: DateTimeNullableFilter<"Reminder"> | Date | string | null
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
  }, "id">

  export type ReminderOrderByWithAggregationInput = {
    id?: SortOrder
    title?: SortOrder
    timeline_activity?: SortOrder
    type?: SortOrder
    user_id?: SortOrder
    is_deleted?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
    deleted_at?: SortOrderInput | SortOrder
    _count?: ReminderCountOrderByAggregateInput
    _max?: ReminderMaxOrderByAggregateInput
    _min?: ReminderMinOrderByAggregateInput
  }

  export type ReminderScalarWhereWithAggregatesInput = {
    AND?: ReminderScalarWhereWithAggregatesInput | ReminderScalarWhereWithAggregatesInput[]
    OR?: ReminderScalarWhereWithAggregatesInput[]
    NOT?: ReminderScalarWhereWithAggregatesInput | ReminderScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Reminder"> | string
    title?: StringWithAggregatesFilter<"Reminder"> | string
    timeline_activity?: DateTimeWithAggregatesFilter<"Reminder"> | Date | string
    type?: EnumReminderTypeNameWithAggregatesFilter<"Reminder"> | $Enums.ReminderTypeName
    user_id?: StringWithAggregatesFilter<"Reminder"> | string
    is_deleted?: BoolWithAggregatesFilter<"Reminder"> | boolean
    created_at?: DateTimeWithAggregatesFilter<"Reminder"> | Date | string
    updated_at?: DateTimeWithAggregatesFilter<"Reminder"> | Date | string
    deleted_at?: DateTimeNullableWithAggregatesFilter<"Reminder"> | Date | string | null
  }

  export type FollowUpWhereInput = {
    AND?: FollowUpWhereInput | FollowUpWhereInput[]
    OR?: FollowUpWhereInput[]
    NOT?: FollowUpWhereInput | FollowUpWhereInput[]
    id?: StringFilter<"FollowUp"> | string
    title?: StringFilter<"FollowUp"> | string
    meeting_title?: StringNullableFilter<"FollowUp"> | string | null
    description?: StringNullableFilter<"FollowUp"> | string | null
    priority?: EnumFollowUpPriorityNameFilter<"FollowUp"> | $Enums.FollowUpPriorityName
    status?: EnumFollowUpStatusNameFilter<"FollowUp"> | $Enums.FollowUpStatusName
    due_date?: DateTimeNullableFilter<"FollowUp"> | Date | string | null
    assignee_id?: StringNullableFilter<"FollowUp"> | string | null
    created_by_id?: StringFilter<"FollowUp"> | string
    is_deleted?: BoolFilter<"FollowUp"> | boolean
    deleted_at?: DateTimeNullableFilter<"FollowUp"> | Date | string | null
    created_at?: DateTimeFilter<"FollowUp"> | Date | string
    updated_at?: DateTimeFilter<"FollowUp"> | Date | string
    assignee?: XOR<UserNullableScalarRelationFilter, UserWhereInput> | null
    created_by?: XOR<UserScalarRelationFilter, UserWhereInput>
    tasks?: TaskListRelationFilter
  }

  export type FollowUpOrderByWithRelationInput = {
    id?: SortOrder
    title?: SortOrder
    meeting_title?: SortOrderInput | SortOrder
    description?: SortOrderInput | SortOrder
    priority?: SortOrder
    status?: SortOrder
    due_date?: SortOrderInput | SortOrder
    assignee_id?: SortOrderInput | SortOrder
    created_by_id?: SortOrder
    is_deleted?: SortOrder
    deleted_at?: SortOrderInput | SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
    assignee?: UserOrderByWithRelationInput
    created_by?: UserOrderByWithRelationInput
    tasks?: TaskOrderByRelationAggregateInput
  }

  export type FollowUpWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: FollowUpWhereInput | FollowUpWhereInput[]
    OR?: FollowUpWhereInput[]
    NOT?: FollowUpWhereInput | FollowUpWhereInput[]
    title?: StringFilter<"FollowUp"> | string
    meeting_title?: StringNullableFilter<"FollowUp"> | string | null
    description?: StringNullableFilter<"FollowUp"> | string | null
    priority?: EnumFollowUpPriorityNameFilter<"FollowUp"> | $Enums.FollowUpPriorityName
    status?: EnumFollowUpStatusNameFilter<"FollowUp"> | $Enums.FollowUpStatusName
    due_date?: DateTimeNullableFilter<"FollowUp"> | Date | string | null
    assignee_id?: StringNullableFilter<"FollowUp"> | string | null
    created_by_id?: StringFilter<"FollowUp"> | string
    is_deleted?: BoolFilter<"FollowUp"> | boolean
    deleted_at?: DateTimeNullableFilter<"FollowUp"> | Date | string | null
    created_at?: DateTimeFilter<"FollowUp"> | Date | string
    updated_at?: DateTimeFilter<"FollowUp"> | Date | string
    assignee?: XOR<UserNullableScalarRelationFilter, UserWhereInput> | null
    created_by?: XOR<UserScalarRelationFilter, UserWhereInput>
    tasks?: TaskListRelationFilter
  }, "id">

  export type FollowUpOrderByWithAggregationInput = {
    id?: SortOrder
    title?: SortOrder
    meeting_title?: SortOrderInput | SortOrder
    description?: SortOrderInput | SortOrder
    priority?: SortOrder
    status?: SortOrder
    due_date?: SortOrderInput | SortOrder
    assignee_id?: SortOrderInput | SortOrder
    created_by_id?: SortOrder
    is_deleted?: SortOrder
    deleted_at?: SortOrderInput | SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
    _count?: FollowUpCountOrderByAggregateInput
    _max?: FollowUpMaxOrderByAggregateInput
    _min?: FollowUpMinOrderByAggregateInput
  }

  export type FollowUpScalarWhereWithAggregatesInput = {
    AND?: FollowUpScalarWhereWithAggregatesInput | FollowUpScalarWhereWithAggregatesInput[]
    OR?: FollowUpScalarWhereWithAggregatesInput[]
    NOT?: FollowUpScalarWhereWithAggregatesInput | FollowUpScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"FollowUp"> | string
    title?: StringWithAggregatesFilter<"FollowUp"> | string
    meeting_title?: StringNullableWithAggregatesFilter<"FollowUp"> | string | null
    description?: StringNullableWithAggregatesFilter<"FollowUp"> | string | null
    priority?: EnumFollowUpPriorityNameWithAggregatesFilter<"FollowUp"> | $Enums.FollowUpPriorityName
    status?: EnumFollowUpStatusNameWithAggregatesFilter<"FollowUp"> | $Enums.FollowUpStatusName
    due_date?: DateTimeNullableWithAggregatesFilter<"FollowUp"> | Date | string | null
    assignee_id?: StringNullableWithAggregatesFilter<"FollowUp"> | string | null
    created_by_id?: StringWithAggregatesFilter<"FollowUp"> | string
    is_deleted?: BoolWithAggregatesFilter<"FollowUp"> | boolean
    deleted_at?: DateTimeNullableWithAggregatesFilter<"FollowUp"> | Date | string | null
    created_at?: DateTimeWithAggregatesFilter<"FollowUp"> | Date | string
    updated_at?: DateTimeWithAggregatesFilter<"FollowUp"> | Date | string
  }

  export type TaskWhereInput = {
    AND?: TaskWhereInput | TaskWhereInput[]
    OR?: TaskWhereInput[]
    NOT?: TaskWhereInput | TaskWhereInput[]
    id?: StringFilter<"Task"> | string
    follow_up_id?: StringFilter<"Task"> | string
    title?: StringFilter<"Task"> | string
    description?: StringNullableFilter<"Task"> | string | null
    is_completed?: BoolFilter<"Task"> | boolean
    is_deleted?: BoolFilter<"Task"> | boolean
    deleted_at?: DateTimeNullableFilter<"Task"> | Date | string | null
    created_at?: DateTimeFilter<"Task"> | Date | string
    updated_at?: DateTimeFilter<"Task"> | Date | string
    follow_up?: XOR<FollowUpScalarRelationFilter, FollowUpWhereInput>
  }

  export type TaskOrderByWithRelationInput = {
    id?: SortOrder
    follow_up_id?: SortOrder
    title?: SortOrder
    description?: SortOrderInput | SortOrder
    is_completed?: SortOrder
    is_deleted?: SortOrder
    deleted_at?: SortOrderInput | SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
    follow_up?: FollowUpOrderByWithRelationInput
  }

  export type TaskWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: TaskWhereInput | TaskWhereInput[]
    OR?: TaskWhereInput[]
    NOT?: TaskWhereInput | TaskWhereInput[]
    follow_up_id?: StringFilter<"Task"> | string
    title?: StringFilter<"Task"> | string
    description?: StringNullableFilter<"Task"> | string | null
    is_completed?: BoolFilter<"Task"> | boolean
    is_deleted?: BoolFilter<"Task"> | boolean
    deleted_at?: DateTimeNullableFilter<"Task"> | Date | string | null
    created_at?: DateTimeFilter<"Task"> | Date | string
    updated_at?: DateTimeFilter<"Task"> | Date | string
    follow_up?: XOR<FollowUpScalarRelationFilter, FollowUpWhereInput>
  }, "id">

  export type TaskOrderByWithAggregationInput = {
    id?: SortOrder
    follow_up_id?: SortOrder
    title?: SortOrder
    description?: SortOrderInput | SortOrder
    is_completed?: SortOrder
    is_deleted?: SortOrder
    deleted_at?: SortOrderInput | SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
    _count?: TaskCountOrderByAggregateInput
    _max?: TaskMaxOrderByAggregateInput
    _min?: TaskMinOrderByAggregateInput
  }

  export type TaskScalarWhereWithAggregatesInput = {
    AND?: TaskScalarWhereWithAggregatesInput | TaskScalarWhereWithAggregatesInput[]
    OR?: TaskScalarWhereWithAggregatesInput[]
    NOT?: TaskScalarWhereWithAggregatesInput | TaskScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Task"> | string
    follow_up_id?: StringWithAggregatesFilter<"Task"> | string
    title?: StringWithAggregatesFilter<"Task"> | string
    description?: StringNullableWithAggregatesFilter<"Task"> | string | null
    is_completed?: BoolWithAggregatesFilter<"Task"> | boolean
    is_deleted?: BoolWithAggregatesFilter<"Task"> | boolean
    deleted_at?: DateTimeNullableWithAggregatesFilter<"Task"> | Date | string | null
    created_at?: DateTimeWithAggregatesFilter<"Task"> | Date | string
    updated_at?: DateTimeWithAggregatesFilter<"Task"> | Date | string
  }

  export type ChatSubReminderHistoryWhereInput = {
    AND?: ChatSubReminderHistoryWhereInput | ChatSubReminderHistoryWhereInput[]
    OR?: ChatSubReminderHistoryWhereInput[]
    NOT?: ChatSubReminderHistoryWhereInput | ChatSubReminderHistoryWhereInput[]
    id?: StringFilter<"ChatSubReminderHistory"> | string
    title?: StringFilter<"ChatSubReminderHistory"> | string
    user_id?: StringFilter<"ChatSubReminderHistory"> | string
    created_at?: DateTimeFilter<"ChatSubReminderHistory"> | Date | string
    updated_at?: DateTimeFilter<"ChatSubReminderHistory"> | Date | string
    deleted_at?: DateTimeNullableFilter<"ChatSubReminderHistory"> | Date | string | null
    details?: ChatReminderHistoryDetailListRelationFilter
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
  }

  export type ChatSubReminderHistoryOrderByWithRelationInput = {
    id?: SortOrder
    title?: SortOrder
    user_id?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
    deleted_at?: SortOrderInput | SortOrder
    details?: ChatReminderHistoryDetailOrderByRelationAggregateInput
    user?: UserOrderByWithRelationInput
  }

  export type ChatSubReminderHistoryWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: ChatSubReminderHistoryWhereInput | ChatSubReminderHistoryWhereInput[]
    OR?: ChatSubReminderHistoryWhereInput[]
    NOT?: ChatSubReminderHistoryWhereInput | ChatSubReminderHistoryWhereInput[]
    title?: StringFilter<"ChatSubReminderHistory"> | string
    user_id?: StringFilter<"ChatSubReminderHistory"> | string
    created_at?: DateTimeFilter<"ChatSubReminderHistory"> | Date | string
    updated_at?: DateTimeFilter<"ChatSubReminderHistory"> | Date | string
    deleted_at?: DateTimeNullableFilter<"ChatSubReminderHistory"> | Date | string | null
    details?: ChatReminderHistoryDetailListRelationFilter
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
  }, "id">

  export type ChatSubReminderHistoryOrderByWithAggregationInput = {
    id?: SortOrder
    title?: SortOrder
    user_id?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
    deleted_at?: SortOrderInput | SortOrder
    _count?: ChatSubReminderHistoryCountOrderByAggregateInput
    _max?: ChatSubReminderHistoryMaxOrderByAggregateInput
    _min?: ChatSubReminderHistoryMinOrderByAggregateInput
  }

  export type ChatSubReminderHistoryScalarWhereWithAggregatesInput = {
    AND?: ChatSubReminderHistoryScalarWhereWithAggregatesInput | ChatSubReminderHistoryScalarWhereWithAggregatesInput[]
    OR?: ChatSubReminderHistoryScalarWhereWithAggregatesInput[]
    NOT?: ChatSubReminderHistoryScalarWhereWithAggregatesInput | ChatSubReminderHistoryScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"ChatSubReminderHistory"> | string
    title?: StringWithAggregatesFilter<"ChatSubReminderHistory"> | string
    user_id?: StringWithAggregatesFilter<"ChatSubReminderHistory"> | string
    created_at?: DateTimeWithAggregatesFilter<"ChatSubReminderHistory"> | Date | string
    updated_at?: DateTimeWithAggregatesFilter<"ChatSubReminderHistory"> | Date | string
    deleted_at?: DateTimeNullableWithAggregatesFilter<"ChatSubReminderHistory"> | Date | string | null
  }

  export type ChatReminderHistoryDetailWhereInput = {
    AND?: ChatReminderHistoryDetailWhereInput | ChatReminderHistoryDetailWhereInput[]
    OR?: ChatReminderHistoryDetailWhereInput[]
    NOT?: ChatReminderHistoryDetailWhereInput | ChatReminderHistoryDetailWhereInput[]
    id?: StringFilter<"ChatReminderHistoryDetail"> | string
    message?: StringFilter<"ChatReminderHistoryDetail"> | string
    message_length?: IntFilter<"ChatReminderHistoryDetail"> | number
    parent_chat_id?: StringFilter<"ChatReminderHistoryDetail"> | string
    user_id?: StringFilter<"ChatReminderHistoryDetail"> | string
    created_at?: DateTimeFilter<"ChatReminderHistoryDetail"> | Date | string
    parent_chat?: XOR<ChatSubReminderHistoryScalarRelationFilter, ChatSubReminderHistoryWhereInput>
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
  }

  export type ChatReminderHistoryDetailOrderByWithRelationInput = {
    id?: SortOrder
    message?: SortOrder
    message_length?: SortOrder
    parent_chat_id?: SortOrder
    user_id?: SortOrder
    created_at?: SortOrder
    parent_chat?: ChatSubReminderHistoryOrderByWithRelationInput
    user?: UserOrderByWithRelationInput
  }

  export type ChatReminderHistoryDetailWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: ChatReminderHistoryDetailWhereInput | ChatReminderHistoryDetailWhereInput[]
    OR?: ChatReminderHistoryDetailWhereInput[]
    NOT?: ChatReminderHistoryDetailWhereInput | ChatReminderHistoryDetailWhereInput[]
    message?: StringFilter<"ChatReminderHistoryDetail"> | string
    message_length?: IntFilter<"ChatReminderHistoryDetail"> | number
    parent_chat_id?: StringFilter<"ChatReminderHistoryDetail"> | string
    user_id?: StringFilter<"ChatReminderHistoryDetail"> | string
    created_at?: DateTimeFilter<"ChatReminderHistoryDetail"> | Date | string
    parent_chat?: XOR<ChatSubReminderHistoryScalarRelationFilter, ChatSubReminderHistoryWhereInput>
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
  }, "id">

  export type ChatReminderHistoryDetailOrderByWithAggregationInput = {
    id?: SortOrder
    message?: SortOrder
    message_length?: SortOrder
    parent_chat_id?: SortOrder
    user_id?: SortOrder
    created_at?: SortOrder
    _count?: ChatReminderHistoryDetailCountOrderByAggregateInput
    _avg?: ChatReminderHistoryDetailAvgOrderByAggregateInput
    _max?: ChatReminderHistoryDetailMaxOrderByAggregateInput
    _min?: ChatReminderHistoryDetailMinOrderByAggregateInput
    _sum?: ChatReminderHistoryDetailSumOrderByAggregateInput
  }

  export type ChatReminderHistoryDetailScalarWhereWithAggregatesInput = {
    AND?: ChatReminderHistoryDetailScalarWhereWithAggregatesInput | ChatReminderHistoryDetailScalarWhereWithAggregatesInput[]
    OR?: ChatReminderHistoryDetailScalarWhereWithAggregatesInput[]
    NOT?: ChatReminderHistoryDetailScalarWhereWithAggregatesInput | ChatReminderHistoryDetailScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"ChatReminderHistoryDetail"> | string
    message?: StringWithAggregatesFilter<"ChatReminderHistoryDetail"> | string
    message_length?: IntWithAggregatesFilter<"ChatReminderHistoryDetail"> | number
    parent_chat_id?: StringWithAggregatesFilter<"ChatReminderHistoryDetail"> | string
    user_id?: StringWithAggregatesFilter<"ChatReminderHistoryDetail"> | string
    created_at?: DateTimeWithAggregatesFilter<"ChatReminderHistoryDetail"> | Date | string
  }

  export type notification_fdWhereInput = {
    AND?: notification_fdWhereInput | notification_fdWhereInput[]
    OR?: notification_fdWhereInput[]
    NOT?: notification_fdWhereInput | notification_fdWhereInput[]
    email?: StringFilter<"notification_fd"> | string
    phone_number?: StringFilter<"notification_fd"> | string
    title?: StringNullableFilter<"notification_fd"> | string | null
    message?: StringNullableFilter<"notification_fd"> | string | null
    type?: EnumNotificationTypeNameNullableFilter<"notification_fd"> | $Enums.NotificationTypeName | null
    user_id?: IntFilter<"notification_fd"> | number
    is_deleted?: BoolFilter<"notification_fd"> | boolean
    created_at?: DateTimeFilter<"notification_fd"> | Date | string
    updated_at?: DateTimeFilter<"notification_fd"> | Date | string
    deleted_at?: DateTimeNullableFilter<"notification_fd"> | Date | string | null
  }

  export type notification_fdOrderByWithRelationInput = {
    email?: SortOrder
    phone_number?: SortOrder
    title?: SortOrderInput | SortOrder
    message?: SortOrderInput | SortOrder
    type?: SortOrderInput | SortOrder
    user_id?: SortOrder
    is_deleted?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
    deleted_at?: SortOrderInput | SortOrder
  }

  export type notification_fdWhereUniqueInput = Prisma.AtLeast<{
    user_id_created_at?: notification_fdUser_idCreated_atCompoundUniqueInput
    AND?: notification_fdWhereInput | notification_fdWhereInput[]
    OR?: notification_fdWhereInput[]
    NOT?: notification_fdWhereInput | notification_fdWhereInput[]
    email?: StringFilter<"notification_fd"> | string
    phone_number?: StringFilter<"notification_fd"> | string
    title?: StringNullableFilter<"notification_fd"> | string | null
    message?: StringNullableFilter<"notification_fd"> | string | null
    type?: EnumNotificationTypeNameNullableFilter<"notification_fd"> | $Enums.NotificationTypeName | null
    user_id?: IntFilter<"notification_fd"> | number
    is_deleted?: BoolFilter<"notification_fd"> | boolean
    created_at?: DateTimeFilter<"notification_fd"> | Date | string
    updated_at?: DateTimeFilter<"notification_fd"> | Date | string
    deleted_at?: DateTimeNullableFilter<"notification_fd"> | Date | string | null
  }, "user_id_created_at">

  export type notification_fdOrderByWithAggregationInput = {
    email?: SortOrder
    phone_number?: SortOrder
    title?: SortOrderInput | SortOrder
    message?: SortOrderInput | SortOrder
    type?: SortOrderInput | SortOrder
    user_id?: SortOrder
    is_deleted?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
    deleted_at?: SortOrderInput | SortOrder
    _count?: notification_fdCountOrderByAggregateInput
    _avg?: notification_fdAvgOrderByAggregateInput
    _max?: notification_fdMaxOrderByAggregateInput
    _min?: notification_fdMinOrderByAggregateInput
    _sum?: notification_fdSumOrderByAggregateInput
  }

  export type notification_fdScalarWhereWithAggregatesInput = {
    AND?: notification_fdScalarWhereWithAggregatesInput | notification_fdScalarWhereWithAggregatesInput[]
    OR?: notification_fdScalarWhereWithAggregatesInput[]
    NOT?: notification_fdScalarWhereWithAggregatesInput | notification_fdScalarWhereWithAggregatesInput[]
    email?: StringWithAggregatesFilter<"notification_fd"> | string
    phone_number?: StringWithAggregatesFilter<"notification_fd"> | string
    title?: StringNullableWithAggregatesFilter<"notification_fd"> | string | null
    message?: StringNullableWithAggregatesFilter<"notification_fd"> | string | null
    type?: EnumNotificationTypeNameNullableWithAggregatesFilter<"notification_fd"> | $Enums.NotificationTypeName | null
    user_id?: IntWithAggregatesFilter<"notification_fd"> | number
    is_deleted?: BoolWithAggregatesFilter<"notification_fd"> | boolean
    created_at?: DateTimeWithAggregatesFilter<"notification_fd"> | Date | string
    updated_at?: DateTimeWithAggregatesFilter<"notification_fd"> | Date | string
    deleted_at?: DateTimeNullableWithAggregatesFilter<"notification_fd"> | Date | string | null
  }

  export type RoleCreateInput = {
    id?: string
    name: string
    code: string
    is_active?: boolean
    created_at?: Date | string
    updated_at?: Date | string
    users?: UserCreateNestedManyWithoutRoleInput
  }

  export type RoleUncheckedCreateInput = {
    id?: string
    name: string
    code: string
    is_active?: boolean
    created_at?: Date | string
    updated_at?: Date | string
    users?: UserUncheckedCreateNestedManyWithoutRoleInput
  }

  export type RoleUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    is_active?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    users?: UserUpdateManyWithoutRoleNestedInput
  }

  export type RoleUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    is_active?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    users?: UserUncheckedUpdateManyWithoutRoleNestedInput
  }

  export type RoleCreateManyInput = {
    id?: string
    name: string
    code: string
    is_active?: boolean
    created_at?: Date | string
    updated_at?: Date | string
  }

  export type RoleUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    is_active?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RoleUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    is_active?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UserCreateInput = {
    id?: string
    username: string
    address?: string | null
    email: string
    password_hash: string
    phone_number?: string | null
    profile_picture?: string | null
    status?: $Enums.StatusUserName
    is_verified?: boolean
    created_at?: Date | string
    updated_at?: Date | string
    deleted_at?: Date | string | null
    chat_reminder_details?: ChatReminderHistoryDetailCreateNestedManyWithoutUserInput
    chat_sub_reminder_histories?: ChatSubReminderHistoryCreateNestedManyWithoutUserInput
    google_meet_credential?: GoogleMeetCredentialCreateNestedOneWithoutUserInput
    google_meet_sessions?: GoogleMeetSessionCreateNestedManyWithoutUserInput
    meetwise_documents?: MeetWiseCreateNestedManyWithoutAuthorInput
    notifications?: NotificationCreateNestedManyWithoutUserInput
    reminders?: ReminderCreateNestedManyWithoutUserInput
    assigned_follow_ups?: FollowUpCreateNestedManyWithoutAssigneeInput
    created_follow_ups?: FollowUpCreateNestedManyWithoutCreated_byInput
    role: RoleCreateNestedOneWithoutUsersInput
  }

  export type UserUncheckedCreateInput = {
    id?: string
    username: string
    address?: string | null
    email: string
    password_hash: string
    phone_number?: string | null
    profile_picture?: string | null
    status?: $Enums.StatusUserName
    is_verified?: boolean
    role_id: string
    created_at?: Date | string
    updated_at?: Date | string
    deleted_at?: Date | string | null
    chat_reminder_details?: ChatReminderHistoryDetailUncheckedCreateNestedManyWithoutUserInput
    chat_sub_reminder_histories?: ChatSubReminderHistoryUncheckedCreateNestedManyWithoutUserInput
    google_meet_credential?: GoogleMeetCredentialUncheckedCreateNestedOneWithoutUserInput
    google_meet_sessions?: GoogleMeetSessionUncheckedCreateNestedManyWithoutUserInput
    meetwise_documents?: MeetWiseUncheckedCreateNestedManyWithoutAuthorInput
    notifications?: NotificationUncheckedCreateNestedManyWithoutUserInput
    reminders?: ReminderUncheckedCreateNestedManyWithoutUserInput
    assigned_follow_ups?: FollowUpUncheckedCreateNestedManyWithoutAssigneeInput
    created_follow_ups?: FollowUpUncheckedCreateNestedManyWithoutCreated_byInput
  }

  export type UserUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    username?: StringFieldUpdateOperationsInput | string
    address?: NullableStringFieldUpdateOperationsInput | string | null
    email?: StringFieldUpdateOperationsInput | string
    password_hash?: StringFieldUpdateOperationsInput | string
    phone_number?: NullableStringFieldUpdateOperationsInput | string | null
    profile_picture?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumStatusUserNameFieldUpdateOperationsInput | $Enums.StatusUserName
    is_verified?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    chat_reminder_details?: ChatReminderHistoryDetailUpdateManyWithoutUserNestedInput
    chat_sub_reminder_histories?: ChatSubReminderHistoryUpdateManyWithoutUserNestedInput
    google_meet_credential?: GoogleMeetCredentialUpdateOneWithoutUserNestedInput
    google_meet_sessions?: GoogleMeetSessionUpdateManyWithoutUserNestedInput
    meetwise_documents?: MeetWiseUpdateManyWithoutAuthorNestedInput
    notifications?: NotificationUpdateManyWithoutUserNestedInput
    reminders?: ReminderUpdateManyWithoutUserNestedInput
    assigned_follow_ups?: FollowUpUpdateManyWithoutAssigneeNestedInput
    created_follow_ups?: FollowUpUpdateManyWithoutCreated_byNestedInput
    role?: RoleUpdateOneRequiredWithoutUsersNestedInput
  }

  export type UserUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    username?: StringFieldUpdateOperationsInput | string
    address?: NullableStringFieldUpdateOperationsInput | string | null
    email?: StringFieldUpdateOperationsInput | string
    password_hash?: StringFieldUpdateOperationsInput | string
    phone_number?: NullableStringFieldUpdateOperationsInput | string | null
    profile_picture?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumStatusUserNameFieldUpdateOperationsInput | $Enums.StatusUserName
    is_verified?: BoolFieldUpdateOperationsInput | boolean
    role_id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    chat_reminder_details?: ChatReminderHistoryDetailUncheckedUpdateManyWithoutUserNestedInput
    chat_sub_reminder_histories?: ChatSubReminderHistoryUncheckedUpdateManyWithoutUserNestedInput
    google_meet_credential?: GoogleMeetCredentialUncheckedUpdateOneWithoutUserNestedInput
    google_meet_sessions?: GoogleMeetSessionUncheckedUpdateManyWithoutUserNestedInput
    meetwise_documents?: MeetWiseUncheckedUpdateManyWithoutAuthorNestedInput
    notifications?: NotificationUncheckedUpdateManyWithoutUserNestedInput
    reminders?: ReminderUncheckedUpdateManyWithoutUserNestedInput
    assigned_follow_ups?: FollowUpUncheckedUpdateManyWithoutAssigneeNestedInput
    created_follow_ups?: FollowUpUncheckedUpdateManyWithoutCreated_byNestedInput
  }

  export type UserCreateManyInput = {
    id?: string
    username: string
    address?: string | null
    email: string
    password_hash: string
    phone_number?: string | null
    profile_picture?: string | null
    status?: $Enums.StatusUserName
    is_verified?: boolean
    role_id: string
    created_at?: Date | string
    updated_at?: Date | string
    deleted_at?: Date | string | null
  }

  export type UserUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    username?: StringFieldUpdateOperationsInput | string
    address?: NullableStringFieldUpdateOperationsInput | string | null
    email?: StringFieldUpdateOperationsInput | string
    password_hash?: StringFieldUpdateOperationsInput | string
    phone_number?: NullableStringFieldUpdateOperationsInput | string | null
    profile_picture?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumStatusUserNameFieldUpdateOperationsInput | $Enums.StatusUserName
    is_verified?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type UserUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    username?: StringFieldUpdateOperationsInput | string
    address?: NullableStringFieldUpdateOperationsInput | string | null
    email?: StringFieldUpdateOperationsInput | string
    password_hash?: StringFieldUpdateOperationsInput | string
    phone_number?: NullableStringFieldUpdateOperationsInput | string | null
    profile_picture?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumStatusUserNameFieldUpdateOperationsInput | $Enums.StatusUserName
    is_verified?: BoolFieldUpdateOperationsInput | boolean
    role_id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type GoogleMeetCredentialCreateInput = {
    id?: string
    encrypted_tokens?: string | null
    oauth_state_hash?: string | null
    oauth_state_expires_at?: Date | string | null
    created_at?: Date | string
    updated_at?: Date | string
    user: UserCreateNestedOneWithoutGoogle_meet_credentialInput
  }

  export type GoogleMeetCredentialUncheckedCreateInput = {
    id?: string
    user_id: string
    encrypted_tokens?: string | null
    oauth_state_hash?: string | null
    oauth_state_expires_at?: Date | string | null
    created_at?: Date | string
    updated_at?: Date | string
  }

  export type GoogleMeetCredentialUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    encrypted_tokens?: NullableStringFieldUpdateOperationsInput | string | null
    oauth_state_hash?: NullableStringFieldUpdateOperationsInput | string | null
    oauth_state_expires_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutGoogle_meet_credentialNestedInput
  }

  export type GoogleMeetCredentialUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    user_id?: StringFieldUpdateOperationsInput | string
    encrypted_tokens?: NullableStringFieldUpdateOperationsInput | string | null
    oauth_state_hash?: NullableStringFieldUpdateOperationsInput | string | null
    oauth_state_expires_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type GoogleMeetCredentialCreateManyInput = {
    id?: string
    user_id: string
    encrypted_tokens?: string | null
    oauth_state_hash?: string | null
    oauth_state_expires_at?: Date | string | null
    created_at?: Date | string
    updated_at?: Date | string
  }

  export type GoogleMeetCredentialUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    encrypted_tokens?: NullableStringFieldUpdateOperationsInput | string | null
    oauth_state_hash?: NullableStringFieldUpdateOperationsInput | string | null
    oauth_state_expires_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type GoogleMeetCredentialUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    user_id?: StringFieldUpdateOperationsInput | string
    encrypted_tokens?: NullableStringFieldUpdateOperationsInput | string | null
    oauth_state_hash?: NullableStringFieldUpdateOperationsInput | string | null
    oauth_state_expires_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type GoogleMeetSessionCreateInput = {
    id?: string
    space_name: string
    meeting_uri: string
    meeting_code?: string | null
    title: string
    created_at?: Date | string
    updated_at?: Date | string
    user: UserCreateNestedOneWithoutGoogle_meet_sessionsInput
  }

  export type GoogleMeetSessionUncheckedCreateInput = {
    id?: string
    user_id: string
    space_name: string
    meeting_uri: string
    meeting_code?: string | null
    title: string
    created_at?: Date | string
    updated_at?: Date | string
  }

  export type GoogleMeetSessionUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    space_name?: StringFieldUpdateOperationsInput | string
    meeting_uri?: StringFieldUpdateOperationsInput | string
    meeting_code?: NullableStringFieldUpdateOperationsInput | string | null
    title?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutGoogle_meet_sessionsNestedInput
  }

  export type GoogleMeetSessionUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    user_id?: StringFieldUpdateOperationsInput | string
    space_name?: StringFieldUpdateOperationsInput | string
    meeting_uri?: StringFieldUpdateOperationsInput | string
    meeting_code?: NullableStringFieldUpdateOperationsInput | string | null
    title?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type GoogleMeetSessionCreateManyInput = {
    id?: string
    user_id: string
    space_name: string
    meeting_uri: string
    meeting_code?: string | null
    title: string
    created_at?: Date | string
    updated_at?: Date | string
  }

  export type GoogleMeetSessionUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    space_name?: StringFieldUpdateOperationsInput | string
    meeting_uri?: StringFieldUpdateOperationsInput | string
    meeting_code?: NullableStringFieldUpdateOperationsInput | string | null
    title?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type GoogleMeetSessionUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    user_id?: StringFieldUpdateOperationsInput | string
    space_name?: StringFieldUpdateOperationsInput | string
    meeting_uri?: StringFieldUpdateOperationsInput | string
    meeting_code?: NullableStringFieldUpdateOperationsInput | string | null
    title?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type MeetWiseCreateInput = {
    id?: string
    name_document: string
    text?: string | null
    pdf_path?: string | null
    is_deleted?: boolean
    created_at?: Date | string
    updated_at?: Date | string
    deleted_at?: Date | string | null
    document_histories?: DocumentHistoryCreateNestedManyWithoutDocumentInput
    author: UserCreateNestedOneWithoutMeetwise_documentsInput
  }

  export type MeetWiseUncheckedCreateInput = {
    id?: string
    name_document: string
    author_id: string
    text?: string | null
    pdf_path?: string | null
    is_deleted?: boolean
    created_at?: Date | string
    updated_at?: Date | string
    deleted_at?: Date | string | null
    document_histories?: DocumentHistoryUncheckedCreateNestedManyWithoutDocumentInput
  }

  export type MeetWiseUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name_document?: StringFieldUpdateOperationsInput | string
    text?: NullableStringFieldUpdateOperationsInput | string | null
    pdf_path?: NullableStringFieldUpdateOperationsInput | string | null
    is_deleted?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    document_histories?: DocumentHistoryUpdateManyWithoutDocumentNestedInput
    author?: UserUpdateOneRequiredWithoutMeetwise_documentsNestedInput
  }

  export type MeetWiseUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name_document?: StringFieldUpdateOperationsInput | string
    author_id?: StringFieldUpdateOperationsInput | string
    text?: NullableStringFieldUpdateOperationsInput | string | null
    pdf_path?: NullableStringFieldUpdateOperationsInput | string | null
    is_deleted?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    document_histories?: DocumentHistoryUncheckedUpdateManyWithoutDocumentNestedInput
  }

  export type MeetWiseCreateManyInput = {
    id?: string
    name_document: string
    author_id: string
    text?: string | null
    pdf_path?: string | null
    is_deleted?: boolean
    created_at?: Date | string
    updated_at?: Date | string
    deleted_at?: Date | string | null
  }

  export type MeetWiseUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    name_document?: StringFieldUpdateOperationsInput | string
    text?: NullableStringFieldUpdateOperationsInput | string | null
    pdf_path?: NullableStringFieldUpdateOperationsInput | string | null
    is_deleted?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type MeetWiseUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    name_document?: StringFieldUpdateOperationsInput | string
    author_id?: StringFieldUpdateOperationsInput | string
    text?: NullableStringFieldUpdateOperationsInput | string | null
    pdf_path?: NullableStringFieldUpdateOperationsInput | string | null
    is_deleted?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type DocumentHistoryCreateInput = {
    id?: string
    text?: string | null
    is_deleted?: boolean
    created_at?: Date | string
    updated_at?: Date | string
    deleted_at?: Date | string | null
    document: MeetWiseCreateNestedOneWithoutDocument_historiesInput
  }

  export type DocumentHistoryUncheckedCreateInput = {
    id?: string
    document_id: string
    text?: string | null
    is_deleted?: boolean
    created_at?: Date | string
    updated_at?: Date | string
    deleted_at?: Date | string | null
  }

  export type DocumentHistoryUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    text?: NullableStringFieldUpdateOperationsInput | string | null
    is_deleted?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    document?: MeetWiseUpdateOneRequiredWithoutDocument_historiesNestedInput
  }

  export type DocumentHistoryUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    document_id?: StringFieldUpdateOperationsInput | string
    text?: NullableStringFieldUpdateOperationsInput | string | null
    is_deleted?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type DocumentHistoryCreateManyInput = {
    id?: string
    document_id: string
    text?: string | null
    is_deleted?: boolean
    created_at?: Date | string
    updated_at?: Date | string
    deleted_at?: Date | string | null
  }

  export type DocumentHistoryUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    text?: NullableStringFieldUpdateOperationsInput | string | null
    is_deleted?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type DocumentHistoryUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    document_id?: StringFieldUpdateOperationsInput | string
    text?: NullableStringFieldUpdateOperationsInput | string | null
    is_deleted?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type NotificationCreateInput = {
    id?: string
    title: string
    message: string
    type: $Enums.NotificationTypeName
    is_read?: boolean
    is_deleted?: boolean
    created_at?: Date | string
    updated_at?: Date | string
    deleted_at?: Date | string | null
    user: UserCreateNestedOneWithoutNotificationsInput
  }

  export type NotificationUncheckedCreateInput = {
    id?: string
    title: string
    message: string
    type: $Enums.NotificationTypeName
    user_id: string
    is_read?: boolean
    is_deleted?: boolean
    created_at?: Date | string
    updated_at?: Date | string
    deleted_at?: Date | string | null
  }

  export type NotificationUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    message?: StringFieldUpdateOperationsInput | string
    type?: EnumNotificationTypeNameFieldUpdateOperationsInput | $Enums.NotificationTypeName
    is_read?: BoolFieldUpdateOperationsInput | boolean
    is_deleted?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    user?: UserUpdateOneRequiredWithoutNotificationsNestedInput
  }

  export type NotificationUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    message?: StringFieldUpdateOperationsInput | string
    type?: EnumNotificationTypeNameFieldUpdateOperationsInput | $Enums.NotificationTypeName
    user_id?: StringFieldUpdateOperationsInput | string
    is_read?: BoolFieldUpdateOperationsInput | boolean
    is_deleted?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type NotificationCreateManyInput = {
    id?: string
    title: string
    message: string
    type: $Enums.NotificationTypeName
    user_id: string
    is_read?: boolean
    is_deleted?: boolean
    created_at?: Date | string
    updated_at?: Date | string
    deleted_at?: Date | string | null
  }

  export type NotificationUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    message?: StringFieldUpdateOperationsInput | string
    type?: EnumNotificationTypeNameFieldUpdateOperationsInput | $Enums.NotificationTypeName
    is_read?: BoolFieldUpdateOperationsInput | boolean
    is_deleted?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type NotificationUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    message?: StringFieldUpdateOperationsInput | string
    type?: EnumNotificationTypeNameFieldUpdateOperationsInput | $Enums.NotificationTypeName
    user_id?: StringFieldUpdateOperationsInput | string
    is_read?: BoolFieldUpdateOperationsInput | boolean
    is_deleted?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type ReminderCreateInput = {
    id?: string
    title: string
    timeline_activity: Date | string
    type: $Enums.ReminderTypeName
    is_deleted?: boolean
    created_at?: Date | string
    updated_at?: Date | string
    deleted_at?: Date | string | null
    user: UserCreateNestedOneWithoutRemindersInput
  }

  export type ReminderUncheckedCreateInput = {
    id?: string
    title: string
    timeline_activity: Date | string
    type: $Enums.ReminderTypeName
    user_id: string
    is_deleted?: boolean
    created_at?: Date | string
    updated_at?: Date | string
    deleted_at?: Date | string | null
  }

  export type ReminderUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    timeline_activity?: DateTimeFieldUpdateOperationsInput | Date | string
    type?: EnumReminderTypeNameFieldUpdateOperationsInput | $Enums.ReminderTypeName
    is_deleted?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    user?: UserUpdateOneRequiredWithoutRemindersNestedInput
  }

  export type ReminderUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    timeline_activity?: DateTimeFieldUpdateOperationsInput | Date | string
    type?: EnumReminderTypeNameFieldUpdateOperationsInput | $Enums.ReminderTypeName
    user_id?: StringFieldUpdateOperationsInput | string
    is_deleted?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type ReminderCreateManyInput = {
    id?: string
    title: string
    timeline_activity: Date | string
    type: $Enums.ReminderTypeName
    user_id: string
    is_deleted?: boolean
    created_at?: Date | string
    updated_at?: Date | string
    deleted_at?: Date | string | null
  }

  export type ReminderUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    timeline_activity?: DateTimeFieldUpdateOperationsInput | Date | string
    type?: EnumReminderTypeNameFieldUpdateOperationsInput | $Enums.ReminderTypeName
    is_deleted?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type ReminderUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    timeline_activity?: DateTimeFieldUpdateOperationsInput | Date | string
    type?: EnumReminderTypeNameFieldUpdateOperationsInput | $Enums.ReminderTypeName
    user_id?: StringFieldUpdateOperationsInput | string
    is_deleted?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type FollowUpCreateInput = {
    id?: string
    title: string
    meeting_title?: string | null
    description?: string | null
    priority?: $Enums.FollowUpPriorityName
    status?: $Enums.FollowUpStatusName
    due_date?: Date | string | null
    is_deleted?: boolean
    deleted_at?: Date | string | null
    created_at?: Date | string
    updated_at?: Date | string
    assignee?: UserCreateNestedOneWithoutAssigned_follow_upsInput
    created_by: UserCreateNestedOneWithoutCreated_follow_upsInput
    tasks?: TaskCreateNestedManyWithoutFollow_upInput
  }

  export type FollowUpUncheckedCreateInput = {
    id?: string
    title: string
    meeting_title?: string | null
    description?: string | null
    priority?: $Enums.FollowUpPriorityName
    status?: $Enums.FollowUpStatusName
    due_date?: Date | string | null
    assignee_id?: string | null
    created_by_id: string
    is_deleted?: boolean
    deleted_at?: Date | string | null
    created_at?: Date | string
    updated_at?: Date | string
    tasks?: TaskUncheckedCreateNestedManyWithoutFollow_upInput
  }

  export type FollowUpUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    meeting_title?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    priority?: EnumFollowUpPriorityNameFieldUpdateOperationsInput | $Enums.FollowUpPriorityName
    status?: EnumFollowUpStatusNameFieldUpdateOperationsInput | $Enums.FollowUpStatusName
    due_date?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    is_deleted?: BoolFieldUpdateOperationsInput | boolean
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    assignee?: UserUpdateOneWithoutAssigned_follow_upsNestedInput
    created_by?: UserUpdateOneRequiredWithoutCreated_follow_upsNestedInput
    tasks?: TaskUpdateManyWithoutFollow_upNestedInput
  }

  export type FollowUpUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    meeting_title?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    priority?: EnumFollowUpPriorityNameFieldUpdateOperationsInput | $Enums.FollowUpPriorityName
    status?: EnumFollowUpStatusNameFieldUpdateOperationsInput | $Enums.FollowUpStatusName
    due_date?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    assignee_id?: NullableStringFieldUpdateOperationsInput | string | null
    created_by_id?: StringFieldUpdateOperationsInput | string
    is_deleted?: BoolFieldUpdateOperationsInput | boolean
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    tasks?: TaskUncheckedUpdateManyWithoutFollow_upNestedInput
  }

  export type FollowUpCreateManyInput = {
    id?: string
    title: string
    meeting_title?: string | null
    description?: string | null
    priority?: $Enums.FollowUpPriorityName
    status?: $Enums.FollowUpStatusName
    due_date?: Date | string | null
    assignee_id?: string | null
    created_by_id: string
    is_deleted?: boolean
    deleted_at?: Date | string | null
    created_at?: Date | string
    updated_at?: Date | string
  }

  export type FollowUpUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    meeting_title?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    priority?: EnumFollowUpPriorityNameFieldUpdateOperationsInput | $Enums.FollowUpPriorityName
    status?: EnumFollowUpStatusNameFieldUpdateOperationsInput | $Enums.FollowUpStatusName
    due_date?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    is_deleted?: BoolFieldUpdateOperationsInput | boolean
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type FollowUpUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    meeting_title?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    priority?: EnumFollowUpPriorityNameFieldUpdateOperationsInput | $Enums.FollowUpPriorityName
    status?: EnumFollowUpStatusNameFieldUpdateOperationsInput | $Enums.FollowUpStatusName
    due_date?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    assignee_id?: NullableStringFieldUpdateOperationsInput | string | null
    created_by_id?: StringFieldUpdateOperationsInput | string
    is_deleted?: BoolFieldUpdateOperationsInput | boolean
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TaskCreateInput = {
    id?: string
    title: string
    description?: string | null
    is_completed?: boolean
    is_deleted?: boolean
    deleted_at?: Date | string | null
    created_at?: Date | string
    updated_at?: Date | string
    follow_up: FollowUpCreateNestedOneWithoutTasksInput
  }

  export type TaskUncheckedCreateInput = {
    id?: string
    follow_up_id: string
    title: string
    description?: string | null
    is_completed?: boolean
    is_deleted?: boolean
    deleted_at?: Date | string | null
    created_at?: Date | string
    updated_at?: Date | string
  }

  export type TaskUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    is_completed?: BoolFieldUpdateOperationsInput | boolean
    is_deleted?: BoolFieldUpdateOperationsInput | boolean
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    follow_up?: FollowUpUpdateOneRequiredWithoutTasksNestedInput
  }

  export type TaskUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    follow_up_id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    is_completed?: BoolFieldUpdateOperationsInput | boolean
    is_deleted?: BoolFieldUpdateOperationsInput | boolean
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TaskCreateManyInput = {
    id?: string
    follow_up_id: string
    title: string
    description?: string | null
    is_completed?: boolean
    is_deleted?: boolean
    deleted_at?: Date | string | null
    created_at?: Date | string
    updated_at?: Date | string
  }

  export type TaskUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    is_completed?: BoolFieldUpdateOperationsInput | boolean
    is_deleted?: BoolFieldUpdateOperationsInput | boolean
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TaskUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    follow_up_id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    is_completed?: BoolFieldUpdateOperationsInput | boolean
    is_deleted?: BoolFieldUpdateOperationsInput | boolean
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ChatSubReminderHistoryCreateInput = {
    id?: string
    title: string
    created_at?: Date | string
    updated_at?: Date | string
    deleted_at?: Date | string | null
    details?: ChatReminderHistoryDetailCreateNestedManyWithoutParent_chatInput
    user: UserCreateNestedOneWithoutChat_sub_reminder_historiesInput
  }

  export type ChatSubReminderHistoryUncheckedCreateInput = {
    id?: string
    title: string
    user_id: string
    created_at?: Date | string
    updated_at?: Date | string
    deleted_at?: Date | string | null
    details?: ChatReminderHistoryDetailUncheckedCreateNestedManyWithoutParent_chatInput
  }

  export type ChatSubReminderHistoryUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    details?: ChatReminderHistoryDetailUpdateManyWithoutParent_chatNestedInput
    user?: UserUpdateOneRequiredWithoutChat_sub_reminder_historiesNestedInput
  }

  export type ChatSubReminderHistoryUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    user_id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    details?: ChatReminderHistoryDetailUncheckedUpdateManyWithoutParent_chatNestedInput
  }

  export type ChatSubReminderHistoryCreateManyInput = {
    id?: string
    title: string
    user_id: string
    created_at?: Date | string
    updated_at?: Date | string
    deleted_at?: Date | string | null
  }

  export type ChatSubReminderHistoryUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type ChatSubReminderHistoryUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    user_id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type ChatReminderHistoryDetailCreateInput = {
    id?: string
    message: string
    message_length: number
    created_at?: Date | string
    parent_chat: ChatSubReminderHistoryCreateNestedOneWithoutDetailsInput
    user: UserCreateNestedOneWithoutChat_reminder_detailsInput
  }

  export type ChatReminderHistoryDetailUncheckedCreateInput = {
    id?: string
    message: string
    message_length: number
    parent_chat_id: string
    user_id: string
    created_at?: Date | string
  }

  export type ChatReminderHistoryDetailUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    message?: StringFieldUpdateOperationsInput | string
    message_length?: IntFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    parent_chat?: ChatSubReminderHistoryUpdateOneRequiredWithoutDetailsNestedInput
    user?: UserUpdateOneRequiredWithoutChat_reminder_detailsNestedInput
  }

  export type ChatReminderHistoryDetailUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    message?: StringFieldUpdateOperationsInput | string
    message_length?: IntFieldUpdateOperationsInput | number
    parent_chat_id?: StringFieldUpdateOperationsInput | string
    user_id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ChatReminderHistoryDetailCreateManyInput = {
    id?: string
    message: string
    message_length: number
    parent_chat_id: string
    user_id: string
    created_at?: Date | string
  }

  export type ChatReminderHistoryDetailUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    message?: StringFieldUpdateOperationsInput | string
    message_length?: IntFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ChatReminderHistoryDetailUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    message?: StringFieldUpdateOperationsInput | string
    message_length?: IntFieldUpdateOperationsInput | number
    parent_chat_id?: StringFieldUpdateOperationsInput | string
    user_id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type notification_fdCreateInput = {
    email: string
    phone_number: string
    title?: string | null
    message?: string | null
    type?: $Enums.NotificationTypeName | null
    user_id: number
    is_deleted?: boolean
    created_at?: Date | string
    updated_at?: Date | string
    deleted_at?: Date | string | null
  }

  export type notification_fdUncheckedCreateInput = {
    email: string
    phone_number: string
    title?: string | null
    message?: string | null
    type?: $Enums.NotificationTypeName | null
    user_id: number
    is_deleted?: boolean
    created_at?: Date | string
    updated_at?: Date | string
    deleted_at?: Date | string | null
  }

  export type notification_fdUpdateInput = {
    email?: StringFieldUpdateOperationsInput | string
    phone_number?: StringFieldUpdateOperationsInput | string
    title?: NullableStringFieldUpdateOperationsInput | string | null
    message?: NullableStringFieldUpdateOperationsInput | string | null
    type?: NullableEnumNotificationTypeNameFieldUpdateOperationsInput | $Enums.NotificationTypeName | null
    user_id?: IntFieldUpdateOperationsInput | number
    is_deleted?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type notification_fdUncheckedUpdateInput = {
    email?: StringFieldUpdateOperationsInput | string
    phone_number?: StringFieldUpdateOperationsInput | string
    title?: NullableStringFieldUpdateOperationsInput | string | null
    message?: NullableStringFieldUpdateOperationsInput | string | null
    type?: NullableEnumNotificationTypeNameFieldUpdateOperationsInput | $Enums.NotificationTypeName | null
    user_id?: IntFieldUpdateOperationsInput | number
    is_deleted?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type notification_fdCreateManyInput = {
    email: string
    phone_number: string
    title?: string | null
    message?: string | null
    type?: $Enums.NotificationTypeName | null
    user_id: number
    is_deleted?: boolean
    created_at?: Date | string
    updated_at?: Date | string
    deleted_at?: Date | string | null
  }

  export type notification_fdUpdateManyMutationInput = {
    email?: StringFieldUpdateOperationsInput | string
    phone_number?: StringFieldUpdateOperationsInput | string
    title?: NullableStringFieldUpdateOperationsInput | string | null
    message?: NullableStringFieldUpdateOperationsInput | string | null
    type?: NullableEnumNotificationTypeNameFieldUpdateOperationsInput | $Enums.NotificationTypeName | null
    user_id?: IntFieldUpdateOperationsInput | number
    is_deleted?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type notification_fdUncheckedUpdateManyInput = {
    email?: StringFieldUpdateOperationsInput | string
    phone_number?: StringFieldUpdateOperationsInput | string
    title?: NullableStringFieldUpdateOperationsInput | string | null
    message?: NullableStringFieldUpdateOperationsInput | string | null
    type?: NullableEnumNotificationTypeNameFieldUpdateOperationsInput | $Enums.NotificationTypeName | null
    user_id?: IntFieldUpdateOperationsInput | number
    is_deleted?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type BoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type UserListRelationFilter = {
    every?: UserWhereInput
    some?: UserWhereInput
    none?: UserWhereInput
  }

  export type UserOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type RoleCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    code?: SortOrder
    is_active?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
  }

  export type RoleMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    code?: SortOrder
    is_active?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
  }

  export type RoleMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    code?: SortOrder
    is_active?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type BoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type EnumStatusUserNameFilter<$PrismaModel = never> = {
    equals?: $Enums.StatusUserName | EnumStatusUserNameFieldRefInput<$PrismaModel>
    in?: $Enums.StatusUserName[] | ListEnumStatusUserNameFieldRefInput<$PrismaModel>
    notIn?: $Enums.StatusUserName[] | ListEnumStatusUserNameFieldRefInput<$PrismaModel>
    not?: NestedEnumStatusUserNameFilter<$PrismaModel> | $Enums.StatusUserName
  }

  export type DateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type ChatReminderHistoryDetailListRelationFilter = {
    every?: ChatReminderHistoryDetailWhereInput
    some?: ChatReminderHistoryDetailWhereInput
    none?: ChatReminderHistoryDetailWhereInput
  }

  export type ChatSubReminderHistoryListRelationFilter = {
    every?: ChatSubReminderHistoryWhereInput
    some?: ChatSubReminderHistoryWhereInput
    none?: ChatSubReminderHistoryWhereInput
  }

  export type GoogleMeetCredentialNullableScalarRelationFilter = {
    is?: GoogleMeetCredentialWhereInput | null
    isNot?: GoogleMeetCredentialWhereInput | null
  }

  export type GoogleMeetSessionListRelationFilter = {
    every?: GoogleMeetSessionWhereInput
    some?: GoogleMeetSessionWhereInput
    none?: GoogleMeetSessionWhereInput
  }

  export type MeetWiseListRelationFilter = {
    every?: MeetWiseWhereInput
    some?: MeetWiseWhereInput
    none?: MeetWiseWhereInput
  }

  export type NotificationListRelationFilter = {
    every?: NotificationWhereInput
    some?: NotificationWhereInput
    none?: NotificationWhereInput
  }

  export type ReminderListRelationFilter = {
    every?: ReminderWhereInput
    some?: ReminderWhereInput
    none?: ReminderWhereInput
  }

  export type FollowUpListRelationFilter = {
    every?: FollowUpWhereInput
    some?: FollowUpWhereInput
    none?: FollowUpWhereInput
  }

  export type RoleScalarRelationFilter = {
    is?: RoleWhereInput
    isNot?: RoleWhereInput
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type ChatReminderHistoryDetailOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type ChatSubReminderHistoryOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type GoogleMeetSessionOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type MeetWiseOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type NotificationOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type ReminderOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type FollowUpOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type UserCountOrderByAggregateInput = {
    id?: SortOrder
    username?: SortOrder
    address?: SortOrder
    email?: SortOrder
    password_hash?: SortOrder
    phone_number?: SortOrder
    profile_picture?: SortOrder
    status?: SortOrder
    is_verified?: SortOrder
    role_id?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
    deleted_at?: SortOrder
  }

  export type UserMaxOrderByAggregateInput = {
    id?: SortOrder
    username?: SortOrder
    address?: SortOrder
    email?: SortOrder
    password_hash?: SortOrder
    phone_number?: SortOrder
    profile_picture?: SortOrder
    status?: SortOrder
    is_verified?: SortOrder
    role_id?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
    deleted_at?: SortOrder
  }

  export type UserMinOrderByAggregateInput = {
    id?: SortOrder
    username?: SortOrder
    address?: SortOrder
    email?: SortOrder
    password_hash?: SortOrder
    phone_number?: SortOrder
    profile_picture?: SortOrder
    status?: SortOrder
    is_verified?: SortOrder
    role_id?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
    deleted_at?: SortOrder
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type EnumStatusUserNameWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.StatusUserName | EnumStatusUserNameFieldRefInput<$PrismaModel>
    in?: $Enums.StatusUserName[] | ListEnumStatusUserNameFieldRefInput<$PrismaModel>
    notIn?: $Enums.StatusUserName[] | ListEnumStatusUserNameFieldRefInput<$PrismaModel>
    not?: NestedEnumStatusUserNameWithAggregatesFilter<$PrismaModel> | $Enums.StatusUserName
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumStatusUserNameFilter<$PrismaModel>
    _max?: NestedEnumStatusUserNameFilter<$PrismaModel>
  }

  export type DateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type UserScalarRelationFilter = {
    is?: UserWhereInput
    isNot?: UserWhereInput
  }

  export type GoogleMeetCredentialCountOrderByAggregateInput = {
    id?: SortOrder
    user_id?: SortOrder
    encrypted_tokens?: SortOrder
    oauth_state_hash?: SortOrder
    oauth_state_expires_at?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
  }

  export type GoogleMeetCredentialMaxOrderByAggregateInput = {
    id?: SortOrder
    user_id?: SortOrder
    encrypted_tokens?: SortOrder
    oauth_state_hash?: SortOrder
    oauth_state_expires_at?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
  }

  export type GoogleMeetCredentialMinOrderByAggregateInput = {
    id?: SortOrder
    user_id?: SortOrder
    encrypted_tokens?: SortOrder
    oauth_state_hash?: SortOrder
    oauth_state_expires_at?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
  }

  export type GoogleMeetSessionCountOrderByAggregateInput = {
    id?: SortOrder
    user_id?: SortOrder
    space_name?: SortOrder
    meeting_uri?: SortOrder
    meeting_code?: SortOrder
    title?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
  }

  export type GoogleMeetSessionMaxOrderByAggregateInput = {
    id?: SortOrder
    user_id?: SortOrder
    space_name?: SortOrder
    meeting_uri?: SortOrder
    meeting_code?: SortOrder
    title?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
  }

  export type GoogleMeetSessionMinOrderByAggregateInput = {
    id?: SortOrder
    user_id?: SortOrder
    space_name?: SortOrder
    meeting_uri?: SortOrder
    meeting_code?: SortOrder
    title?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
  }

  export type DocumentHistoryListRelationFilter = {
    every?: DocumentHistoryWhereInput
    some?: DocumentHistoryWhereInput
    none?: DocumentHistoryWhereInput
  }

  export type DocumentHistoryOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type MeetWiseCountOrderByAggregateInput = {
    id?: SortOrder
    name_document?: SortOrder
    author_id?: SortOrder
    text?: SortOrder
    pdf_path?: SortOrder
    is_deleted?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
    deleted_at?: SortOrder
  }

  export type MeetWiseMaxOrderByAggregateInput = {
    id?: SortOrder
    name_document?: SortOrder
    author_id?: SortOrder
    text?: SortOrder
    pdf_path?: SortOrder
    is_deleted?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
    deleted_at?: SortOrder
  }

  export type MeetWiseMinOrderByAggregateInput = {
    id?: SortOrder
    name_document?: SortOrder
    author_id?: SortOrder
    text?: SortOrder
    pdf_path?: SortOrder
    is_deleted?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
    deleted_at?: SortOrder
  }

  export type MeetWiseScalarRelationFilter = {
    is?: MeetWiseWhereInput
    isNot?: MeetWiseWhereInput
  }

  export type DocumentHistoryCountOrderByAggregateInput = {
    id?: SortOrder
    document_id?: SortOrder
    text?: SortOrder
    is_deleted?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
    deleted_at?: SortOrder
  }

  export type DocumentHistoryMaxOrderByAggregateInput = {
    id?: SortOrder
    document_id?: SortOrder
    text?: SortOrder
    is_deleted?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
    deleted_at?: SortOrder
  }

  export type DocumentHistoryMinOrderByAggregateInput = {
    id?: SortOrder
    document_id?: SortOrder
    text?: SortOrder
    is_deleted?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
    deleted_at?: SortOrder
  }

  export type EnumNotificationTypeNameFilter<$PrismaModel = never> = {
    equals?: $Enums.NotificationTypeName | EnumNotificationTypeNameFieldRefInput<$PrismaModel>
    in?: $Enums.NotificationTypeName[] | ListEnumNotificationTypeNameFieldRefInput<$PrismaModel>
    notIn?: $Enums.NotificationTypeName[] | ListEnumNotificationTypeNameFieldRefInput<$PrismaModel>
    not?: NestedEnumNotificationTypeNameFilter<$PrismaModel> | $Enums.NotificationTypeName
  }

  export type NotificationCountOrderByAggregateInput = {
    id?: SortOrder
    title?: SortOrder
    message?: SortOrder
    type?: SortOrder
    user_id?: SortOrder
    is_read?: SortOrder
    is_deleted?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
    deleted_at?: SortOrder
  }

  export type NotificationMaxOrderByAggregateInput = {
    id?: SortOrder
    title?: SortOrder
    message?: SortOrder
    type?: SortOrder
    user_id?: SortOrder
    is_read?: SortOrder
    is_deleted?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
    deleted_at?: SortOrder
  }

  export type NotificationMinOrderByAggregateInput = {
    id?: SortOrder
    title?: SortOrder
    message?: SortOrder
    type?: SortOrder
    user_id?: SortOrder
    is_read?: SortOrder
    is_deleted?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
    deleted_at?: SortOrder
  }

  export type EnumNotificationTypeNameWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.NotificationTypeName | EnumNotificationTypeNameFieldRefInput<$PrismaModel>
    in?: $Enums.NotificationTypeName[] | ListEnumNotificationTypeNameFieldRefInput<$PrismaModel>
    notIn?: $Enums.NotificationTypeName[] | ListEnumNotificationTypeNameFieldRefInput<$PrismaModel>
    not?: NestedEnumNotificationTypeNameWithAggregatesFilter<$PrismaModel> | $Enums.NotificationTypeName
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumNotificationTypeNameFilter<$PrismaModel>
    _max?: NestedEnumNotificationTypeNameFilter<$PrismaModel>
  }

  export type EnumReminderTypeNameFilter<$PrismaModel = never> = {
    equals?: $Enums.ReminderTypeName | EnumReminderTypeNameFieldRefInput<$PrismaModel>
    in?: $Enums.ReminderTypeName[] | ListEnumReminderTypeNameFieldRefInput<$PrismaModel>
    notIn?: $Enums.ReminderTypeName[] | ListEnumReminderTypeNameFieldRefInput<$PrismaModel>
    not?: NestedEnumReminderTypeNameFilter<$PrismaModel> | $Enums.ReminderTypeName
  }

  export type ReminderCountOrderByAggregateInput = {
    id?: SortOrder
    title?: SortOrder
    timeline_activity?: SortOrder
    type?: SortOrder
    user_id?: SortOrder
    is_deleted?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
    deleted_at?: SortOrder
  }

  export type ReminderMaxOrderByAggregateInput = {
    id?: SortOrder
    title?: SortOrder
    timeline_activity?: SortOrder
    type?: SortOrder
    user_id?: SortOrder
    is_deleted?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
    deleted_at?: SortOrder
  }

  export type ReminderMinOrderByAggregateInput = {
    id?: SortOrder
    title?: SortOrder
    timeline_activity?: SortOrder
    type?: SortOrder
    user_id?: SortOrder
    is_deleted?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
    deleted_at?: SortOrder
  }

  export type EnumReminderTypeNameWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ReminderTypeName | EnumReminderTypeNameFieldRefInput<$PrismaModel>
    in?: $Enums.ReminderTypeName[] | ListEnumReminderTypeNameFieldRefInput<$PrismaModel>
    notIn?: $Enums.ReminderTypeName[] | ListEnumReminderTypeNameFieldRefInput<$PrismaModel>
    not?: NestedEnumReminderTypeNameWithAggregatesFilter<$PrismaModel> | $Enums.ReminderTypeName
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumReminderTypeNameFilter<$PrismaModel>
    _max?: NestedEnumReminderTypeNameFilter<$PrismaModel>
  }

  export type EnumFollowUpPriorityNameFilter<$PrismaModel = never> = {
    equals?: $Enums.FollowUpPriorityName | EnumFollowUpPriorityNameFieldRefInput<$PrismaModel>
    in?: $Enums.FollowUpPriorityName[] | ListEnumFollowUpPriorityNameFieldRefInput<$PrismaModel>
    notIn?: $Enums.FollowUpPriorityName[] | ListEnumFollowUpPriorityNameFieldRefInput<$PrismaModel>
    not?: NestedEnumFollowUpPriorityNameFilter<$PrismaModel> | $Enums.FollowUpPriorityName
  }

  export type EnumFollowUpStatusNameFilter<$PrismaModel = never> = {
    equals?: $Enums.FollowUpStatusName | EnumFollowUpStatusNameFieldRefInput<$PrismaModel>
    in?: $Enums.FollowUpStatusName[] | ListEnumFollowUpStatusNameFieldRefInput<$PrismaModel>
    notIn?: $Enums.FollowUpStatusName[] | ListEnumFollowUpStatusNameFieldRefInput<$PrismaModel>
    not?: NestedEnumFollowUpStatusNameFilter<$PrismaModel> | $Enums.FollowUpStatusName
  }

  export type UserNullableScalarRelationFilter = {
    is?: UserWhereInput | null
    isNot?: UserWhereInput | null
  }

  export type TaskListRelationFilter = {
    every?: TaskWhereInput
    some?: TaskWhereInput
    none?: TaskWhereInput
  }

  export type TaskOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type FollowUpCountOrderByAggregateInput = {
    id?: SortOrder
    title?: SortOrder
    meeting_title?: SortOrder
    description?: SortOrder
    priority?: SortOrder
    status?: SortOrder
    due_date?: SortOrder
    assignee_id?: SortOrder
    created_by_id?: SortOrder
    is_deleted?: SortOrder
    deleted_at?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
  }

  export type FollowUpMaxOrderByAggregateInput = {
    id?: SortOrder
    title?: SortOrder
    meeting_title?: SortOrder
    description?: SortOrder
    priority?: SortOrder
    status?: SortOrder
    due_date?: SortOrder
    assignee_id?: SortOrder
    created_by_id?: SortOrder
    is_deleted?: SortOrder
    deleted_at?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
  }

  export type FollowUpMinOrderByAggregateInput = {
    id?: SortOrder
    title?: SortOrder
    meeting_title?: SortOrder
    description?: SortOrder
    priority?: SortOrder
    status?: SortOrder
    due_date?: SortOrder
    assignee_id?: SortOrder
    created_by_id?: SortOrder
    is_deleted?: SortOrder
    deleted_at?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
  }

  export type EnumFollowUpPriorityNameWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.FollowUpPriorityName | EnumFollowUpPriorityNameFieldRefInput<$PrismaModel>
    in?: $Enums.FollowUpPriorityName[] | ListEnumFollowUpPriorityNameFieldRefInput<$PrismaModel>
    notIn?: $Enums.FollowUpPriorityName[] | ListEnumFollowUpPriorityNameFieldRefInput<$PrismaModel>
    not?: NestedEnumFollowUpPriorityNameWithAggregatesFilter<$PrismaModel> | $Enums.FollowUpPriorityName
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumFollowUpPriorityNameFilter<$PrismaModel>
    _max?: NestedEnumFollowUpPriorityNameFilter<$PrismaModel>
  }

  export type EnumFollowUpStatusNameWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.FollowUpStatusName | EnumFollowUpStatusNameFieldRefInput<$PrismaModel>
    in?: $Enums.FollowUpStatusName[] | ListEnumFollowUpStatusNameFieldRefInput<$PrismaModel>
    notIn?: $Enums.FollowUpStatusName[] | ListEnumFollowUpStatusNameFieldRefInput<$PrismaModel>
    not?: NestedEnumFollowUpStatusNameWithAggregatesFilter<$PrismaModel> | $Enums.FollowUpStatusName
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumFollowUpStatusNameFilter<$PrismaModel>
    _max?: NestedEnumFollowUpStatusNameFilter<$PrismaModel>
  }

  export type FollowUpScalarRelationFilter = {
    is?: FollowUpWhereInput
    isNot?: FollowUpWhereInput
  }

  export type TaskCountOrderByAggregateInput = {
    id?: SortOrder
    follow_up_id?: SortOrder
    title?: SortOrder
    description?: SortOrder
    is_completed?: SortOrder
    is_deleted?: SortOrder
    deleted_at?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
  }

  export type TaskMaxOrderByAggregateInput = {
    id?: SortOrder
    follow_up_id?: SortOrder
    title?: SortOrder
    description?: SortOrder
    is_completed?: SortOrder
    is_deleted?: SortOrder
    deleted_at?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
  }

  export type TaskMinOrderByAggregateInput = {
    id?: SortOrder
    follow_up_id?: SortOrder
    title?: SortOrder
    description?: SortOrder
    is_completed?: SortOrder
    is_deleted?: SortOrder
    deleted_at?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
  }

  export type ChatSubReminderHistoryCountOrderByAggregateInput = {
    id?: SortOrder
    title?: SortOrder
    user_id?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
    deleted_at?: SortOrder
  }

  export type ChatSubReminderHistoryMaxOrderByAggregateInput = {
    id?: SortOrder
    title?: SortOrder
    user_id?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
    deleted_at?: SortOrder
  }

  export type ChatSubReminderHistoryMinOrderByAggregateInput = {
    id?: SortOrder
    title?: SortOrder
    user_id?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
    deleted_at?: SortOrder
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type ChatSubReminderHistoryScalarRelationFilter = {
    is?: ChatSubReminderHistoryWhereInput
    isNot?: ChatSubReminderHistoryWhereInput
  }

  export type ChatReminderHistoryDetailCountOrderByAggregateInput = {
    id?: SortOrder
    message?: SortOrder
    message_length?: SortOrder
    parent_chat_id?: SortOrder
    user_id?: SortOrder
    created_at?: SortOrder
  }

  export type ChatReminderHistoryDetailAvgOrderByAggregateInput = {
    message_length?: SortOrder
  }

  export type ChatReminderHistoryDetailMaxOrderByAggregateInput = {
    id?: SortOrder
    message?: SortOrder
    message_length?: SortOrder
    parent_chat_id?: SortOrder
    user_id?: SortOrder
    created_at?: SortOrder
  }

  export type ChatReminderHistoryDetailMinOrderByAggregateInput = {
    id?: SortOrder
    message?: SortOrder
    message_length?: SortOrder
    parent_chat_id?: SortOrder
    user_id?: SortOrder
    created_at?: SortOrder
  }

  export type ChatReminderHistoryDetailSumOrderByAggregateInput = {
    message_length?: SortOrder
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type EnumNotificationTypeNameNullableFilter<$PrismaModel = never> = {
    equals?: $Enums.NotificationTypeName | EnumNotificationTypeNameFieldRefInput<$PrismaModel> | null
    in?: $Enums.NotificationTypeName[] | ListEnumNotificationTypeNameFieldRefInput<$PrismaModel> | null
    notIn?: $Enums.NotificationTypeName[] | ListEnumNotificationTypeNameFieldRefInput<$PrismaModel> | null
    not?: NestedEnumNotificationTypeNameNullableFilter<$PrismaModel> | $Enums.NotificationTypeName | null
  }

  export type notification_fdUser_idCreated_atCompoundUniqueInput = {
    user_id: number
    created_at: Date | string
  }

  export type notification_fdCountOrderByAggregateInput = {
    email?: SortOrder
    phone_number?: SortOrder
    title?: SortOrder
    message?: SortOrder
    type?: SortOrder
    user_id?: SortOrder
    is_deleted?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
    deleted_at?: SortOrder
  }

  export type notification_fdAvgOrderByAggregateInput = {
    user_id?: SortOrder
  }

  export type notification_fdMaxOrderByAggregateInput = {
    email?: SortOrder
    phone_number?: SortOrder
    title?: SortOrder
    message?: SortOrder
    type?: SortOrder
    user_id?: SortOrder
    is_deleted?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
    deleted_at?: SortOrder
  }

  export type notification_fdMinOrderByAggregateInput = {
    email?: SortOrder
    phone_number?: SortOrder
    title?: SortOrder
    message?: SortOrder
    type?: SortOrder
    user_id?: SortOrder
    is_deleted?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
    deleted_at?: SortOrder
  }

  export type notification_fdSumOrderByAggregateInput = {
    user_id?: SortOrder
  }

  export type EnumNotificationTypeNameNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.NotificationTypeName | EnumNotificationTypeNameFieldRefInput<$PrismaModel> | null
    in?: $Enums.NotificationTypeName[] | ListEnumNotificationTypeNameFieldRefInput<$PrismaModel> | null
    notIn?: $Enums.NotificationTypeName[] | ListEnumNotificationTypeNameFieldRefInput<$PrismaModel> | null
    not?: NestedEnumNotificationTypeNameNullableWithAggregatesFilter<$PrismaModel> | $Enums.NotificationTypeName | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedEnumNotificationTypeNameNullableFilter<$PrismaModel>
    _max?: NestedEnumNotificationTypeNameNullableFilter<$PrismaModel>
  }

  export type UserCreateNestedManyWithoutRoleInput = {
    create?: XOR<UserCreateWithoutRoleInput, UserUncheckedCreateWithoutRoleInput> | UserCreateWithoutRoleInput[] | UserUncheckedCreateWithoutRoleInput[]
    connectOrCreate?: UserCreateOrConnectWithoutRoleInput | UserCreateOrConnectWithoutRoleInput[]
    createMany?: UserCreateManyRoleInputEnvelope
    connect?: UserWhereUniqueInput | UserWhereUniqueInput[]
  }

  export type UserUncheckedCreateNestedManyWithoutRoleInput = {
    create?: XOR<UserCreateWithoutRoleInput, UserUncheckedCreateWithoutRoleInput> | UserCreateWithoutRoleInput[] | UserUncheckedCreateWithoutRoleInput[]
    connectOrCreate?: UserCreateOrConnectWithoutRoleInput | UserCreateOrConnectWithoutRoleInput[]
    createMany?: UserCreateManyRoleInputEnvelope
    connect?: UserWhereUniqueInput | UserWhereUniqueInput[]
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type BoolFieldUpdateOperationsInput = {
    set?: boolean
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type UserUpdateManyWithoutRoleNestedInput = {
    create?: XOR<UserCreateWithoutRoleInput, UserUncheckedCreateWithoutRoleInput> | UserCreateWithoutRoleInput[] | UserUncheckedCreateWithoutRoleInput[]
    connectOrCreate?: UserCreateOrConnectWithoutRoleInput | UserCreateOrConnectWithoutRoleInput[]
    upsert?: UserUpsertWithWhereUniqueWithoutRoleInput | UserUpsertWithWhereUniqueWithoutRoleInput[]
    createMany?: UserCreateManyRoleInputEnvelope
    set?: UserWhereUniqueInput | UserWhereUniqueInput[]
    disconnect?: UserWhereUniqueInput | UserWhereUniqueInput[]
    delete?: UserWhereUniqueInput | UserWhereUniqueInput[]
    connect?: UserWhereUniqueInput | UserWhereUniqueInput[]
    update?: UserUpdateWithWhereUniqueWithoutRoleInput | UserUpdateWithWhereUniqueWithoutRoleInput[]
    updateMany?: UserUpdateManyWithWhereWithoutRoleInput | UserUpdateManyWithWhereWithoutRoleInput[]
    deleteMany?: UserScalarWhereInput | UserScalarWhereInput[]
  }

  export type UserUncheckedUpdateManyWithoutRoleNestedInput = {
    create?: XOR<UserCreateWithoutRoleInput, UserUncheckedCreateWithoutRoleInput> | UserCreateWithoutRoleInput[] | UserUncheckedCreateWithoutRoleInput[]
    connectOrCreate?: UserCreateOrConnectWithoutRoleInput | UserCreateOrConnectWithoutRoleInput[]
    upsert?: UserUpsertWithWhereUniqueWithoutRoleInput | UserUpsertWithWhereUniqueWithoutRoleInput[]
    createMany?: UserCreateManyRoleInputEnvelope
    set?: UserWhereUniqueInput | UserWhereUniqueInput[]
    disconnect?: UserWhereUniqueInput | UserWhereUniqueInput[]
    delete?: UserWhereUniqueInput | UserWhereUniqueInput[]
    connect?: UserWhereUniqueInput | UserWhereUniqueInput[]
    update?: UserUpdateWithWhereUniqueWithoutRoleInput | UserUpdateWithWhereUniqueWithoutRoleInput[]
    updateMany?: UserUpdateManyWithWhereWithoutRoleInput | UserUpdateManyWithWhereWithoutRoleInput[]
    deleteMany?: UserScalarWhereInput | UserScalarWhereInput[]
  }

  export type ChatReminderHistoryDetailCreateNestedManyWithoutUserInput = {
    create?: XOR<ChatReminderHistoryDetailCreateWithoutUserInput, ChatReminderHistoryDetailUncheckedCreateWithoutUserInput> | ChatReminderHistoryDetailCreateWithoutUserInput[] | ChatReminderHistoryDetailUncheckedCreateWithoutUserInput[]
    connectOrCreate?: ChatReminderHistoryDetailCreateOrConnectWithoutUserInput | ChatReminderHistoryDetailCreateOrConnectWithoutUserInput[]
    createMany?: ChatReminderHistoryDetailCreateManyUserInputEnvelope
    connect?: ChatReminderHistoryDetailWhereUniqueInput | ChatReminderHistoryDetailWhereUniqueInput[]
  }

  export type ChatSubReminderHistoryCreateNestedManyWithoutUserInput = {
    create?: XOR<ChatSubReminderHistoryCreateWithoutUserInput, ChatSubReminderHistoryUncheckedCreateWithoutUserInput> | ChatSubReminderHistoryCreateWithoutUserInput[] | ChatSubReminderHistoryUncheckedCreateWithoutUserInput[]
    connectOrCreate?: ChatSubReminderHistoryCreateOrConnectWithoutUserInput | ChatSubReminderHistoryCreateOrConnectWithoutUserInput[]
    createMany?: ChatSubReminderHistoryCreateManyUserInputEnvelope
    connect?: ChatSubReminderHistoryWhereUniqueInput | ChatSubReminderHistoryWhereUniqueInput[]
  }

  export type GoogleMeetCredentialCreateNestedOneWithoutUserInput = {
    create?: XOR<GoogleMeetCredentialCreateWithoutUserInput, GoogleMeetCredentialUncheckedCreateWithoutUserInput>
    connectOrCreate?: GoogleMeetCredentialCreateOrConnectWithoutUserInput
    connect?: GoogleMeetCredentialWhereUniqueInput
  }

  export type GoogleMeetSessionCreateNestedManyWithoutUserInput = {
    create?: XOR<GoogleMeetSessionCreateWithoutUserInput, GoogleMeetSessionUncheckedCreateWithoutUserInput> | GoogleMeetSessionCreateWithoutUserInput[] | GoogleMeetSessionUncheckedCreateWithoutUserInput[]
    connectOrCreate?: GoogleMeetSessionCreateOrConnectWithoutUserInput | GoogleMeetSessionCreateOrConnectWithoutUserInput[]
    createMany?: GoogleMeetSessionCreateManyUserInputEnvelope
    connect?: GoogleMeetSessionWhereUniqueInput | GoogleMeetSessionWhereUniqueInput[]
  }

  export type MeetWiseCreateNestedManyWithoutAuthorInput = {
    create?: XOR<MeetWiseCreateWithoutAuthorInput, MeetWiseUncheckedCreateWithoutAuthorInput> | MeetWiseCreateWithoutAuthorInput[] | MeetWiseUncheckedCreateWithoutAuthorInput[]
    connectOrCreate?: MeetWiseCreateOrConnectWithoutAuthorInput | MeetWiseCreateOrConnectWithoutAuthorInput[]
    createMany?: MeetWiseCreateManyAuthorInputEnvelope
    connect?: MeetWiseWhereUniqueInput | MeetWiseWhereUniqueInput[]
  }

  export type NotificationCreateNestedManyWithoutUserInput = {
    create?: XOR<NotificationCreateWithoutUserInput, NotificationUncheckedCreateWithoutUserInput> | NotificationCreateWithoutUserInput[] | NotificationUncheckedCreateWithoutUserInput[]
    connectOrCreate?: NotificationCreateOrConnectWithoutUserInput | NotificationCreateOrConnectWithoutUserInput[]
    createMany?: NotificationCreateManyUserInputEnvelope
    connect?: NotificationWhereUniqueInput | NotificationWhereUniqueInput[]
  }

  export type ReminderCreateNestedManyWithoutUserInput = {
    create?: XOR<ReminderCreateWithoutUserInput, ReminderUncheckedCreateWithoutUserInput> | ReminderCreateWithoutUserInput[] | ReminderUncheckedCreateWithoutUserInput[]
    connectOrCreate?: ReminderCreateOrConnectWithoutUserInput | ReminderCreateOrConnectWithoutUserInput[]
    createMany?: ReminderCreateManyUserInputEnvelope
    connect?: ReminderWhereUniqueInput | ReminderWhereUniqueInput[]
  }

  export type FollowUpCreateNestedManyWithoutAssigneeInput = {
    create?: XOR<FollowUpCreateWithoutAssigneeInput, FollowUpUncheckedCreateWithoutAssigneeInput> | FollowUpCreateWithoutAssigneeInput[] | FollowUpUncheckedCreateWithoutAssigneeInput[]
    connectOrCreate?: FollowUpCreateOrConnectWithoutAssigneeInput | FollowUpCreateOrConnectWithoutAssigneeInput[]
    createMany?: FollowUpCreateManyAssigneeInputEnvelope
    connect?: FollowUpWhereUniqueInput | FollowUpWhereUniqueInput[]
  }

  export type FollowUpCreateNestedManyWithoutCreated_byInput = {
    create?: XOR<FollowUpCreateWithoutCreated_byInput, FollowUpUncheckedCreateWithoutCreated_byInput> | FollowUpCreateWithoutCreated_byInput[] | FollowUpUncheckedCreateWithoutCreated_byInput[]
    connectOrCreate?: FollowUpCreateOrConnectWithoutCreated_byInput | FollowUpCreateOrConnectWithoutCreated_byInput[]
    createMany?: FollowUpCreateManyCreated_byInputEnvelope
    connect?: FollowUpWhereUniqueInput | FollowUpWhereUniqueInput[]
  }

  export type RoleCreateNestedOneWithoutUsersInput = {
    create?: XOR<RoleCreateWithoutUsersInput, RoleUncheckedCreateWithoutUsersInput>
    connectOrCreate?: RoleCreateOrConnectWithoutUsersInput
    connect?: RoleWhereUniqueInput
  }

  export type ChatReminderHistoryDetailUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<ChatReminderHistoryDetailCreateWithoutUserInput, ChatReminderHistoryDetailUncheckedCreateWithoutUserInput> | ChatReminderHistoryDetailCreateWithoutUserInput[] | ChatReminderHistoryDetailUncheckedCreateWithoutUserInput[]
    connectOrCreate?: ChatReminderHistoryDetailCreateOrConnectWithoutUserInput | ChatReminderHistoryDetailCreateOrConnectWithoutUserInput[]
    createMany?: ChatReminderHistoryDetailCreateManyUserInputEnvelope
    connect?: ChatReminderHistoryDetailWhereUniqueInput | ChatReminderHistoryDetailWhereUniqueInput[]
  }

  export type ChatSubReminderHistoryUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<ChatSubReminderHistoryCreateWithoutUserInput, ChatSubReminderHistoryUncheckedCreateWithoutUserInput> | ChatSubReminderHistoryCreateWithoutUserInput[] | ChatSubReminderHistoryUncheckedCreateWithoutUserInput[]
    connectOrCreate?: ChatSubReminderHistoryCreateOrConnectWithoutUserInput | ChatSubReminderHistoryCreateOrConnectWithoutUserInput[]
    createMany?: ChatSubReminderHistoryCreateManyUserInputEnvelope
    connect?: ChatSubReminderHistoryWhereUniqueInput | ChatSubReminderHistoryWhereUniqueInput[]
  }

  export type GoogleMeetCredentialUncheckedCreateNestedOneWithoutUserInput = {
    create?: XOR<GoogleMeetCredentialCreateWithoutUserInput, GoogleMeetCredentialUncheckedCreateWithoutUserInput>
    connectOrCreate?: GoogleMeetCredentialCreateOrConnectWithoutUserInput
    connect?: GoogleMeetCredentialWhereUniqueInput
  }

  export type GoogleMeetSessionUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<GoogleMeetSessionCreateWithoutUserInput, GoogleMeetSessionUncheckedCreateWithoutUserInput> | GoogleMeetSessionCreateWithoutUserInput[] | GoogleMeetSessionUncheckedCreateWithoutUserInput[]
    connectOrCreate?: GoogleMeetSessionCreateOrConnectWithoutUserInput | GoogleMeetSessionCreateOrConnectWithoutUserInput[]
    createMany?: GoogleMeetSessionCreateManyUserInputEnvelope
    connect?: GoogleMeetSessionWhereUniqueInput | GoogleMeetSessionWhereUniqueInput[]
  }

  export type MeetWiseUncheckedCreateNestedManyWithoutAuthorInput = {
    create?: XOR<MeetWiseCreateWithoutAuthorInput, MeetWiseUncheckedCreateWithoutAuthorInput> | MeetWiseCreateWithoutAuthorInput[] | MeetWiseUncheckedCreateWithoutAuthorInput[]
    connectOrCreate?: MeetWiseCreateOrConnectWithoutAuthorInput | MeetWiseCreateOrConnectWithoutAuthorInput[]
    createMany?: MeetWiseCreateManyAuthorInputEnvelope
    connect?: MeetWiseWhereUniqueInput | MeetWiseWhereUniqueInput[]
  }

  export type NotificationUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<NotificationCreateWithoutUserInput, NotificationUncheckedCreateWithoutUserInput> | NotificationCreateWithoutUserInput[] | NotificationUncheckedCreateWithoutUserInput[]
    connectOrCreate?: NotificationCreateOrConnectWithoutUserInput | NotificationCreateOrConnectWithoutUserInput[]
    createMany?: NotificationCreateManyUserInputEnvelope
    connect?: NotificationWhereUniqueInput | NotificationWhereUniqueInput[]
  }

  export type ReminderUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<ReminderCreateWithoutUserInput, ReminderUncheckedCreateWithoutUserInput> | ReminderCreateWithoutUserInput[] | ReminderUncheckedCreateWithoutUserInput[]
    connectOrCreate?: ReminderCreateOrConnectWithoutUserInput | ReminderCreateOrConnectWithoutUserInput[]
    createMany?: ReminderCreateManyUserInputEnvelope
    connect?: ReminderWhereUniqueInput | ReminderWhereUniqueInput[]
  }

  export type FollowUpUncheckedCreateNestedManyWithoutAssigneeInput = {
    create?: XOR<FollowUpCreateWithoutAssigneeInput, FollowUpUncheckedCreateWithoutAssigneeInput> | FollowUpCreateWithoutAssigneeInput[] | FollowUpUncheckedCreateWithoutAssigneeInput[]
    connectOrCreate?: FollowUpCreateOrConnectWithoutAssigneeInput | FollowUpCreateOrConnectWithoutAssigneeInput[]
    createMany?: FollowUpCreateManyAssigneeInputEnvelope
    connect?: FollowUpWhereUniqueInput | FollowUpWhereUniqueInput[]
  }

  export type FollowUpUncheckedCreateNestedManyWithoutCreated_byInput = {
    create?: XOR<FollowUpCreateWithoutCreated_byInput, FollowUpUncheckedCreateWithoutCreated_byInput> | FollowUpCreateWithoutCreated_byInput[] | FollowUpUncheckedCreateWithoutCreated_byInput[]
    connectOrCreate?: FollowUpCreateOrConnectWithoutCreated_byInput | FollowUpCreateOrConnectWithoutCreated_byInput[]
    createMany?: FollowUpCreateManyCreated_byInputEnvelope
    connect?: FollowUpWhereUniqueInput | FollowUpWhereUniqueInput[]
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type EnumStatusUserNameFieldUpdateOperationsInput = {
    set?: $Enums.StatusUserName
  }

  export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null
  }

  export type ChatReminderHistoryDetailUpdateManyWithoutUserNestedInput = {
    create?: XOR<ChatReminderHistoryDetailCreateWithoutUserInput, ChatReminderHistoryDetailUncheckedCreateWithoutUserInput> | ChatReminderHistoryDetailCreateWithoutUserInput[] | ChatReminderHistoryDetailUncheckedCreateWithoutUserInput[]
    connectOrCreate?: ChatReminderHistoryDetailCreateOrConnectWithoutUserInput | ChatReminderHistoryDetailCreateOrConnectWithoutUserInput[]
    upsert?: ChatReminderHistoryDetailUpsertWithWhereUniqueWithoutUserInput | ChatReminderHistoryDetailUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: ChatReminderHistoryDetailCreateManyUserInputEnvelope
    set?: ChatReminderHistoryDetailWhereUniqueInput | ChatReminderHistoryDetailWhereUniqueInput[]
    disconnect?: ChatReminderHistoryDetailWhereUniqueInput | ChatReminderHistoryDetailWhereUniqueInput[]
    delete?: ChatReminderHistoryDetailWhereUniqueInput | ChatReminderHistoryDetailWhereUniqueInput[]
    connect?: ChatReminderHistoryDetailWhereUniqueInput | ChatReminderHistoryDetailWhereUniqueInput[]
    update?: ChatReminderHistoryDetailUpdateWithWhereUniqueWithoutUserInput | ChatReminderHistoryDetailUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: ChatReminderHistoryDetailUpdateManyWithWhereWithoutUserInput | ChatReminderHistoryDetailUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: ChatReminderHistoryDetailScalarWhereInput | ChatReminderHistoryDetailScalarWhereInput[]
  }

  export type ChatSubReminderHistoryUpdateManyWithoutUserNestedInput = {
    create?: XOR<ChatSubReminderHistoryCreateWithoutUserInput, ChatSubReminderHistoryUncheckedCreateWithoutUserInput> | ChatSubReminderHistoryCreateWithoutUserInput[] | ChatSubReminderHistoryUncheckedCreateWithoutUserInput[]
    connectOrCreate?: ChatSubReminderHistoryCreateOrConnectWithoutUserInput | ChatSubReminderHistoryCreateOrConnectWithoutUserInput[]
    upsert?: ChatSubReminderHistoryUpsertWithWhereUniqueWithoutUserInput | ChatSubReminderHistoryUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: ChatSubReminderHistoryCreateManyUserInputEnvelope
    set?: ChatSubReminderHistoryWhereUniqueInput | ChatSubReminderHistoryWhereUniqueInput[]
    disconnect?: ChatSubReminderHistoryWhereUniqueInput | ChatSubReminderHistoryWhereUniqueInput[]
    delete?: ChatSubReminderHistoryWhereUniqueInput | ChatSubReminderHistoryWhereUniqueInput[]
    connect?: ChatSubReminderHistoryWhereUniqueInput | ChatSubReminderHistoryWhereUniqueInput[]
    update?: ChatSubReminderHistoryUpdateWithWhereUniqueWithoutUserInput | ChatSubReminderHistoryUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: ChatSubReminderHistoryUpdateManyWithWhereWithoutUserInput | ChatSubReminderHistoryUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: ChatSubReminderHistoryScalarWhereInput | ChatSubReminderHistoryScalarWhereInput[]
  }

  export type GoogleMeetCredentialUpdateOneWithoutUserNestedInput = {
    create?: XOR<GoogleMeetCredentialCreateWithoutUserInput, GoogleMeetCredentialUncheckedCreateWithoutUserInput>
    connectOrCreate?: GoogleMeetCredentialCreateOrConnectWithoutUserInput
    upsert?: GoogleMeetCredentialUpsertWithoutUserInput
    disconnect?: GoogleMeetCredentialWhereInput | boolean
    delete?: GoogleMeetCredentialWhereInput | boolean
    connect?: GoogleMeetCredentialWhereUniqueInput
    update?: XOR<XOR<GoogleMeetCredentialUpdateToOneWithWhereWithoutUserInput, GoogleMeetCredentialUpdateWithoutUserInput>, GoogleMeetCredentialUncheckedUpdateWithoutUserInput>
  }

  export type GoogleMeetSessionUpdateManyWithoutUserNestedInput = {
    create?: XOR<GoogleMeetSessionCreateWithoutUserInput, GoogleMeetSessionUncheckedCreateWithoutUserInput> | GoogleMeetSessionCreateWithoutUserInput[] | GoogleMeetSessionUncheckedCreateWithoutUserInput[]
    connectOrCreate?: GoogleMeetSessionCreateOrConnectWithoutUserInput | GoogleMeetSessionCreateOrConnectWithoutUserInput[]
    upsert?: GoogleMeetSessionUpsertWithWhereUniqueWithoutUserInput | GoogleMeetSessionUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: GoogleMeetSessionCreateManyUserInputEnvelope
    set?: GoogleMeetSessionWhereUniqueInput | GoogleMeetSessionWhereUniqueInput[]
    disconnect?: GoogleMeetSessionWhereUniqueInput | GoogleMeetSessionWhereUniqueInput[]
    delete?: GoogleMeetSessionWhereUniqueInput | GoogleMeetSessionWhereUniqueInput[]
    connect?: GoogleMeetSessionWhereUniqueInput | GoogleMeetSessionWhereUniqueInput[]
    update?: GoogleMeetSessionUpdateWithWhereUniqueWithoutUserInput | GoogleMeetSessionUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: GoogleMeetSessionUpdateManyWithWhereWithoutUserInput | GoogleMeetSessionUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: GoogleMeetSessionScalarWhereInput | GoogleMeetSessionScalarWhereInput[]
  }

  export type MeetWiseUpdateManyWithoutAuthorNestedInput = {
    create?: XOR<MeetWiseCreateWithoutAuthorInput, MeetWiseUncheckedCreateWithoutAuthorInput> | MeetWiseCreateWithoutAuthorInput[] | MeetWiseUncheckedCreateWithoutAuthorInput[]
    connectOrCreate?: MeetWiseCreateOrConnectWithoutAuthorInput | MeetWiseCreateOrConnectWithoutAuthorInput[]
    upsert?: MeetWiseUpsertWithWhereUniqueWithoutAuthorInput | MeetWiseUpsertWithWhereUniqueWithoutAuthorInput[]
    createMany?: MeetWiseCreateManyAuthorInputEnvelope
    set?: MeetWiseWhereUniqueInput | MeetWiseWhereUniqueInput[]
    disconnect?: MeetWiseWhereUniqueInput | MeetWiseWhereUniqueInput[]
    delete?: MeetWiseWhereUniqueInput | MeetWiseWhereUniqueInput[]
    connect?: MeetWiseWhereUniqueInput | MeetWiseWhereUniqueInput[]
    update?: MeetWiseUpdateWithWhereUniqueWithoutAuthorInput | MeetWiseUpdateWithWhereUniqueWithoutAuthorInput[]
    updateMany?: MeetWiseUpdateManyWithWhereWithoutAuthorInput | MeetWiseUpdateManyWithWhereWithoutAuthorInput[]
    deleteMany?: MeetWiseScalarWhereInput | MeetWiseScalarWhereInput[]
  }

  export type NotificationUpdateManyWithoutUserNestedInput = {
    create?: XOR<NotificationCreateWithoutUserInput, NotificationUncheckedCreateWithoutUserInput> | NotificationCreateWithoutUserInput[] | NotificationUncheckedCreateWithoutUserInput[]
    connectOrCreate?: NotificationCreateOrConnectWithoutUserInput | NotificationCreateOrConnectWithoutUserInput[]
    upsert?: NotificationUpsertWithWhereUniqueWithoutUserInput | NotificationUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: NotificationCreateManyUserInputEnvelope
    set?: NotificationWhereUniqueInput | NotificationWhereUniqueInput[]
    disconnect?: NotificationWhereUniqueInput | NotificationWhereUniqueInput[]
    delete?: NotificationWhereUniqueInput | NotificationWhereUniqueInput[]
    connect?: NotificationWhereUniqueInput | NotificationWhereUniqueInput[]
    update?: NotificationUpdateWithWhereUniqueWithoutUserInput | NotificationUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: NotificationUpdateManyWithWhereWithoutUserInput | NotificationUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: NotificationScalarWhereInput | NotificationScalarWhereInput[]
  }

  export type ReminderUpdateManyWithoutUserNestedInput = {
    create?: XOR<ReminderCreateWithoutUserInput, ReminderUncheckedCreateWithoutUserInput> | ReminderCreateWithoutUserInput[] | ReminderUncheckedCreateWithoutUserInput[]
    connectOrCreate?: ReminderCreateOrConnectWithoutUserInput | ReminderCreateOrConnectWithoutUserInput[]
    upsert?: ReminderUpsertWithWhereUniqueWithoutUserInput | ReminderUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: ReminderCreateManyUserInputEnvelope
    set?: ReminderWhereUniqueInput | ReminderWhereUniqueInput[]
    disconnect?: ReminderWhereUniqueInput | ReminderWhereUniqueInput[]
    delete?: ReminderWhereUniqueInput | ReminderWhereUniqueInput[]
    connect?: ReminderWhereUniqueInput | ReminderWhereUniqueInput[]
    update?: ReminderUpdateWithWhereUniqueWithoutUserInput | ReminderUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: ReminderUpdateManyWithWhereWithoutUserInput | ReminderUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: ReminderScalarWhereInput | ReminderScalarWhereInput[]
  }

  export type FollowUpUpdateManyWithoutAssigneeNestedInput = {
    create?: XOR<FollowUpCreateWithoutAssigneeInput, FollowUpUncheckedCreateWithoutAssigneeInput> | FollowUpCreateWithoutAssigneeInput[] | FollowUpUncheckedCreateWithoutAssigneeInput[]
    connectOrCreate?: FollowUpCreateOrConnectWithoutAssigneeInput | FollowUpCreateOrConnectWithoutAssigneeInput[]
    upsert?: FollowUpUpsertWithWhereUniqueWithoutAssigneeInput | FollowUpUpsertWithWhereUniqueWithoutAssigneeInput[]
    createMany?: FollowUpCreateManyAssigneeInputEnvelope
    set?: FollowUpWhereUniqueInput | FollowUpWhereUniqueInput[]
    disconnect?: FollowUpWhereUniqueInput | FollowUpWhereUniqueInput[]
    delete?: FollowUpWhereUniqueInput | FollowUpWhereUniqueInput[]
    connect?: FollowUpWhereUniqueInput | FollowUpWhereUniqueInput[]
    update?: FollowUpUpdateWithWhereUniqueWithoutAssigneeInput | FollowUpUpdateWithWhereUniqueWithoutAssigneeInput[]
    updateMany?: FollowUpUpdateManyWithWhereWithoutAssigneeInput | FollowUpUpdateManyWithWhereWithoutAssigneeInput[]
    deleteMany?: FollowUpScalarWhereInput | FollowUpScalarWhereInput[]
  }

  export type FollowUpUpdateManyWithoutCreated_byNestedInput = {
    create?: XOR<FollowUpCreateWithoutCreated_byInput, FollowUpUncheckedCreateWithoutCreated_byInput> | FollowUpCreateWithoutCreated_byInput[] | FollowUpUncheckedCreateWithoutCreated_byInput[]
    connectOrCreate?: FollowUpCreateOrConnectWithoutCreated_byInput | FollowUpCreateOrConnectWithoutCreated_byInput[]
    upsert?: FollowUpUpsertWithWhereUniqueWithoutCreated_byInput | FollowUpUpsertWithWhereUniqueWithoutCreated_byInput[]
    createMany?: FollowUpCreateManyCreated_byInputEnvelope
    set?: FollowUpWhereUniqueInput | FollowUpWhereUniqueInput[]
    disconnect?: FollowUpWhereUniqueInput | FollowUpWhereUniqueInput[]
    delete?: FollowUpWhereUniqueInput | FollowUpWhereUniqueInput[]
    connect?: FollowUpWhereUniqueInput | FollowUpWhereUniqueInput[]
    update?: FollowUpUpdateWithWhereUniqueWithoutCreated_byInput | FollowUpUpdateWithWhereUniqueWithoutCreated_byInput[]
    updateMany?: FollowUpUpdateManyWithWhereWithoutCreated_byInput | FollowUpUpdateManyWithWhereWithoutCreated_byInput[]
    deleteMany?: FollowUpScalarWhereInput | FollowUpScalarWhereInput[]
  }

  export type RoleUpdateOneRequiredWithoutUsersNestedInput = {
    create?: XOR<RoleCreateWithoutUsersInput, RoleUncheckedCreateWithoutUsersInput>
    connectOrCreate?: RoleCreateOrConnectWithoutUsersInput
    upsert?: RoleUpsertWithoutUsersInput
    connect?: RoleWhereUniqueInput
    update?: XOR<XOR<RoleUpdateToOneWithWhereWithoutUsersInput, RoleUpdateWithoutUsersInput>, RoleUncheckedUpdateWithoutUsersInput>
  }

  export type ChatReminderHistoryDetailUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<ChatReminderHistoryDetailCreateWithoutUserInput, ChatReminderHistoryDetailUncheckedCreateWithoutUserInput> | ChatReminderHistoryDetailCreateWithoutUserInput[] | ChatReminderHistoryDetailUncheckedCreateWithoutUserInput[]
    connectOrCreate?: ChatReminderHistoryDetailCreateOrConnectWithoutUserInput | ChatReminderHistoryDetailCreateOrConnectWithoutUserInput[]
    upsert?: ChatReminderHistoryDetailUpsertWithWhereUniqueWithoutUserInput | ChatReminderHistoryDetailUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: ChatReminderHistoryDetailCreateManyUserInputEnvelope
    set?: ChatReminderHistoryDetailWhereUniqueInput | ChatReminderHistoryDetailWhereUniqueInput[]
    disconnect?: ChatReminderHistoryDetailWhereUniqueInput | ChatReminderHistoryDetailWhereUniqueInput[]
    delete?: ChatReminderHistoryDetailWhereUniqueInput | ChatReminderHistoryDetailWhereUniqueInput[]
    connect?: ChatReminderHistoryDetailWhereUniqueInput | ChatReminderHistoryDetailWhereUniqueInput[]
    update?: ChatReminderHistoryDetailUpdateWithWhereUniqueWithoutUserInput | ChatReminderHistoryDetailUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: ChatReminderHistoryDetailUpdateManyWithWhereWithoutUserInput | ChatReminderHistoryDetailUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: ChatReminderHistoryDetailScalarWhereInput | ChatReminderHistoryDetailScalarWhereInput[]
  }

  export type ChatSubReminderHistoryUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<ChatSubReminderHistoryCreateWithoutUserInput, ChatSubReminderHistoryUncheckedCreateWithoutUserInput> | ChatSubReminderHistoryCreateWithoutUserInput[] | ChatSubReminderHistoryUncheckedCreateWithoutUserInput[]
    connectOrCreate?: ChatSubReminderHistoryCreateOrConnectWithoutUserInput | ChatSubReminderHistoryCreateOrConnectWithoutUserInput[]
    upsert?: ChatSubReminderHistoryUpsertWithWhereUniqueWithoutUserInput | ChatSubReminderHistoryUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: ChatSubReminderHistoryCreateManyUserInputEnvelope
    set?: ChatSubReminderHistoryWhereUniqueInput | ChatSubReminderHistoryWhereUniqueInput[]
    disconnect?: ChatSubReminderHistoryWhereUniqueInput | ChatSubReminderHistoryWhereUniqueInput[]
    delete?: ChatSubReminderHistoryWhereUniqueInput | ChatSubReminderHistoryWhereUniqueInput[]
    connect?: ChatSubReminderHistoryWhereUniqueInput | ChatSubReminderHistoryWhereUniqueInput[]
    update?: ChatSubReminderHistoryUpdateWithWhereUniqueWithoutUserInput | ChatSubReminderHistoryUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: ChatSubReminderHistoryUpdateManyWithWhereWithoutUserInput | ChatSubReminderHistoryUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: ChatSubReminderHistoryScalarWhereInput | ChatSubReminderHistoryScalarWhereInput[]
  }

  export type GoogleMeetCredentialUncheckedUpdateOneWithoutUserNestedInput = {
    create?: XOR<GoogleMeetCredentialCreateWithoutUserInput, GoogleMeetCredentialUncheckedCreateWithoutUserInput>
    connectOrCreate?: GoogleMeetCredentialCreateOrConnectWithoutUserInput
    upsert?: GoogleMeetCredentialUpsertWithoutUserInput
    disconnect?: GoogleMeetCredentialWhereInput | boolean
    delete?: GoogleMeetCredentialWhereInput | boolean
    connect?: GoogleMeetCredentialWhereUniqueInput
    update?: XOR<XOR<GoogleMeetCredentialUpdateToOneWithWhereWithoutUserInput, GoogleMeetCredentialUpdateWithoutUserInput>, GoogleMeetCredentialUncheckedUpdateWithoutUserInput>
  }

  export type GoogleMeetSessionUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<GoogleMeetSessionCreateWithoutUserInput, GoogleMeetSessionUncheckedCreateWithoutUserInput> | GoogleMeetSessionCreateWithoutUserInput[] | GoogleMeetSessionUncheckedCreateWithoutUserInput[]
    connectOrCreate?: GoogleMeetSessionCreateOrConnectWithoutUserInput | GoogleMeetSessionCreateOrConnectWithoutUserInput[]
    upsert?: GoogleMeetSessionUpsertWithWhereUniqueWithoutUserInput | GoogleMeetSessionUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: GoogleMeetSessionCreateManyUserInputEnvelope
    set?: GoogleMeetSessionWhereUniqueInput | GoogleMeetSessionWhereUniqueInput[]
    disconnect?: GoogleMeetSessionWhereUniqueInput | GoogleMeetSessionWhereUniqueInput[]
    delete?: GoogleMeetSessionWhereUniqueInput | GoogleMeetSessionWhereUniqueInput[]
    connect?: GoogleMeetSessionWhereUniqueInput | GoogleMeetSessionWhereUniqueInput[]
    update?: GoogleMeetSessionUpdateWithWhereUniqueWithoutUserInput | GoogleMeetSessionUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: GoogleMeetSessionUpdateManyWithWhereWithoutUserInput | GoogleMeetSessionUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: GoogleMeetSessionScalarWhereInput | GoogleMeetSessionScalarWhereInput[]
  }

  export type MeetWiseUncheckedUpdateManyWithoutAuthorNestedInput = {
    create?: XOR<MeetWiseCreateWithoutAuthorInput, MeetWiseUncheckedCreateWithoutAuthorInput> | MeetWiseCreateWithoutAuthorInput[] | MeetWiseUncheckedCreateWithoutAuthorInput[]
    connectOrCreate?: MeetWiseCreateOrConnectWithoutAuthorInput | MeetWiseCreateOrConnectWithoutAuthorInput[]
    upsert?: MeetWiseUpsertWithWhereUniqueWithoutAuthorInput | MeetWiseUpsertWithWhereUniqueWithoutAuthorInput[]
    createMany?: MeetWiseCreateManyAuthorInputEnvelope
    set?: MeetWiseWhereUniqueInput | MeetWiseWhereUniqueInput[]
    disconnect?: MeetWiseWhereUniqueInput | MeetWiseWhereUniqueInput[]
    delete?: MeetWiseWhereUniqueInput | MeetWiseWhereUniqueInput[]
    connect?: MeetWiseWhereUniqueInput | MeetWiseWhereUniqueInput[]
    update?: MeetWiseUpdateWithWhereUniqueWithoutAuthorInput | MeetWiseUpdateWithWhereUniqueWithoutAuthorInput[]
    updateMany?: MeetWiseUpdateManyWithWhereWithoutAuthorInput | MeetWiseUpdateManyWithWhereWithoutAuthorInput[]
    deleteMany?: MeetWiseScalarWhereInput | MeetWiseScalarWhereInput[]
  }

  export type NotificationUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<NotificationCreateWithoutUserInput, NotificationUncheckedCreateWithoutUserInput> | NotificationCreateWithoutUserInput[] | NotificationUncheckedCreateWithoutUserInput[]
    connectOrCreate?: NotificationCreateOrConnectWithoutUserInput | NotificationCreateOrConnectWithoutUserInput[]
    upsert?: NotificationUpsertWithWhereUniqueWithoutUserInput | NotificationUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: NotificationCreateManyUserInputEnvelope
    set?: NotificationWhereUniqueInput | NotificationWhereUniqueInput[]
    disconnect?: NotificationWhereUniqueInput | NotificationWhereUniqueInput[]
    delete?: NotificationWhereUniqueInput | NotificationWhereUniqueInput[]
    connect?: NotificationWhereUniqueInput | NotificationWhereUniqueInput[]
    update?: NotificationUpdateWithWhereUniqueWithoutUserInput | NotificationUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: NotificationUpdateManyWithWhereWithoutUserInput | NotificationUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: NotificationScalarWhereInput | NotificationScalarWhereInput[]
  }

  export type ReminderUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<ReminderCreateWithoutUserInput, ReminderUncheckedCreateWithoutUserInput> | ReminderCreateWithoutUserInput[] | ReminderUncheckedCreateWithoutUserInput[]
    connectOrCreate?: ReminderCreateOrConnectWithoutUserInput | ReminderCreateOrConnectWithoutUserInput[]
    upsert?: ReminderUpsertWithWhereUniqueWithoutUserInput | ReminderUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: ReminderCreateManyUserInputEnvelope
    set?: ReminderWhereUniqueInput | ReminderWhereUniqueInput[]
    disconnect?: ReminderWhereUniqueInput | ReminderWhereUniqueInput[]
    delete?: ReminderWhereUniqueInput | ReminderWhereUniqueInput[]
    connect?: ReminderWhereUniqueInput | ReminderWhereUniqueInput[]
    update?: ReminderUpdateWithWhereUniqueWithoutUserInput | ReminderUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: ReminderUpdateManyWithWhereWithoutUserInput | ReminderUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: ReminderScalarWhereInput | ReminderScalarWhereInput[]
  }

  export type FollowUpUncheckedUpdateManyWithoutAssigneeNestedInput = {
    create?: XOR<FollowUpCreateWithoutAssigneeInput, FollowUpUncheckedCreateWithoutAssigneeInput> | FollowUpCreateWithoutAssigneeInput[] | FollowUpUncheckedCreateWithoutAssigneeInput[]
    connectOrCreate?: FollowUpCreateOrConnectWithoutAssigneeInput | FollowUpCreateOrConnectWithoutAssigneeInput[]
    upsert?: FollowUpUpsertWithWhereUniqueWithoutAssigneeInput | FollowUpUpsertWithWhereUniqueWithoutAssigneeInput[]
    createMany?: FollowUpCreateManyAssigneeInputEnvelope
    set?: FollowUpWhereUniqueInput | FollowUpWhereUniqueInput[]
    disconnect?: FollowUpWhereUniqueInput | FollowUpWhereUniqueInput[]
    delete?: FollowUpWhereUniqueInput | FollowUpWhereUniqueInput[]
    connect?: FollowUpWhereUniqueInput | FollowUpWhereUniqueInput[]
    update?: FollowUpUpdateWithWhereUniqueWithoutAssigneeInput | FollowUpUpdateWithWhereUniqueWithoutAssigneeInput[]
    updateMany?: FollowUpUpdateManyWithWhereWithoutAssigneeInput | FollowUpUpdateManyWithWhereWithoutAssigneeInput[]
    deleteMany?: FollowUpScalarWhereInput | FollowUpScalarWhereInput[]
  }

  export type FollowUpUncheckedUpdateManyWithoutCreated_byNestedInput = {
    create?: XOR<FollowUpCreateWithoutCreated_byInput, FollowUpUncheckedCreateWithoutCreated_byInput> | FollowUpCreateWithoutCreated_byInput[] | FollowUpUncheckedCreateWithoutCreated_byInput[]
    connectOrCreate?: FollowUpCreateOrConnectWithoutCreated_byInput | FollowUpCreateOrConnectWithoutCreated_byInput[]
    upsert?: FollowUpUpsertWithWhereUniqueWithoutCreated_byInput | FollowUpUpsertWithWhereUniqueWithoutCreated_byInput[]
    createMany?: FollowUpCreateManyCreated_byInputEnvelope
    set?: FollowUpWhereUniqueInput | FollowUpWhereUniqueInput[]
    disconnect?: FollowUpWhereUniqueInput | FollowUpWhereUniqueInput[]
    delete?: FollowUpWhereUniqueInput | FollowUpWhereUniqueInput[]
    connect?: FollowUpWhereUniqueInput | FollowUpWhereUniqueInput[]
    update?: FollowUpUpdateWithWhereUniqueWithoutCreated_byInput | FollowUpUpdateWithWhereUniqueWithoutCreated_byInput[]
    updateMany?: FollowUpUpdateManyWithWhereWithoutCreated_byInput | FollowUpUpdateManyWithWhereWithoutCreated_byInput[]
    deleteMany?: FollowUpScalarWhereInput | FollowUpScalarWhereInput[]
  }

  export type UserCreateNestedOneWithoutGoogle_meet_credentialInput = {
    create?: XOR<UserCreateWithoutGoogle_meet_credentialInput, UserUncheckedCreateWithoutGoogle_meet_credentialInput>
    connectOrCreate?: UserCreateOrConnectWithoutGoogle_meet_credentialInput
    connect?: UserWhereUniqueInput
  }

  export type UserUpdateOneRequiredWithoutGoogle_meet_credentialNestedInput = {
    create?: XOR<UserCreateWithoutGoogle_meet_credentialInput, UserUncheckedCreateWithoutGoogle_meet_credentialInput>
    connectOrCreate?: UserCreateOrConnectWithoutGoogle_meet_credentialInput
    upsert?: UserUpsertWithoutGoogle_meet_credentialInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutGoogle_meet_credentialInput, UserUpdateWithoutGoogle_meet_credentialInput>, UserUncheckedUpdateWithoutGoogle_meet_credentialInput>
  }

  export type UserCreateNestedOneWithoutGoogle_meet_sessionsInput = {
    create?: XOR<UserCreateWithoutGoogle_meet_sessionsInput, UserUncheckedCreateWithoutGoogle_meet_sessionsInput>
    connectOrCreate?: UserCreateOrConnectWithoutGoogle_meet_sessionsInput
    connect?: UserWhereUniqueInput
  }

  export type UserUpdateOneRequiredWithoutGoogle_meet_sessionsNestedInput = {
    create?: XOR<UserCreateWithoutGoogle_meet_sessionsInput, UserUncheckedCreateWithoutGoogle_meet_sessionsInput>
    connectOrCreate?: UserCreateOrConnectWithoutGoogle_meet_sessionsInput
    upsert?: UserUpsertWithoutGoogle_meet_sessionsInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutGoogle_meet_sessionsInput, UserUpdateWithoutGoogle_meet_sessionsInput>, UserUncheckedUpdateWithoutGoogle_meet_sessionsInput>
  }

  export type DocumentHistoryCreateNestedManyWithoutDocumentInput = {
    create?: XOR<DocumentHistoryCreateWithoutDocumentInput, DocumentHistoryUncheckedCreateWithoutDocumentInput> | DocumentHistoryCreateWithoutDocumentInput[] | DocumentHistoryUncheckedCreateWithoutDocumentInput[]
    connectOrCreate?: DocumentHistoryCreateOrConnectWithoutDocumentInput | DocumentHistoryCreateOrConnectWithoutDocumentInput[]
    createMany?: DocumentHistoryCreateManyDocumentInputEnvelope
    connect?: DocumentHistoryWhereUniqueInput | DocumentHistoryWhereUniqueInput[]
  }

  export type UserCreateNestedOneWithoutMeetwise_documentsInput = {
    create?: XOR<UserCreateWithoutMeetwise_documentsInput, UserUncheckedCreateWithoutMeetwise_documentsInput>
    connectOrCreate?: UserCreateOrConnectWithoutMeetwise_documentsInput
    connect?: UserWhereUniqueInput
  }

  export type DocumentHistoryUncheckedCreateNestedManyWithoutDocumentInput = {
    create?: XOR<DocumentHistoryCreateWithoutDocumentInput, DocumentHistoryUncheckedCreateWithoutDocumentInput> | DocumentHistoryCreateWithoutDocumentInput[] | DocumentHistoryUncheckedCreateWithoutDocumentInput[]
    connectOrCreate?: DocumentHistoryCreateOrConnectWithoutDocumentInput | DocumentHistoryCreateOrConnectWithoutDocumentInput[]
    createMany?: DocumentHistoryCreateManyDocumentInputEnvelope
    connect?: DocumentHistoryWhereUniqueInput | DocumentHistoryWhereUniqueInput[]
  }

  export type DocumentHistoryUpdateManyWithoutDocumentNestedInput = {
    create?: XOR<DocumentHistoryCreateWithoutDocumentInput, DocumentHistoryUncheckedCreateWithoutDocumentInput> | DocumentHistoryCreateWithoutDocumentInput[] | DocumentHistoryUncheckedCreateWithoutDocumentInput[]
    connectOrCreate?: DocumentHistoryCreateOrConnectWithoutDocumentInput | DocumentHistoryCreateOrConnectWithoutDocumentInput[]
    upsert?: DocumentHistoryUpsertWithWhereUniqueWithoutDocumentInput | DocumentHistoryUpsertWithWhereUniqueWithoutDocumentInput[]
    createMany?: DocumentHistoryCreateManyDocumentInputEnvelope
    set?: DocumentHistoryWhereUniqueInput | DocumentHistoryWhereUniqueInput[]
    disconnect?: DocumentHistoryWhereUniqueInput | DocumentHistoryWhereUniqueInput[]
    delete?: DocumentHistoryWhereUniqueInput | DocumentHistoryWhereUniqueInput[]
    connect?: DocumentHistoryWhereUniqueInput | DocumentHistoryWhereUniqueInput[]
    update?: DocumentHistoryUpdateWithWhereUniqueWithoutDocumentInput | DocumentHistoryUpdateWithWhereUniqueWithoutDocumentInput[]
    updateMany?: DocumentHistoryUpdateManyWithWhereWithoutDocumentInput | DocumentHistoryUpdateManyWithWhereWithoutDocumentInput[]
    deleteMany?: DocumentHistoryScalarWhereInput | DocumentHistoryScalarWhereInput[]
  }

  export type UserUpdateOneRequiredWithoutMeetwise_documentsNestedInput = {
    create?: XOR<UserCreateWithoutMeetwise_documentsInput, UserUncheckedCreateWithoutMeetwise_documentsInput>
    connectOrCreate?: UserCreateOrConnectWithoutMeetwise_documentsInput
    upsert?: UserUpsertWithoutMeetwise_documentsInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutMeetwise_documentsInput, UserUpdateWithoutMeetwise_documentsInput>, UserUncheckedUpdateWithoutMeetwise_documentsInput>
  }

  export type DocumentHistoryUncheckedUpdateManyWithoutDocumentNestedInput = {
    create?: XOR<DocumentHistoryCreateWithoutDocumentInput, DocumentHistoryUncheckedCreateWithoutDocumentInput> | DocumentHistoryCreateWithoutDocumentInput[] | DocumentHistoryUncheckedCreateWithoutDocumentInput[]
    connectOrCreate?: DocumentHistoryCreateOrConnectWithoutDocumentInput | DocumentHistoryCreateOrConnectWithoutDocumentInput[]
    upsert?: DocumentHistoryUpsertWithWhereUniqueWithoutDocumentInput | DocumentHistoryUpsertWithWhereUniqueWithoutDocumentInput[]
    createMany?: DocumentHistoryCreateManyDocumentInputEnvelope
    set?: DocumentHistoryWhereUniqueInput | DocumentHistoryWhereUniqueInput[]
    disconnect?: DocumentHistoryWhereUniqueInput | DocumentHistoryWhereUniqueInput[]
    delete?: DocumentHistoryWhereUniqueInput | DocumentHistoryWhereUniqueInput[]
    connect?: DocumentHistoryWhereUniqueInput | DocumentHistoryWhereUniqueInput[]
    update?: DocumentHistoryUpdateWithWhereUniqueWithoutDocumentInput | DocumentHistoryUpdateWithWhereUniqueWithoutDocumentInput[]
    updateMany?: DocumentHistoryUpdateManyWithWhereWithoutDocumentInput | DocumentHistoryUpdateManyWithWhereWithoutDocumentInput[]
    deleteMany?: DocumentHistoryScalarWhereInput | DocumentHistoryScalarWhereInput[]
  }

  export type MeetWiseCreateNestedOneWithoutDocument_historiesInput = {
    create?: XOR<MeetWiseCreateWithoutDocument_historiesInput, MeetWiseUncheckedCreateWithoutDocument_historiesInput>
    connectOrCreate?: MeetWiseCreateOrConnectWithoutDocument_historiesInput
    connect?: MeetWiseWhereUniqueInput
  }

  export type MeetWiseUpdateOneRequiredWithoutDocument_historiesNestedInput = {
    create?: XOR<MeetWiseCreateWithoutDocument_historiesInput, MeetWiseUncheckedCreateWithoutDocument_historiesInput>
    connectOrCreate?: MeetWiseCreateOrConnectWithoutDocument_historiesInput
    upsert?: MeetWiseUpsertWithoutDocument_historiesInput
    connect?: MeetWiseWhereUniqueInput
    update?: XOR<XOR<MeetWiseUpdateToOneWithWhereWithoutDocument_historiesInput, MeetWiseUpdateWithoutDocument_historiesInput>, MeetWiseUncheckedUpdateWithoutDocument_historiesInput>
  }

  export type UserCreateNestedOneWithoutNotificationsInput = {
    create?: XOR<UserCreateWithoutNotificationsInput, UserUncheckedCreateWithoutNotificationsInput>
    connectOrCreate?: UserCreateOrConnectWithoutNotificationsInput
    connect?: UserWhereUniqueInput
  }

  export type EnumNotificationTypeNameFieldUpdateOperationsInput = {
    set?: $Enums.NotificationTypeName
  }

  export type UserUpdateOneRequiredWithoutNotificationsNestedInput = {
    create?: XOR<UserCreateWithoutNotificationsInput, UserUncheckedCreateWithoutNotificationsInput>
    connectOrCreate?: UserCreateOrConnectWithoutNotificationsInput
    upsert?: UserUpsertWithoutNotificationsInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutNotificationsInput, UserUpdateWithoutNotificationsInput>, UserUncheckedUpdateWithoutNotificationsInput>
  }

  export type UserCreateNestedOneWithoutRemindersInput = {
    create?: XOR<UserCreateWithoutRemindersInput, UserUncheckedCreateWithoutRemindersInput>
    connectOrCreate?: UserCreateOrConnectWithoutRemindersInput
    connect?: UserWhereUniqueInput
  }

  export type EnumReminderTypeNameFieldUpdateOperationsInput = {
    set?: $Enums.ReminderTypeName
  }

  export type UserUpdateOneRequiredWithoutRemindersNestedInput = {
    create?: XOR<UserCreateWithoutRemindersInput, UserUncheckedCreateWithoutRemindersInput>
    connectOrCreate?: UserCreateOrConnectWithoutRemindersInput
    upsert?: UserUpsertWithoutRemindersInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutRemindersInput, UserUpdateWithoutRemindersInput>, UserUncheckedUpdateWithoutRemindersInput>
  }

  export type UserCreateNestedOneWithoutAssigned_follow_upsInput = {
    create?: XOR<UserCreateWithoutAssigned_follow_upsInput, UserUncheckedCreateWithoutAssigned_follow_upsInput>
    connectOrCreate?: UserCreateOrConnectWithoutAssigned_follow_upsInput
    connect?: UserWhereUniqueInput
  }

  export type UserCreateNestedOneWithoutCreated_follow_upsInput = {
    create?: XOR<UserCreateWithoutCreated_follow_upsInput, UserUncheckedCreateWithoutCreated_follow_upsInput>
    connectOrCreate?: UserCreateOrConnectWithoutCreated_follow_upsInput
    connect?: UserWhereUniqueInput
  }

  export type TaskCreateNestedManyWithoutFollow_upInput = {
    create?: XOR<TaskCreateWithoutFollow_upInput, TaskUncheckedCreateWithoutFollow_upInput> | TaskCreateWithoutFollow_upInput[] | TaskUncheckedCreateWithoutFollow_upInput[]
    connectOrCreate?: TaskCreateOrConnectWithoutFollow_upInput | TaskCreateOrConnectWithoutFollow_upInput[]
    createMany?: TaskCreateManyFollow_upInputEnvelope
    connect?: TaskWhereUniqueInput | TaskWhereUniqueInput[]
  }

  export type TaskUncheckedCreateNestedManyWithoutFollow_upInput = {
    create?: XOR<TaskCreateWithoutFollow_upInput, TaskUncheckedCreateWithoutFollow_upInput> | TaskCreateWithoutFollow_upInput[] | TaskUncheckedCreateWithoutFollow_upInput[]
    connectOrCreate?: TaskCreateOrConnectWithoutFollow_upInput | TaskCreateOrConnectWithoutFollow_upInput[]
    createMany?: TaskCreateManyFollow_upInputEnvelope
    connect?: TaskWhereUniqueInput | TaskWhereUniqueInput[]
  }

  export type EnumFollowUpPriorityNameFieldUpdateOperationsInput = {
    set?: $Enums.FollowUpPriorityName
  }

  export type EnumFollowUpStatusNameFieldUpdateOperationsInput = {
    set?: $Enums.FollowUpStatusName
  }

  export type UserUpdateOneWithoutAssigned_follow_upsNestedInput = {
    create?: XOR<UserCreateWithoutAssigned_follow_upsInput, UserUncheckedCreateWithoutAssigned_follow_upsInput>
    connectOrCreate?: UserCreateOrConnectWithoutAssigned_follow_upsInput
    upsert?: UserUpsertWithoutAssigned_follow_upsInput
    disconnect?: UserWhereInput | boolean
    delete?: UserWhereInput | boolean
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutAssigned_follow_upsInput, UserUpdateWithoutAssigned_follow_upsInput>, UserUncheckedUpdateWithoutAssigned_follow_upsInput>
  }

  export type UserUpdateOneRequiredWithoutCreated_follow_upsNestedInput = {
    create?: XOR<UserCreateWithoutCreated_follow_upsInput, UserUncheckedCreateWithoutCreated_follow_upsInput>
    connectOrCreate?: UserCreateOrConnectWithoutCreated_follow_upsInput
    upsert?: UserUpsertWithoutCreated_follow_upsInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutCreated_follow_upsInput, UserUpdateWithoutCreated_follow_upsInput>, UserUncheckedUpdateWithoutCreated_follow_upsInput>
  }

  export type TaskUpdateManyWithoutFollow_upNestedInput = {
    create?: XOR<TaskCreateWithoutFollow_upInput, TaskUncheckedCreateWithoutFollow_upInput> | TaskCreateWithoutFollow_upInput[] | TaskUncheckedCreateWithoutFollow_upInput[]
    connectOrCreate?: TaskCreateOrConnectWithoutFollow_upInput | TaskCreateOrConnectWithoutFollow_upInput[]
    upsert?: TaskUpsertWithWhereUniqueWithoutFollow_upInput | TaskUpsertWithWhereUniqueWithoutFollow_upInput[]
    createMany?: TaskCreateManyFollow_upInputEnvelope
    set?: TaskWhereUniqueInput | TaskWhereUniqueInput[]
    disconnect?: TaskWhereUniqueInput | TaskWhereUniqueInput[]
    delete?: TaskWhereUniqueInput | TaskWhereUniqueInput[]
    connect?: TaskWhereUniqueInput | TaskWhereUniqueInput[]
    update?: TaskUpdateWithWhereUniqueWithoutFollow_upInput | TaskUpdateWithWhereUniqueWithoutFollow_upInput[]
    updateMany?: TaskUpdateManyWithWhereWithoutFollow_upInput | TaskUpdateManyWithWhereWithoutFollow_upInput[]
    deleteMany?: TaskScalarWhereInput | TaskScalarWhereInput[]
  }

  export type TaskUncheckedUpdateManyWithoutFollow_upNestedInput = {
    create?: XOR<TaskCreateWithoutFollow_upInput, TaskUncheckedCreateWithoutFollow_upInput> | TaskCreateWithoutFollow_upInput[] | TaskUncheckedCreateWithoutFollow_upInput[]
    connectOrCreate?: TaskCreateOrConnectWithoutFollow_upInput | TaskCreateOrConnectWithoutFollow_upInput[]
    upsert?: TaskUpsertWithWhereUniqueWithoutFollow_upInput | TaskUpsertWithWhereUniqueWithoutFollow_upInput[]
    createMany?: TaskCreateManyFollow_upInputEnvelope
    set?: TaskWhereUniqueInput | TaskWhereUniqueInput[]
    disconnect?: TaskWhereUniqueInput | TaskWhereUniqueInput[]
    delete?: TaskWhereUniqueInput | TaskWhereUniqueInput[]
    connect?: TaskWhereUniqueInput | TaskWhereUniqueInput[]
    update?: TaskUpdateWithWhereUniqueWithoutFollow_upInput | TaskUpdateWithWhereUniqueWithoutFollow_upInput[]
    updateMany?: TaskUpdateManyWithWhereWithoutFollow_upInput | TaskUpdateManyWithWhereWithoutFollow_upInput[]
    deleteMany?: TaskScalarWhereInput | TaskScalarWhereInput[]
  }

  export type FollowUpCreateNestedOneWithoutTasksInput = {
    create?: XOR<FollowUpCreateWithoutTasksInput, FollowUpUncheckedCreateWithoutTasksInput>
    connectOrCreate?: FollowUpCreateOrConnectWithoutTasksInput
    connect?: FollowUpWhereUniqueInput
  }

  export type FollowUpUpdateOneRequiredWithoutTasksNestedInput = {
    create?: XOR<FollowUpCreateWithoutTasksInput, FollowUpUncheckedCreateWithoutTasksInput>
    connectOrCreate?: FollowUpCreateOrConnectWithoutTasksInput
    upsert?: FollowUpUpsertWithoutTasksInput
    connect?: FollowUpWhereUniqueInput
    update?: XOR<XOR<FollowUpUpdateToOneWithWhereWithoutTasksInput, FollowUpUpdateWithoutTasksInput>, FollowUpUncheckedUpdateWithoutTasksInput>
  }

  export type ChatReminderHistoryDetailCreateNestedManyWithoutParent_chatInput = {
    create?: XOR<ChatReminderHistoryDetailCreateWithoutParent_chatInput, ChatReminderHistoryDetailUncheckedCreateWithoutParent_chatInput> | ChatReminderHistoryDetailCreateWithoutParent_chatInput[] | ChatReminderHistoryDetailUncheckedCreateWithoutParent_chatInput[]
    connectOrCreate?: ChatReminderHistoryDetailCreateOrConnectWithoutParent_chatInput | ChatReminderHistoryDetailCreateOrConnectWithoutParent_chatInput[]
    createMany?: ChatReminderHistoryDetailCreateManyParent_chatInputEnvelope
    connect?: ChatReminderHistoryDetailWhereUniqueInput | ChatReminderHistoryDetailWhereUniqueInput[]
  }

  export type UserCreateNestedOneWithoutChat_sub_reminder_historiesInput = {
    create?: XOR<UserCreateWithoutChat_sub_reminder_historiesInput, UserUncheckedCreateWithoutChat_sub_reminder_historiesInput>
    connectOrCreate?: UserCreateOrConnectWithoutChat_sub_reminder_historiesInput
    connect?: UserWhereUniqueInput
  }

  export type ChatReminderHistoryDetailUncheckedCreateNestedManyWithoutParent_chatInput = {
    create?: XOR<ChatReminderHistoryDetailCreateWithoutParent_chatInput, ChatReminderHistoryDetailUncheckedCreateWithoutParent_chatInput> | ChatReminderHistoryDetailCreateWithoutParent_chatInput[] | ChatReminderHistoryDetailUncheckedCreateWithoutParent_chatInput[]
    connectOrCreate?: ChatReminderHistoryDetailCreateOrConnectWithoutParent_chatInput | ChatReminderHistoryDetailCreateOrConnectWithoutParent_chatInput[]
    createMany?: ChatReminderHistoryDetailCreateManyParent_chatInputEnvelope
    connect?: ChatReminderHistoryDetailWhereUniqueInput | ChatReminderHistoryDetailWhereUniqueInput[]
  }

  export type ChatReminderHistoryDetailUpdateManyWithoutParent_chatNestedInput = {
    create?: XOR<ChatReminderHistoryDetailCreateWithoutParent_chatInput, ChatReminderHistoryDetailUncheckedCreateWithoutParent_chatInput> | ChatReminderHistoryDetailCreateWithoutParent_chatInput[] | ChatReminderHistoryDetailUncheckedCreateWithoutParent_chatInput[]
    connectOrCreate?: ChatReminderHistoryDetailCreateOrConnectWithoutParent_chatInput | ChatReminderHistoryDetailCreateOrConnectWithoutParent_chatInput[]
    upsert?: ChatReminderHistoryDetailUpsertWithWhereUniqueWithoutParent_chatInput | ChatReminderHistoryDetailUpsertWithWhereUniqueWithoutParent_chatInput[]
    createMany?: ChatReminderHistoryDetailCreateManyParent_chatInputEnvelope
    set?: ChatReminderHistoryDetailWhereUniqueInput | ChatReminderHistoryDetailWhereUniqueInput[]
    disconnect?: ChatReminderHistoryDetailWhereUniqueInput | ChatReminderHistoryDetailWhereUniqueInput[]
    delete?: ChatReminderHistoryDetailWhereUniqueInput | ChatReminderHistoryDetailWhereUniqueInput[]
    connect?: ChatReminderHistoryDetailWhereUniqueInput | ChatReminderHistoryDetailWhereUniqueInput[]
    update?: ChatReminderHistoryDetailUpdateWithWhereUniqueWithoutParent_chatInput | ChatReminderHistoryDetailUpdateWithWhereUniqueWithoutParent_chatInput[]
    updateMany?: ChatReminderHistoryDetailUpdateManyWithWhereWithoutParent_chatInput | ChatReminderHistoryDetailUpdateManyWithWhereWithoutParent_chatInput[]
    deleteMany?: ChatReminderHistoryDetailScalarWhereInput | ChatReminderHistoryDetailScalarWhereInput[]
  }

  export type UserUpdateOneRequiredWithoutChat_sub_reminder_historiesNestedInput = {
    create?: XOR<UserCreateWithoutChat_sub_reminder_historiesInput, UserUncheckedCreateWithoutChat_sub_reminder_historiesInput>
    connectOrCreate?: UserCreateOrConnectWithoutChat_sub_reminder_historiesInput
    upsert?: UserUpsertWithoutChat_sub_reminder_historiesInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutChat_sub_reminder_historiesInput, UserUpdateWithoutChat_sub_reminder_historiesInput>, UserUncheckedUpdateWithoutChat_sub_reminder_historiesInput>
  }

  export type ChatReminderHistoryDetailUncheckedUpdateManyWithoutParent_chatNestedInput = {
    create?: XOR<ChatReminderHistoryDetailCreateWithoutParent_chatInput, ChatReminderHistoryDetailUncheckedCreateWithoutParent_chatInput> | ChatReminderHistoryDetailCreateWithoutParent_chatInput[] | ChatReminderHistoryDetailUncheckedCreateWithoutParent_chatInput[]
    connectOrCreate?: ChatReminderHistoryDetailCreateOrConnectWithoutParent_chatInput | ChatReminderHistoryDetailCreateOrConnectWithoutParent_chatInput[]
    upsert?: ChatReminderHistoryDetailUpsertWithWhereUniqueWithoutParent_chatInput | ChatReminderHistoryDetailUpsertWithWhereUniqueWithoutParent_chatInput[]
    createMany?: ChatReminderHistoryDetailCreateManyParent_chatInputEnvelope
    set?: ChatReminderHistoryDetailWhereUniqueInput | ChatReminderHistoryDetailWhereUniqueInput[]
    disconnect?: ChatReminderHistoryDetailWhereUniqueInput | ChatReminderHistoryDetailWhereUniqueInput[]
    delete?: ChatReminderHistoryDetailWhereUniqueInput | ChatReminderHistoryDetailWhereUniqueInput[]
    connect?: ChatReminderHistoryDetailWhereUniqueInput | ChatReminderHistoryDetailWhereUniqueInput[]
    update?: ChatReminderHistoryDetailUpdateWithWhereUniqueWithoutParent_chatInput | ChatReminderHistoryDetailUpdateWithWhereUniqueWithoutParent_chatInput[]
    updateMany?: ChatReminderHistoryDetailUpdateManyWithWhereWithoutParent_chatInput | ChatReminderHistoryDetailUpdateManyWithWhereWithoutParent_chatInput[]
    deleteMany?: ChatReminderHistoryDetailScalarWhereInput | ChatReminderHistoryDetailScalarWhereInput[]
  }

  export type ChatSubReminderHistoryCreateNestedOneWithoutDetailsInput = {
    create?: XOR<ChatSubReminderHistoryCreateWithoutDetailsInput, ChatSubReminderHistoryUncheckedCreateWithoutDetailsInput>
    connectOrCreate?: ChatSubReminderHistoryCreateOrConnectWithoutDetailsInput
    connect?: ChatSubReminderHistoryWhereUniqueInput
  }

  export type UserCreateNestedOneWithoutChat_reminder_detailsInput = {
    create?: XOR<UserCreateWithoutChat_reminder_detailsInput, UserUncheckedCreateWithoutChat_reminder_detailsInput>
    connectOrCreate?: UserCreateOrConnectWithoutChat_reminder_detailsInput
    connect?: UserWhereUniqueInput
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type ChatSubReminderHistoryUpdateOneRequiredWithoutDetailsNestedInput = {
    create?: XOR<ChatSubReminderHistoryCreateWithoutDetailsInput, ChatSubReminderHistoryUncheckedCreateWithoutDetailsInput>
    connectOrCreate?: ChatSubReminderHistoryCreateOrConnectWithoutDetailsInput
    upsert?: ChatSubReminderHistoryUpsertWithoutDetailsInput
    connect?: ChatSubReminderHistoryWhereUniqueInput
    update?: XOR<XOR<ChatSubReminderHistoryUpdateToOneWithWhereWithoutDetailsInput, ChatSubReminderHistoryUpdateWithoutDetailsInput>, ChatSubReminderHistoryUncheckedUpdateWithoutDetailsInput>
  }

  export type UserUpdateOneRequiredWithoutChat_reminder_detailsNestedInput = {
    create?: XOR<UserCreateWithoutChat_reminder_detailsInput, UserUncheckedCreateWithoutChat_reminder_detailsInput>
    connectOrCreate?: UserCreateOrConnectWithoutChat_reminder_detailsInput
    upsert?: UserUpsertWithoutChat_reminder_detailsInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutChat_reminder_detailsInput, UserUpdateWithoutChat_reminder_detailsInput>, UserUncheckedUpdateWithoutChat_reminder_detailsInput>
  }

  export type NullableEnumNotificationTypeNameFieldUpdateOperationsInput = {
    set?: $Enums.NotificationTypeName | null
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedBoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedBoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedEnumStatusUserNameFilter<$PrismaModel = never> = {
    equals?: $Enums.StatusUserName | EnumStatusUserNameFieldRefInput<$PrismaModel>
    in?: $Enums.StatusUserName[] | ListEnumStatusUserNameFieldRefInput<$PrismaModel>
    notIn?: $Enums.StatusUserName[] | ListEnumStatusUserNameFieldRefInput<$PrismaModel>
    not?: NestedEnumStatusUserNameFilter<$PrismaModel> | $Enums.StatusUserName
  }

  export type NestedDateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedEnumStatusUserNameWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.StatusUserName | EnumStatusUserNameFieldRefInput<$PrismaModel>
    in?: $Enums.StatusUserName[] | ListEnumStatusUserNameFieldRefInput<$PrismaModel>
    notIn?: $Enums.StatusUserName[] | ListEnumStatusUserNameFieldRefInput<$PrismaModel>
    not?: NestedEnumStatusUserNameWithAggregatesFilter<$PrismaModel> | $Enums.StatusUserName
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumStatusUserNameFilter<$PrismaModel>
    _max?: NestedEnumStatusUserNameFilter<$PrismaModel>
  }

  export type NestedDateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type NestedEnumNotificationTypeNameFilter<$PrismaModel = never> = {
    equals?: $Enums.NotificationTypeName | EnumNotificationTypeNameFieldRefInput<$PrismaModel>
    in?: $Enums.NotificationTypeName[] | ListEnumNotificationTypeNameFieldRefInput<$PrismaModel>
    notIn?: $Enums.NotificationTypeName[] | ListEnumNotificationTypeNameFieldRefInput<$PrismaModel>
    not?: NestedEnumNotificationTypeNameFilter<$PrismaModel> | $Enums.NotificationTypeName
  }

  export type NestedEnumNotificationTypeNameWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.NotificationTypeName | EnumNotificationTypeNameFieldRefInput<$PrismaModel>
    in?: $Enums.NotificationTypeName[] | ListEnumNotificationTypeNameFieldRefInput<$PrismaModel>
    notIn?: $Enums.NotificationTypeName[] | ListEnumNotificationTypeNameFieldRefInput<$PrismaModel>
    not?: NestedEnumNotificationTypeNameWithAggregatesFilter<$PrismaModel> | $Enums.NotificationTypeName
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumNotificationTypeNameFilter<$PrismaModel>
    _max?: NestedEnumNotificationTypeNameFilter<$PrismaModel>
  }

  export type NestedEnumReminderTypeNameFilter<$PrismaModel = never> = {
    equals?: $Enums.ReminderTypeName | EnumReminderTypeNameFieldRefInput<$PrismaModel>
    in?: $Enums.ReminderTypeName[] | ListEnumReminderTypeNameFieldRefInput<$PrismaModel>
    notIn?: $Enums.ReminderTypeName[] | ListEnumReminderTypeNameFieldRefInput<$PrismaModel>
    not?: NestedEnumReminderTypeNameFilter<$PrismaModel> | $Enums.ReminderTypeName
  }

  export type NestedEnumReminderTypeNameWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ReminderTypeName | EnumReminderTypeNameFieldRefInput<$PrismaModel>
    in?: $Enums.ReminderTypeName[] | ListEnumReminderTypeNameFieldRefInput<$PrismaModel>
    notIn?: $Enums.ReminderTypeName[] | ListEnumReminderTypeNameFieldRefInput<$PrismaModel>
    not?: NestedEnumReminderTypeNameWithAggregatesFilter<$PrismaModel> | $Enums.ReminderTypeName
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumReminderTypeNameFilter<$PrismaModel>
    _max?: NestedEnumReminderTypeNameFilter<$PrismaModel>
  }

  export type NestedEnumFollowUpPriorityNameFilter<$PrismaModel = never> = {
    equals?: $Enums.FollowUpPriorityName | EnumFollowUpPriorityNameFieldRefInput<$PrismaModel>
    in?: $Enums.FollowUpPriorityName[] | ListEnumFollowUpPriorityNameFieldRefInput<$PrismaModel>
    notIn?: $Enums.FollowUpPriorityName[] | ListEnumFollowUpPriorityNameFieldRefInput<$PrismaModel>
    not?: NestedEnumFollowUpPriorityNameFilter<$PrismaModel> | $Enums.FollowUpPriorityName
  }

  export type NestedEnumFollowUpStatusNameFilter<$PrismaModel = never> = {
    equals?: $Enums.FollowUpStatusName | EnumFollowUpStatusNameFieldRefInput<$PrismaModel>
    in?: $Enums.FollowUpStatusName[] | ListEnumFollowUpStatusNameFieldRefInput<$PrismaModel>
    notIn?: $Enums.FollowUpStatusName[] | ListEnumFollowUpStatusNameFieldRefInput<$PrismaModel>
    not?: NestedEnumFollowUpStatusNameFilter<$PrismaModel> | $Enums.FollowUpStatusName
  }

  export type NestedEnumFollowUpPriorityNameWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.FollowUpPriorityName | EnumFollowUpPriorityNameFieldRefInput<$PrismaModel>
    in?: $Enums.FollowUpPriorityName[] | ListEnumFollowUpPriorityNameFieldRefInput<$PrismaModel>
    notIn?: $Enums.FollowUpPriorityName[] | ListEnumFollowUpPriorityNameFieldRefInput<$PrismaModel>
    not?: NestedEnumFollowUpPriorityNameWithAggregatesFilter<$PrismaModel> | $Enums.FollowUpPriorityName
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumFollowUpPriorityNameFilter<$PrismaModel>
    _max?: NestedEnumFollowUpPriorityNameFilter<$PrismaModel>
  }

  export type NestedEnumFollowUpStatusNameWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.FollowUpStatusName | EnumFollowUpStatusNameFieldRefInput<$PrismaModel>
    in?: $Enums.FollowUpStatusName[] | ListEnumFollowUpStatusNameFieldRefInput<$PrismaModel>
    notIn?: $Enums.FollowUpStatusName[] | ListEnumFollowUpStatusNameFieldRefInput<$PrismaModel>
    not?: NestedEnumFollowUpStatusNameWithAggregatesFilter<$PrismaModel> | $Enums.FollowUpStatusName
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumFollowUpStatusNameFilter<$PrismaModel>
    _max?: NestedEnumFollowUpStatusNameFilter<$PrismaModel>
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedEnumNotificationTypeNameNullableFilter<$PrismaModel = never> = {
    equals?: $Enums.NotificationTypeName | EnumNotificationTypeNameFieldRefInput<$PrismaModel> | null
    in?: $Enums.NotificationTypeName[] | ListEnumNotificationTypeNameFieldRefInput<$PrismaModel> | null
    notIn?: $Enums.NotificationTypeName[] | ListEnumNotificationTypeNameFieldRefInput<$PrismaModel> | null
    not?: NestedEnumNotificationTypeNameNullableFilter<$PrismaModel> | $Enums.NotificationTypeName | null
  }

  export type NestedEnumNotificationTypeNameNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.NotificationTypeName | EnumNotificationTypeNameFieldRefInput<$PrismaModel> | null
    in?: $Enums.NotificationTypeName[] | ListEnumNotificationTypeNameFieldRefInput<$PrismaModel> | null
    notIn?: $Enums.NotificationTypeName[] | ListEnumNotificationTypeNameFieldRefInput<$PrismaModel> | null
    not?: NestedEnumNotificationTypeNameNullableWithAggregatesFilter<$PrismaModel> | $Enums.NotificationTypeName | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedEnumNotificationTypeNameNullableFilter<$PrismaModel>
    _max?: NestedEnumNotificationTypeNameNullableFilter<$PrismaModel>
  }

  export type UserCreateWithoutRoleInput = {
    id?: string
    username: string
    address?: string | null
    email: string
    password_hash: string
    phone_number?: string | null
    profile_picture?: string | null
    status?: $Enums.StatusUserName
    is_verified?: boolean
    created_at?: Date | string
    updated_at?: Date | string
    deleted_at?: Date | string | null
    chat_reminder_details?: ChatReminderHistoryDetailCreateNestedManyWithoutUserInput
    chat_sub_reminder_histories?: ChatSubReminderHistoryCreateNestedManyWithoutUserInput
    google_meet_credential?: GoogleMeetCredentialCreateNestedOneWithoutUserInput
    google_meet_sessions?: GoogleMeetSessionCreateNestedManyWithoutUserInput
    meetwise_documents?: MeetWiseCreateNestedManyWithoutAuthorInput
    notifications?: NotificationCreateNestedManyWithoutUserInput
    reminders?: ReminderCreateNestedManyWithoutUserInput
    assigned_follow_ups?: FollowUpCreateNestedManyWithoutAssigneeInput
    created_follow_ups?: FollowUpCreateNestedManyWithoutCreated_byInput
  }

  export type UserUncheckedCreateWithoutRoleInput = {
    id?: string
    username: string
    address?: string | null
    email: string
    password_hash: string
    phone_number?: string | null
    profile_picture?: string | null
    status?: $Enums.StatusUserName
    is_verified?: boolean
    created_at?: Date | string
    updated_at?: Date | string
    deleted_at?: Date | string | null
    chat_reminder_details?: ChatReminderHistoryDetailUncheckedCreateNestedManyWithoutUserInput
    chat_sub_reminder_histories?: ChatSubReminderHistoryUncheckedCreateNestedManyWithoutUserInput
    google_meet_credential?: GoogleMeetCredentialUncheckedCreateNestedOneWithoutUserInput
    google_meet_sessions?: GoogleMeetSessionUncheckedCreateNestedManyWithoutUserInput
    meetwise_documents?: MeetWiseUncheckedCreateNestedManyWithoutAuthorInput
    notifications?: NotificationUncheckedCreateNestedManyWithoutUserInput
    reminders?: ReminderUncheckedCreateNestedManyWithoutUserInput
    assigned_follow_ups?: FollowUpUncheckedCreateNestedManyWithoutAssigneeInput
    created_follow_ups?: FollowUpUncheckedCreateNestedManyWithoutCreated_byInput
  }

  export type UserCreateOrConnectWithoutRoleInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutRoleInput, UserUncheckedCreateWithoutRoleInput>
  }

  export type UserCreateManyRoleInputEnvelope = {
    data: UserCreateManyRoleInput | UserCreateManyRoleInput[]
    skipDuplicates?: boolean
  }

  export type UserUpsertWithWhereUniqueWithoutRoleInput = {
    where: UserWhereUniqueInput
    update: XOR<UserUpdateWithoutRoleInput, UserUncheckedUpdateWithoutRoleInput>
    create: XOR<UserCreateWithoutRoleInput, UserUncheckedCreateWithoutRoleInput>
  }

  export type UserUpdateWithWhereUniqueWithoutRoleInput = {
    where: UserWhereUniqueInput
    data: XOR<UserUpdateWithoutRoleInput, UserUncheckedUpdateWithoutRoleInput>
  }

  export type UserUpdateManyWithWhereWithoutRoleInput = {
    where: UserScalarWhereInput
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyWithoutRoleInput>
  }

  export type UserScalarWhereInput = {
    AND?: UserScalarWhereInput | UserScalarWhereInput[]
    OR?: UserScalarWhereInput[]
    NOT?: UserScalarWhereInput | UserScalarWhereInput[]
    id?: StringFilter<"User"> | string
    username?: StringFilter<"User"> | string
    address?: StringNullableFilter<"User"> | string | null
    email?: StringFilter<"User"> | string
    password_hash?: StringFilter<"User"> | string
    phone_number?: StringNullableFilter<"User"> | string | null
    profile_picture?: StringNullableFilter<"User"> | string | null
    status?: EnumStatusUserNameFilter<"User"> | $Enums.StatusUserName
    is_verified?: BoolFilter<"User"> | boolean
    role_id?: StringFilter<"User"> | string
    created_at?: DateTimeFilter<"User"> | Date | string
    updated_at?: DateTimeFilter<"User"> | Date | string
    deleted_at?: DateTimeNullableFilter<"User"> | Date | string | null
  }

  export type ChatReminderHistoryDetailCreateWithoutUserInput = {
    id?: string
    message: string
    message_length: number
    created_at?: Date | string
    parent_chat: ChatSubReminderHistoryCreateNestedOneWithoutDetailsInput
  }

  export type ChatReminderHistoryDetailUncheckedCreateWithoutUserInput = {
    id?: string
    message: string
    message_length: number
    parent_chat_id: string
    created_at?: Date | string
  }

  export type ChatReminderHistoryDetailCreateOrConnectWithoutUserInput = {
    where: ChatReminderHistoryDetailWhereUniqueInput
    create: XOR<ChatReminderHistoryDetailCreateWithoutUserInput, ChatReminderHistoryDetailUncheckedCreateWithoutUserInput>
  }

  export type ChatReminderHistoryDetailCreateManyUserInputEnvelope = {
    data: ChatReminderHistoryDetailCreateManyUserInput | ChatReminderHistoryDetailCreateManyUserInput[]
    skipDuplicates?: boolean
  }

  export type ChatSubReminderHistoryCreateWithoutUserInput = {
    id?: string
    title: string
    created_at?: Date | string
    updated_at?: Date | string
    deleted_at?: Date | string | null
    details?: ChatReminderHistoryDetailCreateNestedManyWithoutParent_chatInput
  }

  export type ChatSubReminderHistoryUncheckedCreateWithoutUserInput = {
    id?: string
    title: string
    created_at?: Date | string
    updated_at?: Date | string
    deleted_at?: Date | string | null
    details?: ChatReminderHistoryDetailUncheckedCreateNestedManyWithoutParent_chatInput
  }

  export type ChatSubReminderHistoryCreateOrConnectWithoutUserInput = {
    where: ChatSubReminderHistoryWhereUniqueInput
    create: XOR<ChatSubReminderHistoryCreateWithoutUserInput, ChatSubReminderHistoryUncheckedCreateWithoutUserInput>
  }

  export type ChatSubReminderHistoryCreateManyUserInputEnvelope = {
    data: ChatSubReminderHistoryCreateManyUserInput | ChatSubReminderHistoryCreateManyUserInput[]
    skipDuplicates?: boolean
  }

  export type GoogleMeetCredentialCreateWithoutUserInput = {
    id?: string
    encrypted_tokens?: string | null
    oauth_state_hash?: string | null
    oauth_state_expires_at?: Date | string | null
    created_at?: Date | string
    updated_at?: Date | string
  }

  export type GoogleMeetCredentialUncheckedCreateWithoutUserInput = {
    id?: string
    encrypted_tokens?: string | null
    oauth_state_hash?: string | null
    oauth_state_expires_at?: Date | string | null
    created_at?: Date | string
    updated_at?: Date | string
  }

  export type GoogleMeetCredentialCreateOrConnectWithoutUserInput = {
    where: GoogleMeetCredentialWhereUniqueInput
    create: XOR<GoogleMeetCredentialCreateWithoutUserInput, GoogleMeetCredentialUncheckedCreateWithoutUserInput>
  }

  export type GoogleMeetSessionCreateWithoutUserInput = {
    id?: string
    space_name: string
    meeting_uri: string
    meeting_code?: string | null
    title: string
    created_at?: Date | string
    updated_at?: Date | string
  }

  export type GoogleMeetSessionUncheckedCreateWithoutUserInput = {
    id?: string
    space_name: string
    meeting_uri: string
    meeting_code?: string | null
    title: string
    created_at?: Date | string
    updated_at?: Date | string
  }

  export type GoogleMeetSessionCreateOrConnectWithoutUserInput = {
    where: GoogleMeetSessionWhereUniqueInput
    create: XOR<GoogleMeetSessionCreateWithoutUserInput, GoogleMeetSessionUncheckedCreateWithoutUserInput>
  }

  export type GoogleMeetSessionCreateManyUserInputEnvelope = {
    data: GoogleMeetSessionCreateManyUserInput | GoogleMeetSessionCreateManyUserInput[]
    skipDuplicates?: boolean
  }

  export type MeetWiseCreateWithoutAuthorInput = {
    id?: string
    name_document: string
    text?: string | null
    pdf_path?: string | null
    is_deleted?: boolean
    created_at?: Date | string
    updated_at?: Date | string
    deleted_at?: Date | string | null
    document_histories?: DocumentHistoryCreateNestedManyWithoutDocumentInput
  }

  export type MeetWiseUncheckedCreateWithoutAuthorInput = {
    id?: string
    name_document: string
    text?: string | null
    pdf_path?: string | null
    is_deleted?: boolean
    created_at?: Date | string
    updated_at?: Date | string
    deleted_at?: Date | string | null
    document_histories?: DocumentHistoryUncheckedCreateNestedManyWithoutDocumentInput
  }

  export type MeetWiseCreateOrConnectWithoutAuthorInput = {
    where: MeetWiseWhereUniqueInput
    create: XOR<MeetWiseCreateWithoutAuthorInput, MeetWiseUncheckedCreateWithoutAuthorInput>
  }

  export type MeetWiseCreateManyAuthorInputEnvelope = {
    data: MeetWiseCreateManyAuthorInput | MeetWiseCreateManyAuthorInput[]
    skipDuplicates?: boolean
  }

  export type NotificationCreateWithoutUserInput = {
    id?: string
    title: string
    message: string
    type: $Enums.NotificationTypeName
    is_read?: boolean
    is_deleted?: boolean
    created_at?: Date | string
    updated_at?: Date | string
    deleted_at?: Date | string | null
  }

  export type NotificationUncheckedCreateWithoutUserInput = {
    id?: string
    title: string
    message: string
    type: $Enums.NotificationTypeName
    is_read?: boolean
    is_deleted?: boolean
    created_at?: Date | string
    updated_at?: Date | string
    deleted_at?: Date | string | null
  }

  export type NotificationCreateOrConnectWithoutUserInput = {
    where: NotificationWhereUniqueInput
    create: XOR<NotificationCreateWithoutUserInput, NotificationUncheckedCreateWithoutUserInput>
  }

  export type NotificationCreateManyUserInputEnvelope = {
    data: NotificationCreateManyUserInput | NotificationCreateManyUserInput[]
    skipDuplicates?: boolean
  }

  export type ReminderCreateWithoutUserInput = {
    id?: string
    title: string
    timeline_activity: Date | string
    type: $Enums.ReminderTypeName
    is_deleted?: boolean
    created_at?: Date | string
    updated_at?: Date | string
    deleted_at?: Date | string | null
  }

  export type ReminderUncheckedCreateWithoutUserInput = {
    id?: string
    title: string
    timeline_activity: Date | string
    type: $Enums.ReminderTypeName
    is_deleted?: boolean
    created_at?: Date | string
    updated_at?: Date | string
    deleted_at?: Date | string | null
  }

  export type ReminderCreateOrConnectWithoutUserInput = {
    where: ReminderWhereUniqueInput
    create: XOR<ReminderCreateWithoutUserInput, ReminderUncheckedCreateWithoutUserInput>
  }

  export type ReminderCreateManyUserInputEnvelope = {
    data: ReminderCreateManyUserInput | ReminderCreateManyUserInput[]
    skipDuplicates?: boolean
  }

  export type FollowUpCreateWithoutAssigneeInput = {
    id?: string
    title: string
    meeting_title?: string | null
    description?: string | null
    priority?: $Enums.FollowUpPriorityName
    status?: $Enums.FollowUpStatusName
    due_date?: Date | string | null
    is_deleted?: boolean
    deleted_at?: Date | string | null
    created_at?: Date | string
    updated_at?: Date | string
    created_by: UserCreateNestedOneWithoutCreated_follow_upsInput
    tasks?: TaskCreateNestedManyWithoutFollow_upInput
  }

  export type FollowUpUncheckedCreateWithoutAssigneeInput = {
    id?: string
    title: string
    meeting_title?: string | null
    description?: string | null
    priority?: $Enums.FollowUpPriorityName
    status?: $Enums.FollowUpStatusName
    due_date?: Date | string | null
    created_by_id: string
    is_deleted?: boolean
    deleted_at?: Date | string | null
    created_at?: Date | string
    updated_at?: Date | string
    tasks?: TaskUncheckedCreateNestedManyWithoutFollow_upInput
  }

  export type FollowUpCreateOrConnectWithoutAssigneeInput = {
    where: FollowUpWhereUniqueInput
    create: XOR<FollowUpCreateWithoutAssigneeInput, FollowUpUncheckedCreateWithoutAssigneeInput>
  }

  export type FollowUpCreateManyAssigneeInputEnvelope = {
    data: FollowUpCreateManyAssigneeInput | FollowUpCreateManyAssigneeInput[]
    skipDuplicates?: boolean
  }

  export type FollowUpCreateWithoutCreated_byInput = {
    id?: string
    title: string
    meeting_title?: string | null
    description?: string | null
    priority?: $Enums.FollowUpPriorityName
    status?: $Enums.FollowUpStatusName
    due_date?: Date | string | null
    is_deleted?: boolean
    deleted_at?: Date | string | null
    created_at?: Date | string
    updated_at?: Date | string
    assignee?: UserCreateNestedOneWithoutAssigned_follow_upsInput
    tasks?: TaskCreateNestedManyWithoutFollow_upInput
  }

  export type FollowUpUncheckedCreateWithoutCreated_byInput = {
    id?: string
    title: string
    meeting_title?: string | null
    description?: string | null
    priority?: $Enums.FollowUpPriorityName
    status?: $Enums.FollowUpStatusName
    due_date?: Date | string | null
    assignee_id?: string | null
    is_deleted?: boolean
    deleted_at?: Date | string | null
    created_at?: Date | string
    updated_at?: Date | string
    tasks?: TaskUncheckedCreateNestedManyWithoutFollow_upInput
  }

  export type FollowUpCreateOrConnectWithoutCreated_byInput = {
    where: FollowUpWhereUniqueInput
    create: XOR<FollowUpCreateWithoutCreated_byInput, FollowUpUncheckedCreateWithoutCreated_byInput>
  }

  export type FollowUpCreateManyCreated_byInputEnvelope = {
    data: FollowUpCreateManyCreated_byInput | FollowUpCreateManyCreated_byInput[]
    skipDuplicates?: boolean
  }

  export type RoleCreateWithoutUsersInput = {
    id?: string
    name: string
    code: string
    is_active?: boolean
    created_at?: Date | string
    updated_at?: Date | string
  }

  export type RoleUncheckedCreateWithoutUsersInput = {
    id?: string
    name: string
    code: string
    is_active?: boolean
    created_at?: Date | string
    updated_at?: Date | string
  }

  export type RoleCreateOrConnectWithoutUsersInput = {
    where: RoleWhereUniqueInput
    create: XOR<RoleCreateWithoutUsersInput, RoleUncheckedCreateWithoutUsersInput>
  }

  export type ChatReminderHistoryDetailUpsertWithWhereUniqueWithoutUserInput = {
    where: ChatReminderHistoryDetailWhereUniqueInput
    update: XOR<ChatReminderHistoryDetailUpdateWithoutUserInput, ChatReminderHistoryDetailUncheckedUpdateWithoutUserInput>
    create: XOR<ChatReminderHistoryDetailCreateWithoutUserInput, ChatReminderHistoryDetailUncheckedCreateWithoutUserInput>
  }

  export type ChatReminderHistoryDetailUpdateWithWhereUniqueWithoutUserInput = {
    where: ChatReminderHistoryDetailWhereUniqueInput
    data: XOR<ChatReminderHistoryDetailUpdateWithoutUserInput, ChatReminderHistoryDetailUncheckedUpdateWithoutUserInput>
  }

  export type ChatReminderHistoryDetailUpdateManyWithWhereWithoutUserInput = {
    where: ChatReminderHistoryDetailScalarWhereInput
    data: XOR<ChatReminderHistoryDetailUpdateManyMutationInput, ChatReminderHistoryDetailUncheckedUpdateManyWithoutUserInput>
  }

  export type ChatReminderHistoryDetailScalarWhereInput = {
    AND?: ChatReminderHistoryDetailScalarWhereInput | ChatReminderHistoryDetailScalarWhereInput[]
    OR?: ChatReminderHistoryDetailScalarWhereInput[]
    NOT?: ChatReminderHistoryDetailScalarWhereInput | ChatReminderHistoryDetailScalarWhereInput[]
    id?: StringFilter<"ChatReminderHistoryDetail"> | string
    message?: StringFilter<"ChatReminderHistoryDetail"> | string
    message_length?: IntFilter<"ChatReminderHistoryDetail"> | number
    parent_chat_id?: StringFilter<"ChatReminderHistoryDetail"> | string
    user_id?: StringFilter<"ChatReminderHistoryDetail"> | string
    created_at?: DateTimeFilter<"ChatReminderHistoryDetail"> | Date | string
  }

  export type ChatSubReminderHistoryUpsertWithWhereUniqueWithoutUserInput = {
    where: ChatSubReminderHistoryWhereUniqueInput
    update: XOR<ChatSubReminderHistoryUpdateWithoutUserInput, ChatSubReminderHistoryUncheckedUpdateWithoutUserInput>
    create: XOR<ChatSubReminderHistoryCreateWithoutUserInput, ChatSubReminderHistoryUncheckedCreateWithoutUserInput>
  }

  export type ChatSubReminderHistoryUpdateWithWhereUniqueWithoutUserInput = {
    where: ChatSubReminderHistoryWhereUniqueInput
    data: XOR<ChatSubReminderHistoryUpdateWithoutUserInput, ChatSubReminderHistoryUncheckedUpdateWithoutUserInput>
  }

  export type ChatSubReminderHistoryUpdateManyWithWhereWithoutUserInput = {
    where: ChatSubReminderHistoryScalarWhereInput
    data: XOR<ChatSubReminderHistoryUpdateManyMutationInput, ChatSubReminderHistoryUncheckedUpdateManyWithoutUserInput>
  }

  export type ChatSubReminderHistoryScalarWhereInput = {
    AND?: ChatSubReminderHistoryScalarWhereInput | ChatSubReminderHistoryScalarWhereInput[]
    OR?: ChatSubReminderHistoryScalarWhereInput[]
    NOT?: ChatSubReminderHistoryScalarWhereInput | ChatSubReminderHistoryScalarWhereInput[]
    id?: StringFilter<"ChatSubReminderHistory"> | string
    title?: StringFilter<"ChatSubReminderHistory"> | string
    user_id?: StringFilter<"ChatSubReminderHistory"> | string
    created_at?: DateTimeFilter<"ChatSubReminderHistory"> | Date | string
    updated_at?: DateTimeFilter<"ChatSubReminderHistory"> | Date | string
    deleted_at?: DateTimeNullableFilter<"ChatSubReminderHistory"> | Date | string | null
  }

  export type GoogleMeetCredentialUpsertWithoutUserInput = {
    update: XOR<GoogleMeetCredentialUpdateWithoutUserInput, GoogleMeetCredentialUncheckedUpdateWithoutUserInput>
    create: XOR<GoogleMeetCredentialCreateWithoutUserInput, GoogleMeetCredentialUncheckedCreateWithoutUserInput>
    where?: GoogleMeetCredentialWhereInput
  }

  export type GoogleMeetCredentialUpdateToOneWithWhereWithoutUserInput = {
    where?: GoogleMeetCredentialWhereInput
    data: XOR<GoogleMeetCredentialUpdateWithoutUserInput, GoogleMeetCredentialUncheckedUpdateWithoutUserInput>
  }

  export type GoogleMeetCredentialUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    encrypted_tokens?: NullableStringFieldUpdateOperationsInput | string | null
    oauth_state_hash?: NullableStringFieldUpdateOperationsInput | string | null
    oauth_state_expires_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type GoogleMeetCredentialUncheckedUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    encrypted_tokens?: NullableStringFieldUpdateOperationsInput | string | null
    oauth_state_hash?: NullableStringFieldUpdateOperationsInput | string | null
    oauth_state_expires_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type GoogleMeetSessionUpsertWithWhereUniqueWithoutUserInput = {
    where: GoogleMeetSessionWhereUniqueInput
    update: XOR<GoogleMeetSessionUpdateWithoutUserInput, GoogleMeetSessionUncheckedUpdateWithoutUserInput>
    create: XOR<GoogleMeetSessionCreateWithoutUserInput, GoogleMeetSessionUncheckedCreateWithoutUserInput>
  }

  export type GoogleMeetSessionUpdateWithWhereUniqueWithoutUserInput = {
    where: GoogleMeetSessionWhereUniqueInput
    data: XOR<GoogleMeetSessionUpdateWithoutUserInput, GoogleMeetSessionUncheckedUpdateWithoutUserInput>
  }

  export type GoogleMeetSessionUpdateManyWithWhereWithoutUserInput = {
    where: GoogleMeetSessionScalarWhereInput
    data: XOR<GoogleMeetSessionUpdateManyMutationInput, GoogleMeetSessionUncheckedUpdateManyWithoutUserInput>
  }

  export type GoogleMeetSessionScalarWhereInput = {
    AND?: GoogleMeetSessionScalarWhereInput | GoogleMeetSessionScalarWhereInput[]
    OR?: GoogleMeetSessionScalarWhereInput[]
    NOT?: GoogleMeetSessionScalarWhereInput | GoogleMeetSessionScalarWhereInput[]
    id?: StringFilter<"GoogleMeetSession"> | string
    user_id?: StringFilter<"GoogleMeetSession"> | string
    space_name?: StringFilter<"GoogleMeetSession"> | string
    meeting_uri?: StringFilter<"GoogleMeetSession"> | string
    meeting_code?: StringNullableFilter<"GoogleMeetSession"> | string | null
    title?: StringFilter<"GoogleMeetSession"> | string
    created_at?: DateTimeFilter<"GoogleMeetSession"> | Date | string
    updated_at?: DateTimeFilter<"GoogleMeetSession"> | Date | string
  }

  export type MeetWiseUpsertWithWhereUniqueWithoutAuthorInput = {
    where: MeetWiseWhereUniqueInput
    update: XOR<MeetWiseUpdateWithoutAuthorInput, MeetWiseUncheckedUpdateWithoutAuthorInput>
    create: XOR<MeetWiseCreateWithoutAuthorInput, MeetWiseUncheckedCreateWithoutAuthorInput>
  }

  export type MeetWiseUpdateWithWhereUniqueWithoutAuthorInput = {
    where: MeetWiseWhereUniqueInput
    data: XOR<MeetWiseUpdateWithoutAuthorInput, MeetWiseUncheckedUpdateWithoutAuthorInput>
  }

  export type MeetWiseUpdateManyWithWhereWithoutAuthorInput = {
    where: MeetWiseScalarWhereInput
    data: XOR<MeetWiseUpdateManyMutationInput, MeetWiseUncheckedUpdateManyWithoutAuthorInput>
  }

  export type MeetWiseScalarWhereInput = {
    AND?: MeetWiseScalarWhereInput | MeetWiseScalarWhereInput[]
    OR?: MeetWiseScalarWhereInput[]
    NOT?: MeetWiseScalarWhereInput | MeetWiseScalarWhereInput[]
    id?: StringFilter<"MeetWise"> | string
    name_document?: StringFilter<"MeetWise"> | string
    author_id?: StringFilter<"MeetWise"> | string
    text?: StringNullableFilter<"MeetWise"> | string | null
    pdf_path?: StringNullableFilter<"MeetWise"> | string | null
    is_deleted?: BoolFilter<"MeetWise"> | boolean
    created_at?: DateTimeFilter<"MeetWise"> | Date | string
    updated_at?: DateTimeFilter<"MeetWise"> | Date | string
    deleted_at?: DateTimeNullableFilter<"MeetWise"> | Date | string | null
  }

  export type NotificationUpsertWithWhereUniqueWithoutUserInput = {
    where: NotificationWhereUniqueInput
    update: XOR<NotificationUpdateWithoutUserInput, NotificationUncheckedUpdateWithoutUserInput>
    create: XOR<NotificationCreateWithoutUserInput, NotificationUncheckedCreateWithoutUserInput>
  }

  export type NotificationUpdateWithWhereUniqueWithoutUserInput = {
    where: NotificationWhereUniqueInput
    data: XOR<NotificationUpdateWithoutUserInput, NotificationUncheckedUpdateWithoutUserInput>
  }

  export type NotificationUpdateManyWithWhereWithoutUserInput = {
    where: NotificationScalarWhereInput
    data: XOR<NotificationUpdateManyMutationInput, NotificationUncheckedUpdateManyWithoutUserInput>
  }

  export type NotificationScalarWhereInput = {
    AND?: NotificationScalarWhereInput | NotificationScalarWhereInput[]
    OR?: NotificationScalarWhereInput[]
    NOT?: NotificationScalarWhereInput | NotificationScalarWhereInput[]
    id?: StringFilter<"Notification"> | string
    title?: StringFilter<"Notification"> | string
    message?: StringFilter<"Notification"> | string
    type?: EnumNotificationTypeNameFilter<"Notification"> | $Enums.NotificationTypeName
    user_id?: StringFilter<"Notification"> | string
    is_read?: BoolFilter<"Notification"> | boolean
    is_deleted?: BoolFilter<"Notification"> | boolean
    created_at?: DateTimeFilter<"Notification"> | Date | string
    updated_at?: DateTimeFilter<"Notification"> | Date | string
    deleted_at?: DateTimeNullableFilter<"Notification"> | Date | string | null
  }

  export type ReminderUpsertWithWhereUniqueWithoutUserInput = {
    where: ReminderWhereUniqueInput
    update: XOR<ReminderUpdateWithoutUserInput, ReminderUncheckedUpdateWithoutUserInput>
    create: XOR<ReminderCreateWithoutUserInput, ReminderUncheckedCreateWithoutUserInput>
  }

  export type ReminderUpdateWithWhereUniqueWithoutUserInput = {
    where: ReminderWhereUniqueInput
    data: XOR<ReminderUpdateWithoutUserInput, ReminderUncheckedUpdateWithoutUserInput>
  }

  export type ReminderUpdateManyWithWhereWithoutUserInput = {
    where: ReminderScalarWhereInput
    data: XOR<ReminderUpdateManyMutationInput, ReminderUncheckedUpdateManyWithoutUserInput>
  }

  export type ReminderScalarWhereInput = {
    AND?: ReminderScalarWhereInput | ReminderScalarWhereInput[]
    OR?: ReminderScalarWhereInput[]
    NOT?: ReminderScalarWhereInput | ReminderScalarWhereInput[]
    id?: StringFilter<"Reminder"> | string
    title?: StringFilter<"Reminder"> | string
    timeline_activity?: DateTimeFilter<"Reminder"> | Date | string
    type?: EnumReminderTypeNameFilter<"Reminder"> | $Enums.ReminderTypeName
    user_id?: StringFilter<"Reminder"> | string
    is_deleted?: BoolFilter<"Reminder"> | boolean
    created_at?: DateTimeFilter<"Reminder"> | Date | string
    updated_at?: DateTimeFilter<"Reminder"> | Date | string
    deleted_at?: DateTimeNullableFilter<"Reminder"> | Date | string | null
  }

  export type FollowUpUpsertWithWhereUniqueWithoutAssigneeInput = {
    where: FollowUpWhereUniqueInput
    update: XOR<FollowUpUpdateWithoutAssigneeInput, FollowUpUncheckedUpdateWithoutAssigneeInput>
    create: XOR<FollowUpCreateWithoutAssigneeInput, FollowUpUncheckedCreateWithoutAssigneeInput>
  }

  export type FollowUpUpdateWithWhereUniqueWithoutAssigneeInput = {
    where: FollowUpWhereUniqueInput
    data: XOR<FollowUpUpdateWithoutAssigneeInput, FollowUpUncheckedUpdateWithoutAssigneeInput>
  }

  export type FollowUpUpdateManyWithWhereWithoutAssigneeInput = {
    where: FollowUpScalarWhereInput
    data: XOR<FollowUpUpdateManyMutationInput, FollowUpUncheckedUpdateManyWithoutAssigneeInput>
  }

  export type FollowUpScalarWhereInput = {
    AND?: FollowUpScalarWhereInput | FollowUpScalarWhereInput[]
    OR?: FollowUpScalarWhereInput[]
    NOT?: FollowUpScalarWhereInput | FollowUpScalarWhereInput[]
    id?: StringFilter<"FollowUp"> | string
    title?: StringFilter<"FollowUp"> | string
    meeting_title?: StringNullableFilter<"FollowUp"> | string | null
    description?: StringNullableFilter<"FollowUp"> | string | null
    priority?: EnumFollowUpPriorityNameFilter<"FollowUp"> | $Enums.FollowUpPriorityName
    status?: EnumFollowUpStatusNameFilter<"FollowUp"> | $Enums.FollowUpStatusName
    due_date?: DateTimeNullableFilter<"FollowUp"> | Date | string | null
    assignee_id?: StringNullableFilter<"FollowUp"> | string | null
    created_by_id?: StringFilter<"FollowUp"> | string
    is_deleted?: BoolFilter<"FollowUp"> | boolean
    deleted_at?: DateTimeNullableFilter<"FollowUp"> | Date | string | null
    created_at?: DateTimeFilter<"FollowUp"> | Date | string
    updated_at?: DateTimeFilter<"FollowUp"> | Date | string
  }

  export type FollowUpUpsertWithWhereUniqueWithoutCreated_byInput = {
    where: FollowUpWhereUniqueInput
    update: XOR<FollowUpUpdateWithoutCreated_byInput, FollowUpUncheckedUpdateWithoutCreated_byInput>
    create: XOR<FollowUpCreateWithoutCreated_byInput, FollowUpUncheckedCreateWithoutCreated_byInput>
  }

  export type FollowUpUpdateWithWhereUniqueWithoutCreated_byInput = {
    where: FollowUpWhereUniqueInput
    data: XOR<FollowUpUpdateWithoutCreated_byInput, FollowUpUncheckedUpdateWithoutCreated_byInput>
  }

  export type FollowUpUpdateManyWithWhereWithoutCreated_byInput = {
    where: FollowUpScalarWhereInput
    data: XOR<FollowUpUpdateManyMutationInput, FollowUpUncheckedUpdateManyWithoutCreated_byInput>
  }

  export type RoleUpsertWithoutUsersInput = {
    update: XOR<RoleUpdateWithoutUsersInput, RoleUncheckedUpdateWithoutUsersInput>
    create: XOR<RoleCreateWithoutUsersInput, RoleUncheckedCreateWithoutUsersInput>
    where?: RoleWhereInput
  }

  export type RoleUpdateToOneWithWhereWithoutUsersInput = {
    where?: RoleWhereInput
    data: XOR<RoleUpdateWithoutUsersInput, RoleUncheckedUpdateWithoutUsersInput>
  }

  export type RoleUpdateWithoutUsersInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    is_active?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RoleUncheckedUpdateWithoutUsersInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    is_active?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UserCreateWithoutGoogle_meet_credentialInput = {
    id?: string
    username: string
    address?: string | null
    email: string
    password_hash: string
    phone_number?: string | null
    profile_picture?: string | null
    status?: $Enums.StatusUserName
    is_verified?: boolean
    created_at?: Date | string
    updated_at?: Date | string
    deleted_at?: Date | string | null
    chat_reminder_details?: ChatReminderHistoryDetailCreateNestedManyWithoutUserInput
    chat_sub_reminder_histories?: ChatSubReminderHistoryCreateNestedManyWithoutUserInput
    google_meet_sessions?: GoogleMeetSessionCreateNestedManyWithoutUserInput
    meetwise_documents?: MeetWiseCreateNestedManyWithoutAuthorInput
    notifications?: NotificationCreateNestedManyWithoutUserInput
    reminders?: ReminderCreateNestedManyWithoutUserInput
    assigned_follow_ups?: FollowUpCreateNestedManyWithoutAssigneeInput
    created_follow_ups?: FollowUpCreateNestedManyWithoutCreated_byInput
    role: RoleCreateNestedOneWithoutUsersInput
  }

  export type UserUncheckedCreateWithoutGoogle_meet_credentialInput = {
    id?: string
    username: string
    address?: string | null
    email: string
    password_hash: string
    phone_number?: string | null
    profile_picture?: string | null
    status?: $Enums.StatusUserName
    is_verified?: boolean
    role_id: string
    created_at?: Date | string
    updated_at?: Date | string
    deleted_at?: Date | string | null
    chat_reminder_details?: ChatReminderHistoryDetailUncheckedCreateNestedManyWithoutUserInput
    chat_sub_reminder_histories?: ChatSubReminderHistoryUncheckedCreateNestedManyWithoutUserInput
    google_meet_sessions?: GoogleMeetSessionUncheckedCreateNestedManyWithoutUserInput
    meetwise_documents?: MeetWiseUncheckedCreateNestedManyWithoutAuthorInput
    notifications?: NotificationUncheckedCreateNestedManyWithoutUserInput
    reminders?: ReminderUncheckedCreateNestedManyWithoutUserInput
    assigned_follow_ups?: FollowUpUncheckedCreateNestedManyWithoutAssigneeInput
    created_follow_ups?: FollowUpUncheckedCreateNestedManyWithoutCreated_byInput
  }

  export type UserCreateOrConnectWithoutGoogle_meet_credentialInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutGoogle_meet_credentialInput, UserUncheckedCreateWithoutGoogle_meet_credentialInput>
  }

  export type UserUpsertWithoutGoogle_meet_credentialInput = {
    update: XOR<UserUpdateWithoutGoogle_meet_credentialInput, UserUncheckedUpdateWithoutGoogle_meet_credentialInput>
    create: XOR<UserCreateWithoutGoogle_meet_credentialInput, UserUncheckedCreateWithoutGoogle_meet_credentialInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutGoogle_meet_credentialInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutGoogle_meet_credentialInput, UserUncheckedUpdateWithoutGoogle_meet_credentialInput>
  }

  export type UserUpdateWithoutGoogle_meet_credentialInput = {
    id?: StringFieldUpdateOperationsInput | string
    username?: StringFieldUpdateOperationsInput | string
    address?: NullableStringFieldUpdateOperationsInput | string | null
    email?: StringFieldUpdateOperationsInput | string
    password_hash?: StringFieldUpdateOperationsInput | string
    phone_number?: NullableStringFieldUpdateOperationsInput | string | null
    profile_picture?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumStatusUserNameFieldUpdateOperationsInput | $Enums.StatusUserName
    is_verified?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    chat_reminder_details?: ChatReminderHistoryDetailUpdateManyWithoutUserNestedInput
    chat_sub_reminder_histories?: ChatSubReminderHistoryUpdateManyWithoutUserNestedInput
    google_meet_sessions?: GoogleMeetSessionUpdateManyWithoutUserNestedInput
    meetwise_documents?: MeetWiseUpdateManyWithoutAuthorNestedInput
    notifications?: NotificationUpdateManyWithoutUserNestedInput
    reminders?: ReminderUpdateManyWithoutUserNestedInput
    assigned_follow_ups?: FollowUpUpdateManyWithoutAssigneeNestedInput
    created_follow_ups?: FollowUpUpdateManyWithoutCreated_byNestedInput
    role?: RoleUpdateOneRequiredWithoutUsersNestedInput
  }

  export type UserUncheckedUpdateWithoutGoogle_meet_credentialInput = {
    id?: StringFieldUpdateOperationsInput | string
    username?: StringFieldUpdateOperationsInput | string
    address?: NullableStringFieldUpdateOperationsInput | string | null
    email?: StringFieldUpdateOperationsInput | string
    password_hash?: StringFieldUpdateOperationsInput | string
    phone_number?: NullableStringFieldUpdateOperationsInput | string | null
    profile_picture?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumStatusUserNameFieldUpdateOperationsInput | $Enums.StatusUserName
    is_verified?: BoolFieldUpdateOperationsInput | boolean
    role_id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    chat_reminder_details?: ChatReminderHistoryDetailUncheckedUpdateManyWithoutUserNestedInput
    chat_sub_reminder_histories?: ChatSubReminderHistoryUncheckedUpdateManyWithoutUserNestedInput
    google_meet_sessions?: GoogleMeetSessionUncheckedUpdateManyWithoutUserNestedInput
    meetwise_documents?: MeetWiseUncheckedUpdateManyWithoutAuthorNestedInput
    notifications?: NotificationUncheckedUpdateManyWithoutUserNestedInput
    reminders?: ReminderUncheckedUpdateManyWithoutUserNestedInput
    assigned_follow_ups?: FollowUpUncheckedUpdateManyWithoutAssigneeNestedInput
    created_follow_ups?: FollowUpUncheckedUpdateManyWithoutCreated_byNestedInput
  }

  export type UserCreateWithoutGoogle_meet_sessionsInput = {
    id?: string
    username: string
    address?: string | null
    email: string
    password_hash: string
    phone_number?: string | null
    profile_picture?: string | null
    status?: $Enums.StatusUserName
    is_verified?: boolean
    created_at?: Date | string
    updated_at?: Date | string
    deleted_at?: Date | string | null
    chat_reminder_details?: ChatReminderHistoryDetailCreateNestedManyWithoutUserInput
    chat_sub_reminder_histories?: ChatSubReminderHistoryCreateNestedManyWithoutUserInput
    google_meet_credential?: GoogleMeetCredentialCreateNestedOneWithoutUserInput
    meetwise_documents?: MeetWiseCreateNestedManyWithoutAuthorInput
    notifications?: NotificationCreateNestedManyWithoutUserInput
    reminders?: ReminderCreateNestedManyWithoutUserInput
    assigned_follow_ups?: FollowUpCreateNestedManyWithoutAssigneeInput
    created_follow_ups?: FollowUpCreateNestedManyWithoutCreated_byInput
    role: RoleCreateNestedOneWithoutUsersInput
  }

  export type UserUncheckedCreateWithoutGoogle_meet_sessionsInput = {
    id?: string
    username: string
    address?: string | null
    email: string
    password_hash: string
    phone_number?: string | null
    profile_picture?: string | null
    status?: $Enums.StatusUserName
    is_verified?: boolean
    role_id: string
    created_at?: Date | string
    updated_at?: Date | string
    deleted_at?: Date | string | null
    chat_reminder_details?: ChatReminderHistoryDetailUncheckedCreateNestedManyWithoutUserInput
    chat_sub_reminder_histories?: ChatSubReminderHistoryUncheckedCreateNestedManyWithoutUserInput
    google_meet_credential?: GoogleMeetCredentialUncheckedCreateNestedOneWithoutUserInput
    meetwise_documents?: MeetWiseUncheckedCreateNestedManyWithoutAuthorInput
    notifications?: NotificationUncheckedCreateNestedManyWithoutUserInput
    reminders?: ReminderUncheckedCreateNestedManyWithoutUserInput
    assigned_follow_ups?: FollowUpUncheckedCreateNestedManyWithoutAssigneeInput
    created_follow_ups?: FollowUpUncheckedCreateNestedManyWithoutCreated_byInput
  }

  export type UserCreateOrConnectWithoutGoogle_meet_sessionsInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutGoogle_meet_sessionsInput, UserUncheckedCreateWithoutGoogle_meet_sessionsInput>
  }

  export type UserUpsertWithoutGoogle_meet_sessionsInput = {
    update: XOR<UserUpdateWithoutGoogle_meet_sessionsInput, UserUncheckedUpdateWithoutGoogle_meet_sessionsInput>
    create: XOR<UserCreateWithoutGoogle_meet_sessionsInput, UserUncheckedCreateWithoutGoogle_meet_sessionsInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutGoogle_meet_sessionsInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutGoogle_meet_sessionsInput, UserUncheckedUpdateWithoutGoogle_meet_sessionsInput>
  }

  export type UserUpdateWithoutGoogle_meet_sessionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    username?: StringFieldUpdateOperationsInput | string
    address?: NullableStringFieldUpdateOperationsInput | string | null
    email?: StringFieldUpdateOperationsInput | string
    password_hash?: StringFieldUpdateOperationsInput | string
    phone_number?: NullableStringFieldUpdateOperationsInput | string | null
    profile_picture?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumStatusUserNameFieldUpdateOperationsInput | $Enums.StatusUserName
    is_verified?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    chat_reminder_details?: ChatReminderHistoryDetailUpdateManyWithoutUserNestedInput
    chat_sub_reminder_histories?: ChatSubReminderHistoryUpdateManyWithoutUserNestedInput
    google_meet_credential?: GoogleMeetCredentialUpdateOneWithoutUserNestedInput
    meetwise_documents?: MeetWiseUpdateManyWithoutAuthorNestedInput
    notifications?: NotificationUpdateManyWithoutUserNestedInput
    reminders?: ReminderUpdateManyWithoutUserNestedInput
    assigned_follow_ups?: FollowUpUpdateManyWithoutAssigneeNestedInput
    created_follow_ups?: FollowUpUpdateManyWithoutCreated_byNestedInput
    role?: RoleUpdateOneRequiredWithoutUsersNestedInput
  }

  export type UserUncheckedUpdateWithoutGoogle_meet_sessionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    username?: StringFieldUpdateOperationsInput | string
    address?: NullableStringFieldUpdateOperationsInput | string | null
    email?: StringFieldUpdateOperationsInput | string
    password_hash?: StringFieldUpdateOperationsInput | string
    phone_number?: NullableStringFieldUpdateOperationsInput | string | null
    profile_picture?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumStatusUserNameFieldUpdateOperationsInput | $Enums.StatusUserName
    is_verified?: BoolFieldUpdateOperationsInput | boolean
    role_id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    chat_reminder_details?: ChatReminderHistoryDetailUncheckedUpdateManyWithoutUserNestedInput
    chat_sub_reminder_histories?: ChatSubReminderHistoryUncheckedUpdateManyWithoutUserNestedInput
    google_meet_credential?: GoogleMeetCredentialUncheckedUpdateOneWithoutUserNestedInput
    meetwise_documents?: MeetWiseUncheckedUpdateManyWithoutAuthorNestedInput
    notifications?: NotificationUncheckedUpdateManyWithoutUserNestedInput
    reminders?: ReminderUncheckedUpdateManyWithoutUserNestedInput
    assigned_follow_ups?: FollowUpUncheckedUpdateManyWithoutAssigneeNestedInput
    created_follow_ups?: FollowUpUncheckedUpdateManyWithoutCreated_byNestedInput
  }

  export type DocumentHistoryCreateWithoutDocumentInput = {
    id?: string
    text?: string | null
    is_deleted?: boolean
    created_at?: Date | string
    updated_at?: Date | string
    deleted_at?: Date | string | null
  }

  export type DocumentHistoryUncheckedCreateWithoutDocumentInput = {
    id?: string
    text?: string | null
    is_deleted?: boolean
    created_at?: Date | string
    updated_at?: Date | string
    deleted_at?: Date | string | null
  }

  export type DocumentHistoryCreateOrConnectWithoutDocumentInput = {
    where: DocumentHistoryWhereUniqueInput
    create: XOR<DocumentHistoryCreateWithoutDocumentInput, DocumentHistoryUncheckedCreateWithoutDocumentInput>
  }

  export type DocumentHistoryCreateManyDocumentInputEnvelope = {
    data: DocumentHistoryCreateManyDocumentInput | DocumentHistoryCreateManyDocumentInput[]
    skipDuplicates?: boolean
  }

  export type UserCreateWithoutMeetwise_documentsInput = {
    id?: string
    username: string
    address?: string | null
    email: string
    password_hash: string
    phone_number?: string | null
    profile_picture?: string | null
    status?: $Enums.StatusUserName
    is_verified?: boolean
    created_at?: Date | string
    updated_at?: Date | string
    deleted_at?: Date | string | null
    chat_reminder_details?: ChatReminderHistoryDetailCreateNestedManyWithoutUserInput
    chat_sub_reminder_histories?: ChatSubReminderHistoryCreateNestedManyWithoutUserInput
    google_meet_credential?: GoogleMeetCredentialCreateNestedOneWithoutUserInput
    google_meet_sessions?: GoogleMeetSessionCreateNestedManyWithoutUserInput
    notifications?: NotificationCreateNestedManyWithoutUserInput
    reminders?: ReminderCreateNestedManyWithoutUserInput
    assigned_follow_ups?: FollowUpCreateNestedManyWithoutAssigneeInput
    created_follow_ups?: FollowUpCreateNestedManyWithoutCreated_byInput
    role: RoleCreateNestedOneWithoutUsersInput
  }

  export type UserUncheckedCreateWithoutMeetwise_documentsInput = {
    id?: string
    username: string
    address?: string | null
    email: string
    password_hash: string
    phone_number?: string | null
    profile_picture?: string | null
    status?: $Enums.StatusUserName
    is_verified?: boolean
    role_id: string
    created_at?: Date | string
    updated_at?: Date | string
    deleted_at?: Date | string | null
    chat_reminder_details?: ChatReminderHistoryDetailUncheckedCreateNestedManyWithoutUserInput
    chat_sub_reminder_histories?: ChatSubReminderHistoryUncheckedCreateNestedManyWithoutUserInput
    google_meet_credential?: GoogleMeetCredentialUncheckedCreateNestedOneWithoutUserInput
    google_meet_sessions?: GoogleMeetSessionUncheckedCreateNestedManyWithoutUserInput
    notifications?: NotificationUncheckedCreateNestedManyWithoutUserInput
    reminders?: ReminderUncheckedCreateNestedManyWithoutUserInput
    assigned_follow_ups?: FollowUpUncheckedCreateNestedManyWithoutAssigneeInput
    created_follow_ups?: FollowUpUncheckedCreateNestedManyWithoutCreated_byInput
  }

  export type UserCreateOrConnectWithoutMeetwise_documentsInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutMeetwise_documentsInput, UserUncheckedCreateWithoutMeetwise_documentsInput>
  }

  export type DocumentHistoryUpsertWithWhereUniqueWithoutDocumentInput = {
    where: DocumentHistoryWhereUniqueInput
    update: XOR<DocumentHistoryUpdateWithoutDocumentInput, DocumentHistoryUncheckedUpdateWithoutDocumentInput>
    create: XOR<DocumentHistoryCreateWithoutDocumentInput, DocumentHistoryUncheckedCreateWithoutDocumentInput>
  }

  export type DocumentHistoryUpdateWithWhereUniqueWithoutDocumentInput = {
    where: DocumentHistoryWhereUniqueInput
    data: XOR<DocumentHistoryUpdateWithoutDocumentInput, DocumentHistoryUncheckedUpdateWithoutDocumentInput>
  }

  export type DocumentHistoryUpdateManyWithWhereWithoutDocumentInput = {
    where: DocumentHistoryScalarWhereInput
    data: XOR<DocumentHistoryUpdateManyMutationInput, DocumentHistoryUncheckedUpdateManyWithoutDocumentInput>
  }

  export type DocumentHistoryScalarWhereInput = {
    AND?: DocumentHistoryScalarWhereInput | DocumentHistoryScalarWhereInput[]
    OR?: DocumentHistoryScalarWhereInput[]
    NOT?: DocumentHistoryScalarWhereInput | DocumentHistoryScalarWhereInput[]
    id?: StringFilter<"DocumentHistory"> | string
    document_id?: StringFilter<"DocumentHistory"> | string
    text?: StringNullableFilter<"DocumentHistory"> | string | null
    is_deleted?: BoolFilter<"DocumentHistory"> | boolean
    created_at?: DateTimeFilter<"DocumentHistory"> | Date | string
    updated_at?: DateTimeFilter<"DocumentHistory"> | Date | string
    deleted_at?: DateTimeNullableFilter<"DocumentHistory"> | Date | string | null
  }

  export type UserUpsertWithoutMeetwise_documentsInput = {
    update: XOR<UserUpdateWithoutMeetwise_documentsInput, UserUncheckedUpdateWithoutMeetwise_documentsInput>
    create: XOR<UserCreateWithoutMeetwise_documentsInput, UserUncheckedCreateWithoutMeetwise_documentsInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutMeetwise_documentsInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutMeetwise_documentsInput, UserUncheckedUpdateWithoutMeetwise_documentsInput>
  }

  export type UserUpdateWithoutMeetwise_documentsInput = {
    id?: StringFieldUpdateOperationsInput | string
    username?: StringFieldUpdateOperationsInput | string
    address?: NullableStringFieldUpdateOperationsInput | string | null
    email?: StringFieldUpdateOperationsInput | string
    password_hash?: StringFieldUpdateOperationsInput | string
    phone_number?: NullableStringFieldUpdateOperationsInput | string | null
    profile_picture?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumStatusUserNameFieldUpdateOperationsInput | $Enums.StatusUserName
    is_verified?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    chat_reminder_details?: ChatReminderHistoryDetailUpdateManyWithoutUserNestedInput
    chat_sub_reminder_histories?: ChatSubReminderHistoryUpdateManyWithoutUserNestedInput
    google_meet_credential?: GoogleMeetCredentialUpdateOneWithoutUserNestedInput
    google_meet_sessions?: GoogleMeetSessionUpdateManyWithoutUserNestedInput
    notifications?: NotificationUpdateManyWithoutUserNestedInput
    reminders?: ReminderUpdateManyWithoutUserNestedInput
    assigned_follow_ups?: FollowUpUpdateManyWithoutAssigneeNestedInput
    created_follow_ups?: FollowUpUpdateManyWithoutCreated_byNestedInput
    role?: RoleUpdateOneRequiredWithoutUsersNestedInput
  }

  export type UserUncheckedUpdateWithoutMeetwise_documentsInput = {
    id?: StringFieldUpdateOperationsInput | string
    username?: StringFieldUpdateOperationsInput | string
    address?: NullableStringFieldUpdateOperationsInput | string | null
    email?: StringFieldUpdateOperationsInput | string
    password_hash?: StringFieldUpdateOperationsInput | string
    phone_number?: NullableStringFieldUpdateOperationsInput | string | null
    profile_picture?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumStatusUserNameFieldUpdateOperationsInput | $Enums.StatusUserName
    is_verified?: BoolFieldUpdateOperationsInput | boolean
    role_id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    chat_reminder_details?: ChatReminderHistoryDetailUncheckedUpdateManyWithoutUserNestedInput
    chat_sub_reminder_histories?: ChatSubReminderHistoryUncheckedUpdateManyWithoutUserNestedInput
    google_meet_credential?: GoogleMeetCredentialUncheckedUpdateOneWithoutUserNestedInput
    google_meet_sessions?: GoogleMeetSessionUncheckedUpdateManyWithoutUserNestedInput
    notifications?: NotificationUncheckedUpdateManyWithoutUserNestedInput
    reminders?: ReminderUncheckedUpdateManyWithoutUserNestedInput
    assigned_follow_ups?: FollowUpUncheckedUpdateManyWithoutAssigneeNestedInput
    created_follow_ups?: FollowUpUncheckedUpdateManyWithoutCreated_byNestedInput
  }

  export type MeetWiseCreateWithoutDocument_historiesInput = {
    id?: string
    name_document: string
    text?: string | null
    pdf_path?: string | null
    is_deleted?: boolean
    created_at?: Date | string
    updated_at?: Date | string
    deleted_at?: Date | string | null
    author: UserCreateNestedOneWithoutMeetwise_documentsInput
  }

  export type MeetWiseUncheckedCreateWithoutDocument_historiesInput = {
    id?: string
    name_document: string
    author_id: string
    text?: string | null
    pdf_path?: string | null
    is_deleted?: boolean
    created_at?: Date | string
    updated_at?: Date | string
    deleted_at?: Date | string | null
  }

  export type MeetWiseCreateOrConnectWithoutDocument_historiesInput = {
    where: MeetWiseWhereUniqueInput
    create: XOR<MeetWiseCreateWithoutDocument_historiesInput, MeetWiseUncheckedCreateWithoutDocument_historiesInput>
  }

  export type MeetWiseUpsertWithoutDocument_historiesInput = {
    update: XOR<MeetWiseUpdateWithoutDocument_historiesInput, MeetWiseUncheckedUpdateWithoutDocument_historiesInput>
    create: XOR<MeetWiseCreateWithoutDocument_historiesInput, MeetWiseUncheckedCreateWithoutDocument_historiesInput>
    where?: MeetWiseWhereInput
  }

  export type MeetWiseUpdateToOneWithWhereWithoutDocument_historiesInput = {
    where?: MeetWiseWhereInput
    data: XOR<MeetWiseUpdateWithoutDocument_historiesInput, MeetWiseUncheckedUpdateWithoutDocument_historiesInput>
  }

  export type MeetWiseUpdateWithoutDocument_historiesInput = {
    id?: StringFieldUpdateOperationsInput | string
    name_document?: StringFieldUpdateOperationsInput | string
    text?: NullableStringFieldUpdateOperationsInput | string | null
    pdf_path?: NullableStringFieldUpdateOperationsInput | string | null
    is_deleted?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    author?: UserUpdateOneRequiredWithoutMeetwise_documentsNestedInput
  }

  export type MeetWiseUncheckedUpdateWithoutDocument_historiesInput = {
    id?: StringFieldUpdateOperationsInput | string
    name_document?: StringFieldUpdateOperationsInput | string
    author_id?: StringFieldUpdateOperationsInput | string
    text?: NullableStringFieldUpdateOperationsInput | string | null
    pdf_path?: NullableStringFieldUpdateOperationsInput | string | null
    is_deleted?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type UserCreateWithoutNotificationsInput = {
    id?: string
    username: string
    address?: string | null
    email: string
    password_hash: string
    phone_number?: string | null
    profile_picture?: string | null
    status?: $Enums.StatusUserName
    is_verified?: boolean
    created_at?: Date | string
    updated_at?: Date | string
    deleted_at?: Date | string | null
    chat_reminder_details?: ChatReminderHistoryDetailCreateNestedManyWithoutUserInput
    chat_sub_reminder_histories?: ChatSubReminderHistoryCreateNestedManyWithoutUserInput
    google_meet_credential?: GoogleMeetCredentialCreateNestedOneWithoutUserInput
    google_meet_sessions?: GoogleMeetSessionCreateNestedManyWithoutUserInput
    meetwise_documents?: MeetWiseCreateNestedManyWithoutAuthorInput
    reminders?: ReminderCreateNestedManyWithoutUserInput
    assigned_follow_ups?: FollowUpCreateNestedManyWithoutAssigneeInput
    created_follow_ups?: FollowUpCreateNestedManyWithoutCreated_byInput
    role: RoleCreateNestedOneWithoutUsersInput
  }

  export type UserUncheckedCreateWithoutNotificationsInput = {
    id?: string
    username: string
    address?: string | null
    email: string
    password_hash: string
    phone_number?: string | null
    profile_picture?: string | null
    status?: $Enums.StatusUserName
    is_verified?: boolean
    role_id: string
    created_at?: Date | string
    updated_at?: Date | string
    deleted_at?: Date | string | null
    chat_reminder_details?: ChatReminderHistoryDetailUncheckedCreateNestedManyWithoutUserInput
    chat_sub_reminder_histories?: ChatSubReminderHistoryUncheckedCreateNestedManyWithoutUserInput
    google_meet_credential?: GoogleMeetCredentialUncheckedCreateNestedOneWithoutUserInput
    google_meet_sessions?: GoogleMeetSessionUncheckedCreateNestedManyWithoutUserInput
    meetwise_documents?: MeetWiseUncheckedCreateNestedManyWithoutAuthorInput
    reminders?: ReminderUncheckedCreateNestedManyWithoutUserInput
    assigned_follow_ups?: FollowUpUncheckedCreateNestedManyWithoutAssigneeInput
    created_follow_ups?: FollowUpUncheckedCreateNestedManyWithoutCreated_byInput
  }

  export type UserCreateOrConnectWithoutNotificationsInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutNotificationsInput, UserUncheckedCreateWithoutNotificationsInput>
  }

  export type UserUpsertWithoutNotificationsInput = {
    update: XOR<UserUpdateWithoutNotificationsInput, UserUncheckedUpdateWithoutNotificationsInput>
    create: XOR<UserCreateWithoutNotificationsInput, UserUncheckedCreateWithoutNotificationsInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutNotificationsInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutNotificationsInput, UserUncheckedUpdateWithoutNotificationsInput>
  }

  export type UserUpdateWithoutNotificationsInput = {
    id?: StringFieldUpdateOperationsInput | string
    username?: StringFieldUpdateOperationsInput | string
    address?: NullableStringFieldUpdateOperationsInput | string | null
    email?: StringFieldUpdateOperationsInput | string
    password_hash?: StringFieldUpdateOperationsInput | string
    phone_number?: NullableStringFieldUpdateOperationsInput | string | null
    profile_picture?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumStatusUserNameFieldUpdateOperationsInput | $Enums.StatusUserName
    is_verified?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    chat_reminder_details?: ChatReminderHistoryDetailUpdateManyWithoutUserNestedInput
    chat_sub_reminder_histories?: ChatSubReminderHistoryUpdateManyWithoutUserNestedInput
    google_meet_credential?: GoogleMeetCredentialUpdateOneWithoutUserNestedInput
    google_meet_sessions?: GoogleMeetSessionUpdateManyWithoutUserNestedInput
    meetwise_documents?: MeetWiseUpdateManyWithoutAuthorNestedInput
    reminders?: ReminderUpdateManyWithoutUserNestedInput
    assigned_follow_ups?: FollowUpUpdateManyWithoutAssigneeNestedInput
    created_follow_ups?: FollowUpUpdateManyWithoutCreated_byNestedInput
    role?: RoleUpdateOneRequiredWithoutUsersNestedInput
  }

  export type UserUncheckedUpdateWithoutNotificationsInput = {
    id?: StringFieldUpdateOperationsInput | string
    username?: StringFieldUpdateOperationsInput | string
    address?: NullableStringFieldUpdateOperationsInput | string | null
    email?: StringFieldUpdateOperationsInput | string
    password_hash?: StringFieldUpdateOperationsInput | string
    phone_number?: NullableStringFieldUpdateOperationsInput | string | null
    profile_picture?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumStatusUserNameFieldUpdateOperationsInput | $Enums.StatusUserName
    is_verified?: BoolFieldUpdateOperationsInput | boolean
    role_id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    chat_reminder_details?: ChatReminderHistoryDetailUncheckedUpdateManyWithoutUserNestedInput
    chat_sub_reminder_histories?: ChatSubReminderHistoryUncheckedUpdateManyWithoutUserNestedInput
    google_meet_credential?: GoogleMeetCredentialUncheckedUpdateOneWithoutUserNestedInput
    google_meet_sessions?: GoogleMeetSessionUncheckedUpdateManyWithoutUserNestedInput
    meetwise_documents?: MeetWiseUncheckedUpdateManyWithoutAuthorNestedInput
    reminders?: ReminderUncheckedUpdateManyWithoutUserNestedInput
    assigned_follow_ups?: FollowUpUncheckedUpdateManyWithoutAssigneeNestedInput
    created_follow_ups?: FollowUpUncheckedUpdateManyWithoutCreated_byNestedInput
  }

  export type UserCreateWithoutRemindersInput = {
    id?: string
    username: string
    address?: string | null
    email: string
    password_hash: string
    phone_number?: string | null
    profile_picture?: string | null
    status?: $Enums.StatusUserName
    is_verified?: boolean
    created_at?: Date | string
    updated_at?: Date | string
    deleted_at?: Date | string | null
    chat_reminder_details?: ChatReminderHistoryDetailCreateNestedManyWithoutUserInput
    chat_sub_reminder_histories?: ChatSubReminderHistoryCreateNestedManyWithoutUserInput
    google_meet_credential?: GoogleMeetCredentialCreateNestedOneWithoutUserInput
    google_meet_sessions?: GoogleMeetSessionCreateNestedManyWithoutUserInput
    meetwise_documents?: MeetWiseCreateNestedManyWithoutAuthorInput
    notifications?: NotificationCreateNestedManyWithoutUserInput
    assigned_follow_ups?: FollowUpCreateNestedManyWithoutAssigneeInput
    created_follow_ups?: FollowUpCreateNestedManyWithoutCreated_byInput
    role: RoleCreateNestedOneWithoutUsersInput
  }

  export type UserUncheckedCreateWithoutRemindersInput = {
    id?: string
    username: string
    address?: string | null
    email: string
    password_hash: string
    phone_number?: string | null
    profile_picture?: string | null
    status?: $Enums.StatusUserName
    is_verified?: boolean
    role_id: string
    created_at?: Date | string
    updated_at?: Date | string
    deleted_at?: Date | string | null
    chat_reminder_details?: ChatReminderHistoryDetailUncheckedCreateNestedManyWithoutUserInput
    chat_sub_reminder_histories?: ChatSubReminderHistoryUncheckedCreateNestedManyWithoutUserInput
    google_meet_credential?: GoogleMeetCredentialUncheckedCreateNestedOneWithoutUserInput
    google_meet_sessions?: GoogleMeetSessionUncheckedCreateNestedManyWithoutUserInput
    meetwise_documents?: MeetWiseUncheckedCreateNestedManyWithoutAuthorInput
    notifications?: NotificationUncheckedCreateNestedManyWithoutUserInput
    assigned_follow_ups?: FollowUpUncheckedCreateNestedManyWithoutAssigneeInput
    created_follow_ups?: FollowUpUncheckedCreateNestedManyWithoutCreated_byInput
  }

  export type UserCreateOrConnectWithoutRemindersInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutRemindersInput, UserUncheckedCreateWithoutRemindersInput>
  }

  export type UserUpsertWithoutRemindersInput = {
    update: XOR<UserUpdateWithoutRemindersInput, UserUncheckedUpdateWithoutRemindersInput>
    create: XOR<UserCreateWithoutRemindersInput, UserUncheckedCreateWithoutRemindersInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutRemindersInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutRemindersInput, UserUncheckedUpdateWithoutRemindersInput>
  }

  export type UserUpdateWithoutRemindersInput = {
    id?: StringFieldUpdateOperationsInput | string
    username?: StringFieldUpdateOperationsInput | string
    address?: NullableStringFieldUpdateOperationsInput | string | null
    email?: StringFieldUpdateOperationsInput | string
    password_hash?: StringFieldUpdateOperationsInput | string
    phone_number?: NullableStringFieldUpdateOperationsInput | string | null
    profile_picture?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumStatusUserNameFieldUpdateOperationsInput | $Enums.StatusUserName
    is_verified?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    chat_reminder_details?: ChatReminderHistoryDetailUpdateManyWithoutUserNestedInput
    chat_sub_reminder_histories?: ChatSubReminderHistoryUpdateManyWithoutUserNestedInput
    google_meet_credential?: GoogleMeetCredentialUpdateOneWithoutUserNestedInput
    google_meet_sessions?: GoogleMeetSessionUpdateManyWithoutUserNestedInput
    meetwise_documents?: MeetWiseUpdateManyWithoutAuthorNestedInput
    notifications?: NotificationUpdateManyWithoutUserNestedInput
    assigned_follow_ups?: FollowUpUpdateManyWithoutAssigneeNestedInput
    created_follow_ups?: FollowUpUpdateManyWithoutCreated_byNestedInput
    role?: RoleUpdateOneRequiredWithoutUsersNestedInput
  }

  export type UserUncheckedUpdateWithoutRemindersInput = {
    id?: StringFieldUpdateOperationsInput | string
    username?: StringFieldUpdateOperationsInput | string
    address?: NullableStringFieldUpdateOperationsInput | string | null
    email?: StringFieldUpdateOperationsInput | string
    password_hash?: StringFieldUpdateOperationsInput | string
    phone_number?: NullableStringFieldUpdateOperationsInput | string | null
    profile_picture?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumStatusUserNameFieldUpdateOperationsInput | $Enums.StatusUserName
    is_verified?: BoolFieldUpdateOperationsInput | boolean
    role_id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    chat_reminder_details?: ChatReminderHistoryDetailUncheckedUpdateManyWithoutUserNestedInput
    chat_sub_reminder_histories?: ChatSubReminderHistoryUncheckedUpdateManyWithoutUserNestedInput
    google_meet_credential?: GoogleMeetCredentialUncheckedUpdateOneWithoutUserNestedInput
    google_meet_sessions?: GoogleMeetSessionUncheckedUpdateManyWithoutUserNestedInput
    meetwise_documents?: MeetWiseUncheckedUpdateManyWithoutAuthorNestedInput
    notifications?: NotificationUncheckedUpdateManyWithoutUserNestedInput
    assigned_follow_ups?: FollowUpUncheckedUpdateManyWithoutAssigneeNestedInput
    created_follow_ups?: FollowUpUncheckedUpdateManyWithoutCreated_byNestedInput
  }

  export type UserCreateWithoutAssigned_follow_upsInput = {
    id?: string
    username: string
    address?: string | null
    email: string
    password_hash: string
    phone_number?: string | null
    profile_picture?: string | null
    status?: $Enums.StatusUserName
    is_verified?: boolean
    created_at?: Date | string
    updated_at?: Date | string
    deleted_at?: Date | string | null
    chat_reminder_details?: ChatReminderHistoryDetailCreateNestedManyWithoutUserInput
    chat_sub_reminder_histories?: ChatSubReminderHistoryCreateNestedManyWithoutUserInput
    google_meet_credential?: GoogleMeetCredentialCreateNestedOneWithoutUserInput
    google_meet_sessions?: GoogleMeetSessionCreateNestedManyWithoutUserInput
    meetwise_documents?: MeetWiseCreateNestedManyWithoutAuthorInput
    notifications?: NotificationCreateNestedManyWithoutUserInput
    reminders?: ReminderCreateNestedManyWithoutUserInput
    created_follow_ups?: FollowUpCreateNestedManyWithoutCreated_byInput
    role: RoleCreateNestedOneWithoutUsersInput
  }

  export type UserUncheckedCreateWithoutAssigned_follow_upsInput = {
    id?: string
    username: string
    address?: string | null
    email: string
    password_hash: string
    phone_number?: string | null
    profile_picture?: string | null
    status?: $Enums.StatusUserName
    is_verified?: boolean
    role_id: string
    created_at?: Date | string
    updated_at?: Date | string
    deleted_at?: Date | string | null
    chat_reminder_details?: ChatReminderHistoryDetailUncheckedCreateNestedManyWithoutUserInput
    chat_sub_reminder_histories?: ChatSubReminderHistoryUncheckedCreateNestedManyWithoutUserInput
    google_meet_credential?: GoogleMeetCredentialUncheckedCreateNestedOneWithoutUserInput
    google_meet_sessions?: GoogleMeetSessionUncheckedCreateNestedManyWithoutUserInput
    meetwise_documents?: MeetWiseUncheckedCreateNestedManyWithoutAuthorInput
    notifications?: NotificationUncheckedCreateNestedManyWithoutUserInput
    reminders?: ReminderUncheckedCreateNestedManyWithoutUserInput
    created_follow_ups?: FollowUpUncheckedCreateNestedManyWithoutCreated_byInput
  }

  export type UserCreateOrConnectWithoutAssigned_follow_upsInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutAssigned_follow_upsInput, UserUncheckedCreateWithoutAssigned_follow_upsInput>
  }

  export type UserCreateWithoutCreated_follow_upsInput = {
    id?: string
    username: string
    address?: string | null
    email: string
    password_hash: string
    phone_number?: string | null
    profile_picture?: string | null
    status?: $Enums.StatusUserName
    is_verified?: boolean
    created_at?: Date | string
    updated_at?: Date | string
    deleted_at?: Date | string | null
    chat_reminder_details?: ChatReminderHistoryDetailCreateNestedManyWithoutUserInput
    chat_sub_reminder_histories?: ChatSubReminderHistoryCreateNestedManyWithoutUserInput
    google_meet_credential?: GoogleMeetCredentialCreateNestedOneWithoutUserInput
    google_meet_sessions?: GoogleMeetSessionCreateNestedManyWithoutUserInput
    meetwise_documents?: MeetWiseCreateNestedManyWithoutAuthorInput
    notifications?: NotificationCreateNestedManyWithoutUserInput
    reminders?: ReminderCreateNestedManyWithoutUserInput
    assigned_follow_ups?: FollowUpCreateNestedManyWithoutAssigneeInput
    role: RoleCreateNestedOneWithoutUsersInput
  }

  export type UserUncheckedCreateWithoutCreated_follow_upsInput = {
    id?: string
    username: string
    address?: string | null
    email: string
    password_hash: string
    phone_number?: string | null
    profile_picture?: string | null
    status?: $Enums.StatusUserName
    is_verified?: boolean
    role_id: string
    created_at?: Date | string
    updated_at?: Date | string
    deleted_at?: Date | string | null
    chat_reminder_details?: ChatReminderHistoryDetailUncheckedCreateNestedManyWithoutUserInput
    chat_sub_reminder_histories?: ChatSubReminderHistoryUncheckedCreateNestedManyWithoutUserInput
    google_meet_credential?: GoogleMeetCredentialUncheckedCreateNestedOneWithoutUserInput
    google_meet_sessions?: GoogleMeetSessionUncheckedCreateNestedManyWithoutUserInput
    meetwise_documents?: MeetWiseUncheckedCreateNestedManyWithoutAuthorInput
    notifications?: NotificationUncheckedCreateNestedManyWithoutUserInput
    reminders?: ReminderUncheckedCreateNestedManyWithoutUserInput
    assigned_follow_ups?: FollowUpUncheckedCreateNestedManyWithoutAssigneeInput
  }

  export type UserCreateOrConnectWithoutCreated_follow_upsInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutCreated_follow_upsInput, UserUncheckedCreateWithoutCreated_follow_upsInput>
  }

  export type TaskCreateWithoutFollow_upInput = {
    id?: string
    title: string
    description?: string | null
    is_completed?: boolean
    is_deleted?: boolean
    deleted_at?: Date | string | null
    created_at?: Date | string
    updated_at?: Date | string
  }

  export type TaskUncheckedCreateWithoutFollow_upInput = {
    id?: string
    title: string
    description?: string | null
    is_completed?: boolean
    is_deleted?: boolean
    deleted_at?: Date | string | null
    created_at?: Date | string
    updated_at?: Date | string
  }

  export type TaskCreateOrConnectWithoutFollow_upInput = {
    where: TaskWhereUniqueInput
    create: XOR<TaskCreateWithoutFollow_upInput, TaskUncheckedCreateWithoutFollow_upInput>
  }

  export type TaskCreateManyFollow_upInputEnvelope = {
    data: TaskCreateManyFollow_upInput | TaskCreateManyFollow_upInput[]
    skipDuplicates?: boolean
  }

  export type UserUpsertWithoutAssigned_follow_upsInput = {
    update: XOR<UserUpdateWithoutAssigned_follow_upsInput, UserUncheckedUpdateWithoutAssigned_follow_upsInput>
    create: XOR<UserCreateWithoutAssigned_follow_upsInput, UserUncheckedCreateWithoutAssigned_follow_upsInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutAssigned_follow_upsInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutAssigned_follow_upsInput, UserUncheckedUpdateWithoutAssigned_follow_upsInput>
  }

  export type UserUpdateWithoutAssigned_follow_upsInput = {
    id?: StringFieldUpdateOperationsInput | string
    username?: StringFieldUpdateOperationsInput | string
    address?: NullableStringFieldUpdateOperationsInput | string | null
    email?: StringFieldUpdateOperationsInput | string
    password_hash?: StringFieldUpdateOperationsInput | string
    phone_number?: NullableStringFieldUpdateOperationsInput | string | null
    profile_picture?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumStatusUserNameFieldUpdateOperationsInput | $Enums.StatusUserName
    is_verified?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    chat_reminder_details?: ChatReminderHistoryDetailUpdateManyWithoutUserNestedInput
    chat_sub_reminder_histories?: ChatSubReminderHistoryUpdateManyWithoutUserNestedInput
    google_meet_credential?: GoogleMeetCredentialUpdateOneWithoutUserNestedInput
    google_meet_sessions?: GoogleMeetSessionUpdateManyWithoutUserNestedInput
    meetwise_documents?: MeetWiseUpdateManyWithoutAuthorNestedInput
    notifications?: NotificationUpdateManyWithoutUserNestedInput
    reminders?: ReminderUpdateManyWithoutUserNestedInput
    created_follow_ups?: FollowUpUpdateManyWithoutCreated_byNestedInput
    role?: RoleUpdateOneRequiredWithoutUsersNestedInput
  }

  export type UserUncheckedUpdateWithoutAssigned_follow_upsInput = {
    id?: StringFieldUpdateOperationsInput | string
    username?: StringFieldUpdateOperationsInput | string
    address?: NullableStringFieldUpdateOperationsInput | string | null
    email?: StringFieldUpdateOperationsInput | string
    password_hash?: StringFieldUpdateOperationsInput | string
    phone_number?: NullableStringFieldUpdateOperationsInput | string | null
    profile_picture?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumStatusUserNameFieldUpdateOperationsInput | $Enums.StatusUserName
    is_verified?: BoolFieldUpdateOperationsInput | boolean
    role_id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    chat_reminder_details?: ChatReminderHistoryDetailUncheckedUpdateManyWithoutUserNestedInput
    chat_sub_reminder_histories?: ChatSubReminderHistoryUncheckedUpdateManyWithoutUserNestedInput
    google_meet_credential?: GoogleMeetCredentialUncheckedUpdateOneWithoutUserNestedInput
    google_meet_sessions?: GoogleMeetSessionUncheckedUpdateManyWithoutUserNestedInput
    meetwise_documents?: MeetWiseUncheckedUpdateManyWithoutAuthorNestedInput
    notifications?: NotificationUncheckedUpdateManyWithoutUserNestedInput
    reminders?: ReminderUncheckedUpdateManyWithoutUserNestedInput
    created_follow_ups?: FollowUpUncheckedUpdateManyWithoutCreated_byNestedInput
  }

  export type UserUpsertWithoutCreated_follow_upsInput = {
    update: XOR<UserUpdateWithoutCreated_follow_upsInput, UserUncheckedUpdateWithoutCreated_follow_upsInput>
    create: XOR<UserCreateWithoutCreated_follow_upsInput, UserUncheckedCreateWithoutCreated_follow_upsInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutCreated_follow_upsInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutCreated_follow_upsInput, UserUncheckedUpdateWithoutCreated_follow_upsInput>
  }

  export type UserUpdateWithoutCreated_follow_upsInput = {
    id?: StringFieldUpdateOperationsInput | string
    username?: StringFieldUpdateOperationsInput | string
    address?: NullableStringFieldUpdateOperationsInput | string | null
    email?: StringFieldUpdateOperationsInput | string
    password_hash?: StringFieldUpdateOperationsInput | string
    phone_number?: NullableStringFieldUpdateOperationsInput | string | null
    profile_picture?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumStatusUserNameFieldUpdateOperationsInput | $Enums.StatusUserName
    is_verified?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    chat_reminder_details?: ChatReminderHistoryDetailUpdateManyWithoutUserNestedInput
    chat_sub_reminder_histories?: ChatSubReminderHistoryUpdateManyWithoutUserNestedInput
    google_meet_credential?: GoogleMeetCredentialUpdateOneWithoutUserNestedInput
    google_meet_sessions?: GoogleMeetSessionUpdateManyWithoutUserNestedInput
    meetwise_documents?: MeetWiseUpdateManyWithoutAuthorNestedInput
    notifications?: NotificationUpdateManyWithoutUserNestedInput
    reminders?: ReminderUpdateManyWithoutUserNestedInput
    assigned_follow_ups?: FollowUpUpdateManyWithoutAssigneeNestedInput
    role?: RoleUpdateOneRequiredWithoutUsersNestedInput
  }

  export type UserUncheckedUpdateWithoutCreated_follow_upsInput = {
    id?: StringFieldUpdateOperationsInput | string
    username?: StringFieldUpdateOperationsInput | string
    address?: NullableStringFieldUpdateOperationsInput | string | null
    email?: StringFieldUpdateOperationsInput | string
    password_hash?: StringFieldUpdateOperationsInput | string
    phone_number?: NullableStringFieldUpdateOperationsInput | string | null
    profile_picture?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumStatusUserNameFieldUpdateOperationsInput | $Enums.StatusUserName
    is_verified?: BoolFieldUpdateOperationsInput | boolean
    role_id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    chat_reminder_details?: ChatReminderHistoryDetailUncheckedUpdateManyWithoutUserNestedInput
    chat_sub_reminder_histories?: ChatSubReminderHistoryUncheckedUpdateManyWithoutUserNestedInput
    google_meet_credential?: GoogleMeetCredentialUncheckedUpdateOneWithoutUserNestedInput
    google_meet_sessions?: GoogleMeetSessionUncheckedUpdateManyWithoutUserNestedInput
    meetwise_documents?: MeetWiseUncheckedUpdateManyWithoutAuthorNestedInput
    notifications?: NotificationUncheckedUpdateManyWithoutUserNestedInput
    reminders?: ReminderUncheckedUpdateManyWithoutUserNestedInput
    assigned_follow_ups?: FollowUpUncheckedUpdateManyWithoutAssigneeNestedInput
  }

  export type TaskUpsertWithWhereUniqueWithoutFollow_upInput = {
    where: TaskWhereUniqueInput
    update: XOR<TaskUpdateWithoutFollow_upInput, TaskUncheckedUpdateWithoutFollow_upInput>
    create: XOR<TaskCreateWithoutFollow_upInput, TaskUncheckedCreateWithoutFollow_upInput>
  }

  export type TaskUpdateWithWhereUniqueWithoutFollow_upInput = {
    where: TaskWhereUniqueInput
    data: XOR<TaskUpdateWithoutFollow_upInput, TaskUncheckedUpdateWithoutFollow_upInput>
  }

  export type TaskUpdateManyWithWhereWithoutFollow_upInput = {
    where: TaskScalarWhereInput
    data: XOR<TaskUpdateManyMutationInput, TaskUncheckedUpdateManyWithoutFollow_upInput>
  }

  export type TaskScalarWhereInput = {
    AND?: TaskScalarWhereInput | TaskScalarWhereInput[]
    OR?: TaskScalarWhereInput[]
    NOT?: TaskScalarWhereInput | TaskScalarWhereInput[]
    id?: StringFilter<"Task"> | string
    follow_up_id?: StringFilter<"Task"> | string
    title?: StringFilter<"Task"> | string
    description?: StringNullableFilter<"Task"> | string | null
    is_completed?: BoolFilter<"Task"> | boolean
    is_deleted?: BoolFilter<"Task"> | boolean
    deleted_at?: DateTimeNullableFilter<"Task"> | Date | string | null
    created_at?: DateTimeFilter<"Task"> | Date | string
    updated_at?: DateTimeFilter<"Task"> | Date | string
  }

  export type FollowUpCreateWithoutTasksInput = {
    id?: string
    title: string
    meeting_title?: string | null
    description?: string | null
    priority?: $Enums.FollowUpPriorityName
    status?: $Enums.FollowUpStatusName
    due_date?: Date | string | null
    is_deleted?: boolean
    deleted_at?: Date | string | null
    created_at?: Date | string
    updated_at?: Date | string
    assignee?: UserCreateNestedOneWithoutAssigned_follow_upsInput
    created_by: UserCreateNestedOneWithoutCreated_follow_upsInput
  }

  export type FollowUpUncheckedCreateWithoutTasksInput = {
    id?: string
    title: string
    meeting_title?: string | null
    description?: string | null
    priority?: $Enums.FollowUpPriorityName
    status?: $Enums.FollowUpStatusName
    due_date?: Date | string | null
    assignee_id?: string | null
    created_by_id: string
    is_deleted?: boolean
    deleted_at?: Date | string | null
    created_at?: Date | string
    updated_at?: Date | string
  }

  export type FollowUpCreateOrConnectWithoutTasksInput = {
    where: FollowUpWhereUniqueInput
    create: XOR<FollowUpCreateWithoutTasksInput, FollowUpUncheckedCreateWithoutTasksInput>
  }

  export type FollowUpUpsertWithoutTasksInput = {
    update: XOR<FollowUpUpdateWithoutTasksInput, FollowUpUncheckedUpdateWithoutTasksInput>
    create: XOR<FollowUpCreateWithoutTasksInput, FollowUpUncheckedCreateWithoutTasksInput>
    where?: FollowUpWhereInput
  }

  export type FollowUpUpdateToOneWithWhereWithoutTasksInput = {
    where?: FollowUpWhereInput
    data: XOR<FollowUpUpdateWithoutTasksInput, FollowUpUncheckedUpdateWithoutTasksInput>
  }

  export type FollowUpUpdateWithoutTasksInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    meeting_title?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    priority?: EnumFollowUpPriorityNameFieldUpdateOperationsInput | $Enums.FollowUpPriorityName
    status?: EnumFollowUpStatusNameFieldUpdateOperationsInput | $Enums.FollowUpStatusName
    due_date?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    is_deleted?: BoolFieldUpdateOperationsInput | boolean
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    assignee?: UserUpdateOneWithoutAssigned_follow_upsNestedInput
    created_by?: UserUpdateOneRequiredWithoutCreated_follow_upsNestedInput
  }

  export type FollowUpUncheckedUpdateWithoutTasksInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    meeting_title?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    priority?: EnumFollowUpPriorityNameFieldUpdateOperationsInput | $Enums.FollowUpPriorityName
    status?: EnumFollowUpStatusNameFieldUpdateOperationsInput | $Enums.FollowUpStatusName
    due_date?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    assignee_id?: NullableStringFieldUpdateOperationsInput | string | null
    created_by_id?: StringFieldUpdateOperationsInput | string
    is_deleted?: BoolFieldUpdateOperationsInput | boolean
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ChatReminderHistoryDetailCreateWithoutParent_chatInput = {
    id?: string
    message: string
    message_length: number
    created_at?: Date | string
    user: UserCreateNestedOneWithoutChat_reminder_detailsInput
  }

  export type ChatReminderHistoryDetailUncheckedCreateWithoutParent_chatInput = {
    id?: string
    message: string
    message_length: number
    user_id: string
    created_at?: Date | string
  }

  export type ChatReminderHistoryDetailCreateOrConnectWithoutParent_chatInput = {
    where: ChatReminderHistoryDetailWhereUniqueInput
    create: XOR<ChatReminderHistoryDetailCreateWithoutParent_chatInput, ChatReminderHistoryDetailUncheckedCreateWithoutParent_chatInput>
  }

  export type ChatReminderHistoryDetailCreateManyParent_chatInputEnvelope = {
    data: ChatReminderHistoryDetailCreateManyParent_chatInput | ChatReminderHistoryDetailCreateManyParent_chatInput[]
    skipDuplicates?: boolean
  }

  export type UserCreateWithoutChat_sub_reminder_historiesInput = {
    id?: string
    username: string
    address?: string | null
    email: string
    password_hash: string
    phone_number?: string | null
    profile_picture?: string | null
    status?: $Enums.StatusUserName
    is_verified?: boolean
    created_at?: Date | string
    updated_at?: Date | string
    deleted_at?: Date | string | null
    chat_reminder_details?: ChatReminderHistoryDetailCreateNestedManyWithoutUserInput
    google_meet_credential?: GoogleMeetCredentialCreateNestedOneWithoutUserInput
    google_meet_sessions?: GoogleMeetSessionCreateNestedManyWithoutUserInput
    meetwise_documents?: MeetWiseCreateNestedManyWithoutAuthorInput
    notifications?: NotificationCreateNestedManyWithoutUserInput
    reminders?: ReminderCreateNestedManyWithoutUserInput
    assigned_follow_ups?: FollowUpCreateNestedManyWithoutAssigneeInput
    created_follow_ups?: FollowUpCreateNestedManyWithoutCreated_byInput
    role: RoleCreateNestedOneWithoutUsersInput
  }

  export type UserUncheckedCreateWithoutChat_sub_reminder_historiesInput = {
    id?: string
    username: string
    address?: string | null
    email: string
    password_hash: string
    phone_number?: string | null
    profile_picture?: string | null
    status?: $Enums.StatusUserName
    is_verified?: boolean
    role_id: string
    created_at?: Date | string
    updated_at?: Date | string
    deleted_at?: Date | string | null
    chat_reminder_details?: ChatReminderHistoryDetailUncheckedCreateNestedManyWithoutUserInput
    google_meet_credential?: GoogleMeetCredentialUncheckedCreateNestedOneWithoutUserInput
    google_meet_sessions?: GoogleMeetSessionUncheckedCreateNestedManyWithoutUserInput
    meetwise_documents?: MeetWiseUncheckedCreateNestedManyWithoutAuthorInput
    notifications?: NotificationUncheckedCreateNestedManyWithoutUserInput
    reminders?: ReminderUncheckedCreateNestedManyWithoutUserInput
    assigned_follow_ups?: FollowUpUncheckedCreateNestedManyWithoutAssigneeInput
    created_follow_ups?: FollowUpUncheckedCreateNestedManyWithoutCreated_byInput
  }

  export type UserCreateOrConnectWithoutChat_sub_reminder_historiesInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutChat_sub_reminder_historiesInput, UserUncheckedCreateWithoutChat_sub_reminder_historiesInput>
  }

  export type ChatReminderHistoryDetailUpsertWithWhereUniqueWithoutParent_chatInput = {
    where: ChatReminderHistoryDetailWhereUniqueInput
    update: XOR<ChatReminderHistoryDetailUpdateWithoutParent_chatInput, ChatReminderHistoryDetailUncheckedUpdateWithoutParent_chatInput>
    create: XOR<ChatReminderHistoryDetailCreateWithoutParent_chatInput, ChatReminderHistoryDetailUncheckedCreateWithoutParent_chatInput>
  }

  export type ChatReminderHistoryDetailUpdateWithWhereUniqueWithoutParent_chatInput = {
    where: ChatReminderHistoryDetailWhereUniqueInput
    data: XOR<ChatReminderHistoryDetailUpdateWithoutParent_chatInput, ChatReminderHistoryDetailUncheckedUpdateWithoutParent_chatInput>
  }

  export type ChatReminderHistoryDetailUpdateManyWithWhereWithoutParent_chatInput = {
    where: ChatReminderHistoryDetailScalarWhereInput
    data: XOR<ChatReminderHistoryDetailUpdateManyMutationInput, ChatReminderHistoryDetailUncheckedUpdateManyWithoutParent_chatInput>
  }

  export type UserUpsertWithoutChat_sub_reminder_historiesInput = {
    update: XOR<UserUpdateWithoutChat_sub_reminder_historiesInput, UserUncheckedUpdateWithoutChat_sub_reminder_historiesInput>
    create: XOR<UserCreateWithoutChat_sub_reminder_historiesInput, UserUncheckedCreateWithoutChat_sub_reminder_historiesInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutChat_sub_reminder_historiesInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutChat_sub_reminder_historiesInput, UserUncheckedUpdateWithoutChat_sub_reminder_historiesInput>
  }

  export type UserUpdateWithoutChat_sub_reminder_historiesInput = {
    id?: StringFieldUpdateOperationsInput | string
    username?: StringFieldUpdateOperationsInput | string
    address?: NullableStringFieldUpdateOperationsInput | string | null
    email?: StringFieldUpdateOperationsInput | string
    password_hash?: StringFieldUpdateOperationsInput | string
    phone_number?: NullableStringFieldUpdateOperationsInput | string | null
    profile_picture?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumStatusUserNameFieldUpdateOperationsInput | $Enums.StatusUserName
    is_verified?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    chat_reminder_details?: ChatReminderHistoryDetailUpdateManyWithoutUserNestedInput
    google_meet_credential?: GoogleMeetCredentialUpdateOneWithoutUserNestedInput
    google_meet_sessions?: GoogleMeetSessionUpdateManyWithoutUserNestedInput
    meetwise_documents?: MeetWiseUpdateManyWithoutAuthorNestedInput
    notifications?: NotificationUpdateManyWithoutUserNestedInput
    reminders?: ReminderUpdateManyWithoutUserNestedInput
    assigned_follow_ups?: FollowUpUpdateManyWithoutAssigneeNestedInput
    created_follow_ups?: FollowUpUpdateManyWithoutCreated_byNestedInput
    role?: RoleUpdateOneRequiredWithoutUsersNestedInput
  }

  export type UserUncheckedUpdateWithoutChat_sub_reminder_historiesInput = {
    id?: StringFieldUpdateOperationsInput | string
    username?: StringFieldUpdateOperationsInput | string
    address?: NullableStringFieldUpdateOperationsInput | string | null
    email?: StringFieldUpdateOperationsInput | string
    password_hash?: StringFieldUpdateOperationsInput | string
    phone_number?: NullableStringFieldUpdateOperationsInput | string | null
    profile_picture?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumStatusUserNameFieldUpdateOperationsInput | $Enums.StatusUserName
    is_verified?: BoolFieldUpdateOperationsInput | boolean
    role_id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    chat_reminder_details?: ChatReminderHistoryDetailUncheckedUpdateManyWithoutUserNestedInput
    google_meet_credential?: GoogleMeetCredentialUncheckedUpdateOneWithoutUserNestedInput
    google_meet_sessions?: GoogleMeetSessionUncheckedUpdateManyWithoutUserNestedInput
    meetwise_documents?: MeetWiseUncheckedUpdateManyWithoutAuthorNestedInput
    notifications?: NotificationUncheckedUpdateManyWithoutUserNestedInput
    reminders?: ReminderUncheckedUpdateManyWithoutUserNestedInput
    assigned_follow_ups?: FollowUpUncheckedUpdateManyWithoutAssigneeNestedInput
    created_follow_ups?: FollowUpUncheckedUpdateManyWithoutCreated_byNestedInput
  }

  export type ChatSubReminderHistoryCreateWithoutDetailsInput = {
    id?: string
    title: string
    created_at?: Date | string
    updated_at?: Date | string
    deleted_at?: Date | string | null
    user: UserCreateNestedOneWithoutChat_sub_reminder_historiesInput
  }

  export type ChatSubReminderHistoryUncheckedCreateWithoutDetailsInput = {
    id?: string
    title: string
    user_id: string
    created_at?: Date | string
    updated_at?: Date | string
    deleted_at?: Date | string | null
  }

  export type ChatSubReminderHistoryCreateOrConnectWithoutDetailsInput = {
    where: ChatSubReminderHistoryWhereUniqueInput
    create: XOR<ChatSubReminderHistoryCreateWithoutDetailsInput, ChatSubReminderHistoryUncheckedCreateWithoutDetailsInput>
  }

  export type UserCreateWithoutChat_reminder_detailsInput = {
    id?: string
    username: string
    address?: string | null
    email: string
    password_hash: string
    phone_number?: string | null
    profile_picture?: string | null
    status?: $Enums.StatusUserName
    is_verified?: boolean
    created_at?: Date | string
    updated_at?: Date | string
    deleted_at?: Date | string | null
    chat_sub_reminder_histories?: ChatSubReminderHistoryCreateNestedManyWithoutUserInput
    google_meet_credential?: GoogleMeetCredentialCreateNestedOneWithoutUserInput
    google_meet_sessions?: GoogleMeetSessionCreateNestedManyWithoutUserInput
    meetwise_documents?: MeetWiseCreateNestedManyWithoutAuthorInput
    notifications?: NotificationCreateNestedManyWithoutUserInput
    reminders?: ReminderCreateNestedManyWithoutUserInput
    assigned_follow_ups?: FollowUpCreateNestedManyWithoutAssigneeInput
    created_follow_ups?: FollowUpCreateNestedManyWithoutCreated_byInput
    role: RoleCreateNestedOneWithoutUsersInput
  }

  export type UserUncheckedCreateWithoutChat_reminder_detailsInput = {
    id?: string
    username: string
    address?: string | null
    email: string
    password_hash: string
    phone_number?: string | null
    profile_picture?: string | null
    status?: $Enums.StatusUserName
    is_verified?: boolean
    role_id: string
    created_at?: Date | string
    updated_at?: Date | string
    deleted_at?: Date | string | null
    chat_sub_reminder_histories?: ChatSubReminderHistoryUncheckedCreateNestedManyWithoutUserInput
    google_meet_credential?: GoogleMeetCredentialUncheckedCreateNestedOneWithoutUserInput
    google_meet_sessions?: GoogleMeetSessionUncheckedCreateNestedManyWithoutUserInput
    meetwise_documents?: MeetWiseUncheckedCreateNestedManyWithoutAuthorInput
    notifications?: NotificationUncheckedCreateNestedManyWithoutUserInput
    reminders?: ReminderUncheckedCreateNestedManyWithoutUserInput
    assigned_follow_ups?: FollowUpUncheckedCreateNestedManyWithoutAssigneeInput
    created_follow_ups?: FollowUpUncheckedCreateNestedManyWithoutCreated_byInput
  }

  export type UserCreateOrConnectWithoutChat_reminder_detailsInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutChat_reminder_detailsInput, UserUncheckedCreateWithoutChat_reminder_detailsInput>
  }

  export type ChatSubReminderHistoryUpsertWithoutDetailsInput = {
    update: XOR<ChatSubReminderHistoryUpdateWithoutDetailsInput, ChatSubReminderHistoryUncheckedUpdateWithoutDetailsInput>
    create: XOR<ChatSubReminderHistoryCreateWithoutDetailsInput, ChatSubReminderHistoryUncheckedCreateWithoutDetailsInput>
    where?: ChatSubReminderHistoryWhereInput
  }

  export type ChatSubReminderHistoryUpdateToOneWithWhereWithoutDetailsInput = {
    where?: ChatSubReminderHistoryWhereInput
    data: XOR<ChatSubReminderHistoryUpdateWithoutDetailsInput, ChatSubReminderHistoryUncheckedUpdateWithoutDetailsInput>
  }

  export type ChatSubReminderHistoryUpdateWithoutDetailsInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    user?: UserUpdateOneRequiredWithoutChat_sub_reminder_historiesNestedInput
  }

  export type ChatSubReminderHistoryUncheckedUpdateWithoutDetailsInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    user_id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type UserUpsertWithoutChat_reminder_detailsInput = {
    update: XOR<UserUpdateWithoutChat_reminder_detailsInput, UserUncheckedUpdateWithoutChat_reminder_detailsInput>
    create: XOR<UserCreateWithoutChat_reminder_detailsInput, UserUncheckedCreateWithoutChat_reminder_detailsInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutChat_reminder_detailsInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutChat_reminder_detailsInput, UserUncheckedUpdateWithoutChat_reminder_detailsInput>
  }

  export type UserUpdateWithoutChat_reminder_detailsInput = {
    id?: StringFieldUpdateOperationsInput | string
    username?: StringFieldUpdateOperationsInput | string
    address?: NullableStringFieldUpdateOperationsInput | string | null
    email?: StringFieldUpdateOperationsInput | string
    password_hash?: StringFieldUpdateOperationsInput | string
    phone_number?: NullableStringFieldUpdateOperationsInput | string | null
    profile_picture?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumStatusUserNameFieldUpdateOperationsInput | $Enums.StatusUserName
    is_verified?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    chat_sub_reminder_histories?: ChatSubReminderHistoryUpdateManyWithoutUserNestedInput
    google_meet_credential?: GoogleMeetCredentialUpdateOneWithoutUserNestedInput
    google_meet_sessions?: GoogleMeetSessionUpdateManyWithoutUserNestedInput
    meetwise_documents?: MeetWiseUpdateManyWithoutAuthorNestedInput
    notifications?: NotificationUpdateManyWithoutUserNestedInput
    reminders?: ReminderUpdateManyWithoutUserNestedInput
    assigned_follow_ups?: FollowUpUpdateManyWithoutAssigneeNestedInput
    created_follow_ups?: FollowUpUpdateManyWithoutCreated_byNestedInput
    role?: RoleUpdateOneRequiredWithoutUsersNestedInput
  }

  export type UserUncheckedUpdateWithoutChat_reminder_detailsInput = {
    id?: StringFieldUpdateOperationsInput | string
    username?: StringFieldUpdateOperationsInput | string
    address?: NullableStringFieldUpdateOperationsInput | string | null
    email?: StringFieldUpdateOperationsInput | string
    password_hash?: StringFieldUpdateOperationsInput | string
    phone_number?: NullableStringFieldUpdateOperationsInput | string | null
    profile_picture?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumStatusUserNameFieldUpdateOperationsInput | $Enums.StatusUserName
    is_verified?: BoolFieldUpdateOperationsInput | boolean
    role_id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    chat_sub_reminder_histories?: ChatSubReminderHistoryUncheckedUpdateManyWithoutUserNestedInput
    google_meet_credential?: GoogleMeetCredentialUncheckedUpdateOneWithoutUserNestedInput
    google_meet_sessions?: GoogleMeetSessionUncheckedUpdateManyWithoutUserNestedInput
    meetwise_documents?: MeetWiseUncheckedUpdateManyWithoutAuthorNestedInput
    notifications?: NotificationUncheckedUpdateManyWithoutUserNestedInput
    reminders?: ReminderUncheckedUpdateManyWithoutUserNestedInput
    assigned_follow_ups?: FollowUpUncheckedUpdateManyWithoutAssigneeNestedInput
    created_follow_ups?: FollowUpUncheckedUpdateManyWithoutCreated_byNestedInput
  }

  export type UserCreateManyRoleInput = {
    id?: string
    username: string
    address?: string | null
    email: string
    password_hash: string
    phone_number?: string | null
    profile_picture?: string | null
    status?: $Enums.StatusUserName
    is_verified?: boolean
    created_at?: Date | string
    updated_at?: Date | string
    deleted_at?: Date | string | null
  }

  export type UserUpdateWithoutRoleInput = {
    id?: StringFieldUpdateOperationsInput | string
    username?: StringFieldUpdateOperationsInput | string
    address?: NullableStringFieldUpdateOperationsInput | string | null
    email?: StringFieldUpdateOperationsInput | string
    password_hash?: StringFieldUpdateOperationsInput | string
    phone_number?: NullableStringFieldUpdateOperationsInput | string | null
    profile_picture?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumStatusUserNameFieldUpdateOperationsInput | $Enums.StatusUserName
    is_verified?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    chat_reminder_details?: ChatReminderHistoryDetailUpdateManyWithoutUserNestedInput
    chat_sub_reminder_histories?: ChatSubReminderHistoryUpdateManyWithoutUserNestedInput
    google_meet_credential?: GoogleMeetCredentialUpdateOneWithoutUserNestedInput
    google_meet_sessions?: GoogleMeetSessionUpdateManyWithoutUserNestedInput
    meetwise_documents?: MeetWiseUpdateManyWithoutAuthorNestedInput
    notifications?: NotificationUpdateManyWithoutUserNestedInput
    reminders?: ReminderUpdateManyWithoutUserNestedInput
    assigned_follow_ups?: FollowUpUpdateManyWithoutAssigneeNestedInput
    created_follow_ups?: FollowUpUpdateManyWithoutCreated_byNestedInput
  }

  export type UserUncheckedUpdateWithoutRoleInput = {
    id?: StringFieldUpdateOperationsInput | string
    username?: StringFieldUpdateOperationsInput | string
    address?: NullableStringFieldUpdateOperationsInput | string | null
    email?: StringFieldUpdateOperationsInput | string
    password_hash?: StringFieldUpdateOperationsInput | string
    phone_number?: NullableStringFieldUpdateOperationsInput | string | null
    profile_picture?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumStatusUserNameFieldUpdateOperationsInput | $Enums.StatusUserName
    is_verified?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    chat_reminder_details?: ChatReminderHistoryDetailUncheckedUpdateManyWithoutUserNestedInput
    chat_sub_reminder_histories?: ChatSubReminderHistoryUncheckedUpdateManyWithoutUserNestedInput
    google_meet_credential?: GoogleMeetCredentialUncheckedUpdateOneWithoutUserNestedInput
    google_meet_sessions?: GoogleMeetSessionUncheckedUpdateManyWithoutUserNestedInput
    meetwise_documents?: MeetWiseUncheckedUpdateManyWithoutAuthorNestedInput
    notifications?: NotificationUncheckedUpdateManyWithoutUserNestedInput
    reminders?: ReminderUncheckedUpdateManyWithoutUserNestedInput
    assigned_follow_ups?: FollowUpUncheckedUpdateManyWithoutAssigneeNestedInput
    created_follow_ups?: FollowUpUncheckedUpdateManyWithoutCreated_byNestedInput
  }

  export type UserUncheckedUpdateManyWithoutRoleInput = {
    id?: StringFieldUpdateOperationsInput | string
    username?: StringFieldUpdateOperationsInput | string
    address?: NullableStringFieldUpdateOperationsInput | string | null
    email?: StringFieldUpdateOperationsInput | string
    password_hash?: StringFieldUpdateOperationsInput | string
    phone_number?: NullableStringFieldUpdateOperationsInput | string | null
    profile_picture?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumStatusUserNameFieldUpdateOperationsInput | $Enums.StatusUserName
    is_verified?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type ChatReminderHistoryDetailCreateManyUserInput = {
    id?: string
    message: string
    message_length: number
    parent_chat_id: string
    created_at?: Date | string
  }

  export type ChatSubReminderHistoryCreateManyUserInput = {
    id?: string
    title: string
    created_at?: Date | string
    updated_at?: Date | string
    deleted_at?: Date | string | null
  }

  export type GoogleMeetSessionCreateManyUserInput = {
    id?: string
    space_name: string
    meeting_uri: string
    meeting_code?: string | null
    title: string
    created_at?: Date | string
    updated_at?: Date | string
  }

  export type MeetWiseCreateManyAuthorInput = {
    id?: string
    name_document: string
    text?: string | null
    pdf_path?: string | null
    is_deleted?: boolean
    created_at?: Date | string
    updated_at?: Date | string
    deleted_at?: Date | string | null
  }

  export type NotificationCreateManyUserInput = {
    id?: string
    title: string
    message: string
    type: $Enums.NotificationTypeName
    is_read?: boolean
    is_deleted?: boolean
    created_at?: Date | string
    updated_at?: Date | string
    deleted_at?: Date | string | null
  }

  export type ReminderCreateManyUserInput = {
    id?: string
    title: string
    timeline_activity: Date | string
    type: $Enums.ReminderTypeName
    is_deleted?: boolean
    created_at?: Date | string
    updated_at?: Date | string
    deleted_at?: Date | string | null
  }

  export type FollowUpCreateManyAssigneeInput = {
    id?: string
    title: string
    meeting_title?: string | null
    description?: string | null
    priority?: $Enums.FollowUpPriorityName
    status?: $Enums.FollowUpStatusName
    due_date?: Date | string | null
    created_by_id: string
    is_deleted?: boolean
    deleted_at?: Date | string | null
    created_at?: Date | string
    updated_at?: Date | string
  }

  export type FollowUpCreateManyCreated_byInput = {
    id?: string
    title: string
    meeting_title?: string | null
    description?: string | null
    priority?: $Enums.FollowUpPriorityName
    status?: $Enums.FollowUpStatusName
    due_date?: Date | string | null
    assignee_id?: string | null
    is_deleted?: boolean
    deleted_at?: Date | string | null
    created_at?: Date | string
    updated_at?: Date | string
  }

  export type ChatReminderHistoryDetailUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    message?: StringFieldUpdateOperationsInput | string
    message_length?: IntFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    parent_chat?: ChatSubReminderHistoryUpdateOneRequiredWithoutDetailsNestedInput
  }

  export type ChatReminderHistoryDetailUncheckedUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    message?: StringFieldUpdateOperationsInput | string
    message_length?: IntFieldUpdateOperationsInput | number
    parent_chat_id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ChatReminderHistoryDetailUncheckedUpdateManyWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    message?: StringFieldUpdateOperationsInput | string
    message_length?: IntFieldUpdateOperationsInput | number
    parent_chat_id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ChatSubReminderHistoryUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    details?: ChatReminderHistoryDetailUpdateManyWithoutParent_chatNestedInput
  }

  export type ChatSubReminderHistoryUncheckedUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    details?: ChatReminderHistoryDetailUncheckedUpdateManyWithoutParent_chatNestedInput
  }

  export type ChatSubReminderHistoryUncheckedUpdateManyWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type GoogleMeetSessionUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    space_name?: StringFieldUpdateOperationsInput | string
    meeting_uri?: StringFieldUpdateOperationsInput | string
    meeting_code?: NullableStringFieldUpdateOperationsInput | string | null
    title?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type GoogleMeetSessionUncheckedUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    space_name?: StringFieldUpdateOperationsInput | string
    meeting_uri?: StringFieldUpdateOperationsInput | string
    meeting_code?: NullableStringFieldUpdateOperationsInput | string | null
    title?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type GoogleMeetSessionUncheckedUpdateManyWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    space_name?: StringFieldUpdateOperationsInput | string
    meeting_uri?: StringFieldUpdateOperationsInput | string
    meeting_code?: NullableStringFieldUpdateOperationsInput | string | null
    title?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type MeetWiseUpdateWithoutAuthorInput = {
    id?: StringFieldUpdateOperationsInput | string
    name_document?: StringFieldUpdateOperationsInput | string
    text?: NullableStringFieldUpdateOperationsInput | string | null
    pdf_path?: NullableStringFieldUpdateOperationsInput | string | null
    is_deleted?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    document_histories?: DocumentHistoryUpdateManyWithoutDocumentNestedInput
  }

  export type MeetWiseUncheckedUpdateWithoutAuthorInput = {
    id?: StringFieldUpdateOperationsInput | string
    name_document?: StringFieldUpdateOperationsInput | string
    text?: NullableStringFieldUpdateOperationsInput | string | null
    pdf_path?: NullableStringFieldUpdateOperationsInput | string | null
    is_deleted?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    document_histories?: DocumentHistoryUncheckedUpdateManyWithoutDocumentNestedInput
  }

  export type MeetWiseUncheckedUpdateManyWithoutAuthorInput = {
    id?: StringFieldUpdateOperationsInput | string
    name_document?: StringFieldUpdateOperationsInput | string
    text?: NullableStringFieldUpdateOperationsInput | string | null
    pdf_path?: NullableStringFieldUpdateOperationsInput | string | null
    is_deleted?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type NotificationUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    message?: StringFieldUpdateOperationsInput | string
    type?: EnumNotificationTypeNameFieldUpdateOperationsInput | $Enums.NotificationTypeName
    is_read?: BoolFieldUpdateOperationsInput | boolean
    is_deleted?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type NotificationUncheckedUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    message?: StringFieldUpdateOperationsInput | string
    type?: EnumNotificationTypeNameFieldUpdateOperationsInput | $Enums.NotificationTypeName
    is_read?: BoolFieldUpdateOperationsInput | boolean
    is_deleted?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type NotificationUncheckedUpdateManyWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    message?: StringFieldUpdateOperationsInput | string
    type?: EnumNotificationTypeNameFieldUpdateOperationsInput | $Enums.NotificationTypeName
    is_read?: BoolFieldUpdateOperationsInput | boolean
    is_deleted?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type ReminderUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    timeline_activity?: DateTimeFieldUpdateOperationsInput | Date | string
    type?: EnumReminderTypeNameFieldUpdateOperationsInput | $Enums.ReminderTypeName
    is_deleted?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type ReminderUncheckedUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    timeline_activity?: DateTimeFieldUpdateOperationsInput | Date | string
    type?: EnumReminderTypeNameFieldUpdateOperationsInput | $Enums.ReminderTypeName
    is_deleted?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type ReminderUncheckedUpdateManyWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    timeline_activity?: DateTimeFieldUpdateOperationsInput | Date | string
    type?: EnumReminderTypeNameFieldUpdateOperationsInput | $Enums.ReminderTypeName
    is_deleted?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type FollowUpUpdateWithoutAssigneeInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    meeting_title?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    priority?: EnumFollowUpPriorityNameFieldUpdateOperationsInput | $Enums.FollowUpPriorityName
    status?: EnumFollowUpStatusNameFieldUpdateOperationsInput | $Enums.FollowUpStatusName
    due_date?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    is_deleted?: BoolFieldUpdateOperationsInput | boolean
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: UserUpdateOneRequiredWithoutCreated_follow_upsNestedInput
    tasks?: TaskUpdateManyWithoutFollow_upNestedInput
  }

  export type FollowUpUncheckedUpdateWithoutAssigneeInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    meeting_title?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    priority?: EnumFollowUpPriorityNameFieldUpdateOperationsInput | $Enums.FollowUpPriorityName
    status?: EnumFollowUpStatusNameFieldUpdateOperationsInput | $Enums.FollowUpStatusName
    due_date?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    created_by_id?: StringFieldUpdateOperationsInput | string
    is_deleted?: BoolFieldUpdateOperationsInput | boolean
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    tasks?: TaskUncheckedUpdateManyWithoutFollow_upNestedInput
  }

  export type FollowUpUncheckedUpdateManyWithoutAssigneeInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    meeting_title?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    priority?: EnumFollowUpPriorityNameFieldUpdateOperationsInput | $Enums.FollowUpPriorityName
    status?: EnumFollowUpStatusNameFieldUpdateOperationsInput | $Enums.FollowUpStatusName
    due_date?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    created_by_id?: StringFieldUpdateOperationsInput | string
    is_deleted?: BoolFieldUpdateOperationsInput | boolean
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type FollowUpUpdateWithoutCreated_byInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    meeting_title?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    priority?: EnumFollowUpPriorityNameFieldUpdateOperationsInput | $Enums.FollowUpPriorityName
    status?: EnumFollowUpStatusNameFieldUpdateOperationsInput | $Enums.FollowUpStatusName
    due_date?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    is_deleted?: BoolFieldUpdateOperationsInput | boolean
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    assignee?: UserUpdateOneWithoutAssigned_follow_upsNestedInput
    tasks?: TaskUpdateManyWithoutFollow_upNestedInput
  }

  export type FollowUpUncheckedUpdateWithoutCreated_byInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    meeting_title?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    priority?: EnumFollowUpPriorityNameFieldUpdateOperationsInput | $Enums.FollowUpPriorityName
    status?: EnumFollowUpStatusNameFieldUpdateOperationsInput | $Enums.FollowUpStatusName
    due_date?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    assignee_id?: NullableStringFieldUpdateOperationsInput | string | null
    is_deleted?: BoolFieldUpdateOperationsInput | boolean
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    tasks?: TaskUncheckedUpdateManyWithoutFollow_upNestedInput
  }

  export type FollowUpUncheckedUpdateManyWithoutCreated_byInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    meeting_title?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    priority?: EnumFollowUpPriorityNameFieldUpdateOperationsInput | $Enums.FollowUpPriorityName
    status?: EnumFollowUpStatusNameFieldUpdateOperationsInput | $Enums.FollowUpStatusName
    due_date?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    assignee_id?: NullableStringFieldUpdateOperationsInput | string | null
    is_deleted?: BoolFieldUpdateOperationsInput | boolean
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type DocumentHistoryCreateManyDocumentInput = {
    id?: string
    text?: string | null
    is_deleted?: boolean
    created_at?: Date | string
    updated_at?: Date | string
    deleted_at?: Date | string | null
  }

  export type DocumentHistoryUpdateWithoutDocumentInput = {
    id?: StringFieldUpdateOperationsInput | string
    text?: NullableStringFieldUpdateOperationsInput | string | null
    is_deleted?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type DocumentHistoryUncheckedUpdateWithoutDocumentInput = {
    id?: StringFieldUpdateOperationsInput | string
    text?: NullableStringFieldUpdateOperationsInput | string | null
    is_deleted?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type DocumentHistoryUncheckedUpdateManyWithoutDocumentInput = {
    id?: StringFieldUpdateOperationsInput | string
    text?: NullableStringFieldUpdateOperationsInput | string | null
    is_deleted?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type TaskCreateManyFollow_upInput = {
    id?: string
    title: string
    description?: string | null
    is_completed?: boolean
    is_deleted?: boolean
    deleted_at?: Date | string | null
    created_at?: Date | string
    updated_at?: Date | string
  }

  export type TaskUpdateWithoutFollow_upInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    is_completed?: BoolFieldUpdateOperationsInput | boolean
    is_deleted?: BoolFieldUpdateOperationsInput | boolean
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TaskUncheckedUpdateWithoutFollow_upInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    is_completed?: BoolFieldUpdateOperationsInput | boolean
    is_deleted?: BoolFieldUpdateOperationsInput | boolean
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TaskUncheckedUpdateManyWithoutFollow_upInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    is_completed?: BoolFieldUpdateOperationsInput | boolean
    is_deleted?: BoolFieldUpdateOperationsInput | boolean
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ChatReminderHistoryDetailCreateManyParent_chatInput = {
    id?: string
    message: string
    message_length: number
    user_id: string
    created_at?: Date | string
  }

  export type ChatReminderHistoryDetailUpdateWithoutParent_chatInput = {
    id?: StringFieldUpdateOperationsInput | string
    message?: StringFieldUpdateOperationsInput | string
    message_length?: IntFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutChat_reminder_detailsNestedInput
  }

  export type ChatReminderHistoryDetailUncheckedUpdateWithoutParent_chatInput = {
    id?: StringFieldUpdateOperationsInput | string
    message?: StringFieldUpdateOperationsInput | string
    message_length?: IntFieldUpdateOperationsInput | number
    user_id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ChatReminderHistoryDetailUncheckedUpdateManyWithoutParent_chatInput = {
    id?: StringFieldUpdateOperationsInput | string
    message?: StringFieldUpdateOperationsInput | string
    message_length?: IntFieldUpdateOperationsInput | number
    user_id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }



  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}