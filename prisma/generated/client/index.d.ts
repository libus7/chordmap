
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
 * Model Song
 * 
 */
export type Song = $Result.DefaultSelection<Prisma.$SongPayload>
/**
 * Model Section
 * 
 */
export type Section = $Result.DefaultSelection<Prisma.$SectionPayload>
/**
 * Model ChordLine
 * 
 */
export type ChordLine = $Result.DefaultSelection<Prisma.$ChordLinePayload>
/**
 * Model Chord
 * 
 */
export type Chord = $Result.DefaultSelection<Prisma.$ChordPayload>
/**
 * Model Setlist
 * 
 */
export type Setlist = $Result.DefaultSelection<Prisma.$SetlistPayload>
/**
 * Model SetlistSong
 * 
 */
export type SetlistSong = $Result.DefaultSelection<Prisma.$SetlistSongPayload>

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient({
 *   adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL })
 * })
 * // Fetch zero or more Songs
 * const songs = await prisma.song.findMany()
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
   * // Fetch zero or more Songs
   * const songs = await prisma.song.findMany()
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
   * `prisma.song`: Exposes CRUD operations for the **Song** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Songs
    * const songs = await prisma.song.findMany()
    * ```
    */
  get song(): Prisma.SongDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.section`: Exposes CRUD operations for the **Section** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Sections
    * const sections = await prisma.section.findMany()
    * ```
    */
  get section(): Prisma.SectionDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.chordLine`: Exposes CRUD operations for the **ChordLine** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ChordLines
    * const chordLines = await prisma.chordLine.findMany()
    * ```
    */
  get chordLine(): Prisma.ChordLineDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.chord`: Exposes CRUD operations for the **Chord** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Chords
    * const chords = await prisma.chord.findMany()
    * ```
    */
  get chord(): Prisma.ChordDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.setlist`: Exposes CRUD operations for the **Setlist** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Setlists
    * const setlists = await prisma.setlist.findMany()
    * ```
    */
  get setlist(): Prisma.SetlistDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.setlistSong`: Exposes CRUD operations for the **SetlistSong** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more SetlistSongs
    * const setlistSongs = await prisma.setlistSong.findMany()
    * ```
    */
  get setlistSong(): Prisma.SetlistSongDelegate<ExtArgs, ClientOptions>;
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
   * Prisma Client JS version: 7.10.0
   * Query Engine version: 0edf323efd1d98336f3f0a68684b56f689b900d3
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
    Song: 'Song',
    Section: 'Section',
    ChordLine: 'ChordLine',
    Chord: 'Chord',
    Setlist: 'Setlist',
    SetlistSong: 'SetlistSong'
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
      modelProps: "song" | "section" | "chordLine" | "chord" | "setlist" | "setlistSong"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      Song: {
        payload: Prisma.$SongPayload<ExtArgs>
        fields: Prisma.SongFieldRefs
        operations: {
          findUnique: {
            args: Prisma.SongFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SongPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.SongFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SongPayload>
          }
          findFirst: {
            args: Prisma.SongFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SongPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.SongFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SongPayload>
          }
          findMany: {
            args: Prisma.SongFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SongPayload>[]
          }
          create: {
            args: Prisma.SongCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SongPayload>
          }
          createMany: {
            args: Prisma.SongCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.SongCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SongPayload>[]
          }
          delete: {
            args: Prisma.SongDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SongPayload>
          }
          update: {
            args: Prisma.SongUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SongPayload>
          }
          deleteMany: {
            args: Prisma.SongDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.SongUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.SongUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SongPayload>[]
          }
          upsert: {
            args: Prisma.SongUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SongPayload>
          }
          aggregate: {
            args: Prisma.SongAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateSong>
          }
          groupBy: {
            args: Prisma.SongGroupByArgs<ExtArgs>
            result: $Utils.Optional<SongGroupByOutputType>[]
          }
          count: {
            args: Prisma.SongCountArgs<ExtArgs>
            result: $Utils.Optional<SongCountAggregateOutputType> | number
          }
        }
      }
      Section: {
        payload: Prisma.$SectionPayload<ExtArgs>
        fields: Prisma.SectionFieldRefs
        operations: {
          findUnique: {
            args: Prisma.SectionFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SectionPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.SectionFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SectionPayload>
          }
          findFirst: {
            args: Prisma.SectionFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SectionPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.SectionFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SectionPayload>
          }
          findMany: {
            args: Prisma.SectionFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SectionPayload>[]
          }
          create: {
            args: Prisma.SectionCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SectionPayload>
          }
          createMany: {
            args: Prisma.SectionCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.SectionCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SectionPayload>[]
          }
          delete: {
            args: Prisma.SectionDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SectionPayload>
          }
          update: {
            args: Prisma.SectionUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SectionPayload>
          }
          deleteMany: {
            args: Prisma.SectionDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.SectionUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.SectionUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SectionPayload>[]
          }
          upsert: {
            args: Prisma.SectionUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SectionPayload>
          }
          aggregate: {
            args: Prisma.SectionAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateSection>
          }
          groupBy: {
            args: Prisma.SectionGroupByArgs<ExtArgs>
            result: $Utils.Optional<SectionGroupByOutputType>[]
          }
          count: {
            args: Prisma.SectionCountArgs<ExtArgs>
            result: $Utils.Optional<SectionCountAggregateOutputType> | number
          }
        }
      }
      ChordLine: {
        payload: Prisma.$ChordLinePayload<ExtArgs>
        fields: Prisma.ChordLineFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ChordLineFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ChordLinePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ChordLineFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ChordLinePayload>
          }
          findFirst: {
            args: Prisma.ChordLineFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ChordLinePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ChordLineFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ChordLinePayload>
          }
          findMany: {
            args: Prisma.ChordLineFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ChordLinePayload>[]
          }
          create: {
            args: Prisma.ChordLineCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ChordLinePayload>
          }
          createMany: {
            args: Prisma.ChordLineCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ChordLineCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ChordLinePayload>[]
          }
          delete: {
            args: Prisma.ChordLineDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ChordLinePayload>
          }
          update: {
            args: Prisma.ChordLineUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ChordLinePayload>
          }
          deleteMany: {
            args: Prisma.ChordLineDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ChordLineUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ChordLineUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ChordLinePayload>[]
          }
          upsert: {
            args: Prisma.ChordLineUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ChordLinePayload>
          }
          aggregate: {
            args: Prisma.ChordLineAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateChordLine>
          }
          groupBy: {
            args: Prisma.ChordLineGroupByArgs<ExtArgs>
            result: $Utils.Optional<ChordLineGroupByOutputType>[]
          }
          count: {
            args: Prisma.ChordLineCountArgs<ExtArgs>
            result: $Utils.Optional<ChordLineCountAggregateOutputType> | number
          }
        }
      }
      Chord: {
        payload: Prisma.$ChordPayload<ExtArgs>
        fields: Prisma.ChordFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ChordFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ChordPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ChordFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ChordPayload>
          }
          findFirst: {
            args: Prisma.ChordFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ChordPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ChordFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ChordPayload>
          }
          findMany: {
            args: Prisma.ChordFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ChordPayload>[]
          }
          create: {
            args: Prisma.ChordCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ChordPayload>
          }
          createMany: {
            args: Prisma.ChordCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ChordCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ChordPayload>[]
          }
          delete: {
            args: Prisma.ChordDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ChordPayload>
          }
          update: {
            args: Prisma.ChordUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ChordPayload>
          }
          deleteMany: {
            args: Prisma.ChordDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ChordUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ChordUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ChordPayload>[]
          }
          upsert: {
            args: Prisma.ChordUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ChordPayload>
          }
          aggregate: {
            args: Prisma.ChordAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateChord>
          }
          groupBy: {
            args: Prisma.ChordGroupByArgs<ExtArgs>
            result: $Utils.Optional<ChordGroupByOutputType>[]
          }
          count: {
            args: Prisma.ChordCountArgs<ExtArgs>
            result: $Utils.Optional<ChordCountAggregateOutputType> | number
          }
        }
      }
      Setlist: {
        payload: Prisma.$SetlistPayload<ExtArgs>
        fields: Prisma.SetlistFieldRefs
        operations: {
          findUnique: {
            args: Prisma.SetlistFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SetlistPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.SetlistFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SetlistPayload>
          }
          findFirst: {
            args: Prisma.SetlistFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SetlistPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.SetlistFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SetlistPayload>
          }
          findMany: {
            args: Prisma.SetlistFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SetlistPayload>[]
          }
          create: {
            args: Prisma.SetlistCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SetlistPayload>
          }
          createMany: {
            args: Prisma.SetlistCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.SetlistCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SetlistPayload>[]
          }
          delete: {
            args: Prisma.SetlistDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SetlistPayload>
          }
          update: {
            args: Prisma.SetlistUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SetlistPayload>
          }
          deleteMany: {
            args: Prisma.SetlistDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.SetlistUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.SetlistUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SetlistPayload>[]
          }
          upsert: {
            args: Prisma.SetlistUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SetlistPayload>
          }
          aggregate: {
            args: Prisma.SetlistAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateSetlist>
          }
          groupBy: {
            args: Prisma.SetlistGroupByArgs<ExtArgs>
            result: $Utils.Optional<SetlistGroupByOutputType>[]
          }
          count: {
            args: Prisma.SetlistCountArgs<ExtArgs>
            result: $Utils.Optional<SetlistCountAggregateOutputType> | number
          }
        }
      }
      SetlistSong: {
        payload: Prisma.$SetlistSongPayload<ExtArgs>
        fields: Prisma.SetlistSongFieldRefs
        operations: {
          findUnique: {
            args: Prisma.SetlistSongFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SetlistSongPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.SetlistSongFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SetlistSongPayload>
          }
          findFirst: {
            args: Prisma.SetlistSongFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SetlistSongPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.SetlistSongFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SetlistSongPayload>
          }
          findMany: {
            args: Prisma.SetlistSongFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SetlistSongPayload>[]
          }
          create: {
            args: Prisma.SetlistSongCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SetlistSongPayload>
          }
          createMany: {
            args: Prisma.SetlistSongCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.SetlistSongCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SetlistSongPayload>[]
          }
          delete: {
            args: Prisma.SetlistSongDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SetlistSongPayload>
          }
          update: {
            args: Prisma.SetlistSongUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SetlistSongPayload>
          }
          deleteMany: {
            args: Prisma.SetlistSongDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.SetlistSongUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.SetlistSongUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SetlistSongPayload>[]
          }
          upsert: {
            args: Prisma.SetlistSongUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SetlistSongPayload>
          }
          aggregate: {
            args: Prisma.SetlistSongAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateSetlistSong>
          }
          groupBy: {
            args: Prisma.SetlistSongGroupByArgs<ExtArgs>
            result: $Utils.Optional<SetlistSongGroupByOutputType>[]
          }
          count: {
            args: Prisma.SetlistSongCountArgs<ExtArgs>
            result: $Utils.Optional<SetlistSongCountAggregateOutputType> | number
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
    song?: SongOmit
    section?: SectionOmit
    chordLine?: ChordLineOmit
    chord?: ChordOmit
    setlist?: SetlistOmit
    setlistSong?: SetlistSongOmit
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
   * Count Type SongCountOutputType
   */

  export type SongCountOutputType = {
    sections: number
    setlists: number
  }

  export type SongCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    sections?: boolean | SongCountOutputTypeCountSectionsArgs
    setlists?: boolean | SongCountOutputTypeCountSetlistsArgs
  }

  // Custom InputTypes
  /**
   * SongCountOutputType without action
   */
  export type SongCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SongCountOutputType
     */
    select?: SongCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * SongCountOutputType without action
   */
  export type SongCountOutputTypeCountSectionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SectionWhereInput
  }

  /**
   * SongCountOutputType without action
   */
  export type SongCountOutputTypeCountSetlistsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SetlistSongWhereInput
  }


  /**
   * Count Type SectionCountOutputType
   */

  export type SectionCountOutputType = {
    lines: number
  }

  export type SectionCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    lines?: boolean | SectionCountOutputTypeCountLinesArgs
  }

  // Custom InputTypes
  /**
   * SectionCountOutputType without action
   */
  export type SectionCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SectionCountOutputType
     */
    select?: SectionCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * SectionCountOutputType without action
   */
  export type SectionCountOutputTypeCountLinesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ChordLineWhereInput
  }


  /**
   * Count Type ChordLineCountOutputType
   */

  export type ChordLineCountOutputType = {
    chords: number
  }

  export type ChordLineCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    chords?: boolean | ChordLineCountOutputTypeCountChordsArgs
  }

  // Custom InputTypes
  /**
   * ChordLineCountOutputType without action
   */
  export type ChordLineCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ChordLineCountOutputType
     */
    select?: ChordLineCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * ChordLineCountOutputType without action
   */
  export type ChordLineCountOutputTypeCountChordsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ChordWhereInput
  }


  /**
   * Count Type SetlistCountOutputType
   */

  export type SetlistCountOutputType = {
    songs: number
  }

  export type SetlistCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    songs?: boolean | SetlistCountOutputTypeCountSongsArgs
  }

  // Custom InputTypes
  /**
   * SetlistCountOutputType without action
   */
  export type SetlistCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SetlistCountOutputType
     */
    select?: SetlistCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * SetlistCountOutputType without action
   */
  export type SetlistCountOutputTypeCountSongsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SetlistSongWhereInput
  }


  /**
   * Models
   */

  /**
   * Model Song
   */

  export type AggregateSong = {
    _count: SongCountAggregateOutputType | null
    _min: SongMinAggregateOutputType | null
    _max: SongMaxAggregateOutputType | null
  }

  export type SongMinAggregateOutputType = {
    id: string | null
    title: string | null
    artist: string | null
    originalKey: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type SongMaxAggregateOutputType = {
    id: string | null
    title: string | null
    artist: string | null
    originalKey: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type SongCountAggregateOutputType = {
    id: number
    title: number
    artist: number
    originalKey: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type SongMinAggregateInputType = {
    id?: true
    title?: true
    artist?: true
    originalKey?: true
    createdAt?: true
    updatedAt?: true
  }

  export type SongMaxAggregateInputType = {
    id?: true
    title?: true
    artist?: true
    originalKey?: true
    createdAt?: true
    updatedAt?: true
  }

  export type SongCountAggregateInputType = {
    id?: true
    title?: true
    artist?: true
    originalKey?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type SongAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Song to aggregate.
     */
    where?: SongWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Songs to fetch.
     */
    orderBy?: SongOrderByWithRelationInput | SongOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: SongWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Songs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Songs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Songs
    **/
    _count?: true | SongCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: SongMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: SongMaxAggregateInputType
  }

  export type GetSongAggregateType<T extends SongAggregateArgs> = {
        [P in keyof T & keyof AggregateSong]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateSong[P]>
      : GetScalarType<T[P], AggregateSong[P]>
  }




  export type SongGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SongWhereInput
    orderBy?: SongOrderByWithAggregationInput | SongOrderByWithAggregationInput[]
    by: SongScalarFieldEnum[] | SongScalarFieldEnum
    having?: SongScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: SongCountAggregateInputType | true
    _min?: SongMinAggregateInputType
    _max?: SongMaxAggregateInputType
  }

  export type SongGroupByOutputType = {
    id: string
    title: string
    artist: string
    originalKey: string
    createdAt: Date
    updatedAt: Date
    _count: SongCountAggregateOutputType | null
    _min: SongMinAggregateOutputType | null
    _max: SongMaxAggregateOutputType | null
  }

  type GetSongGroupByPayload<T extends SongGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<SongGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof SongGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], SongGroupByOutputType[P]>
            : GetScalarType<T[P], SongGroupByOutputType[P]>
        }
      >
    >


  export type SongSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    title?: boolean
    artist?: boolean
    originalKey?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    sections?: boolean | Song$sectionsArgs<ExtArgs>
    setlists?: boolean | Song$setlistsArgs<ExtArgs>
    _count?: boolean | SongCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["song"]>

  export type SongSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    title?: boolean
    artist?: boolean
    originalKey?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["song"]>

  export type SongSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    title?: boolean
    artist?: boolean
    originalKey?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["song"]>

  export type SongSelectScalar = {
    id?: boolean
    title?: boolean
    artist?: boolean
    originalKey?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type SongOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "title" | "artist" | "originalKey" | "createdAt" | "updatedAt", ExtArgs["result"]["song"]>
  export type SongInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    sections?: boolean | Song$sectionsArgs<ExtArgs>
    setlists?: boolean | Song$setlistsArgs<ExtArgs>
    _count?: boolean | SongCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type SongIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type SongIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $SongPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Song"
    objects: {
      sections: Prisma.$SectionPayload<ExtArgs>[]
      setlists: Prisma.$SetlistSongPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      title: string
      artist: string
      originalKey: string
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["song"]>
    composites: {}
  }

  type SongGetPayload<S extends boolean | null | undefined | SongDefaultArgs> = $Result.GetResult<Prisma.$SongPayload, S>

  type SongCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<SongFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: SongCountAggregateInputType | true
    }

  export interface SongDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Song'], meta: { name: 'Song' } }
    /**
     * Find zero or one Song that matches the filter.
     * @param {SongFindUniqueArgs} args - Arguments to find a Song
     * @example
     * // Get one Song
     * const song = await prisma.song.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends SongFindUniqueArgs>(args: SelectSubset<T, SongFindUniqueArgs<ExtArgs>>): Prisma__SongClient<$Result.GetResult<Prisma.$SongPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Song that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {SongFindUniqueOrThrowArgs} args - Arguments to find a Song
     * @example
     * // Get one Song
     * const song = await prisma.song.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends SongFindUniqueOrThrowArgs>(args: SelectSubset<T, SongFindUniqueOrThrowArgs<ExtArgs>>): Prisma__SongClient<$Result.GetResult<Prisma.$SongPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Song that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SongFindFirstArgs} args - Arguments to find a Song
     * @example
     * // Get one Song
     * const song = await prisma.song.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends SongFindFirstArgs>(args?: SelectSubset<T, SongFindFirstArgs<ExtArgs>>): Prisma__SongClient<$Result.GetResult<Prisma.$SongPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Song that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SongFindFirstOrThrowArgs} args - Arguments to find a Song
     * @example
     * // Get one Song
     * const song = await prisma.song.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends SongFindFirstOrThrowArgs>(args?: SelectSubset<T, SongFindFirstOrThrowArgs<ExtArgs>>): Prisma__SongClient<$Result.GetResult<Prisma.$SongPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Songs that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SongFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Songs
     * const songs = await prisma.song.findMany()
     * 
     * // Get first 10 Songs
     * const songs = await prisma.song.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const songWithIdOnly = await prisma.song.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends SongFindManyArgs>(args?: SelectSubset<T, SongFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SongPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Song.
     * @param {SongCreateArgs} args - Arguments to create a Song.
     * @example
     * // Create one Song
     * const Song = await prisma.song.create({
     *   data: {
     *     // ... data to create a Song
     *   }
     * })
     * 
     */
    create<T extends SongCreateArgs>(args: SelectSubset<T, SongCreateArgs<ExtArgs>>): Prisma__SongClient<$Result.GetResult<Prisma.$SongPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Songs.
     * @param {SongCreateManyArgs} args - Arguments to create many Songs.
     * @example
     * // Create many Songs
     * const song = await prisma.song.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends SongCreateManyArgs>(args?: SelectSubset<T, SongCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Songs and returns the data saved in the database.
     * @param {SongCreateManyAndReturnArgs} args - Arguments to create many Songs.
     * @example
     * // Create many Songs
     * const song = await prisma.song.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Songs and only return the `id`
     * const songWithIdOnly = await prisma.song.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends SongCreateManyAndReturnArgs>(args?: SelectSubset<T, SongCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SongPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Song.
     * @param {SongDeleteArgs} args - Arguments to delete one Song.
     * @example
     * // Delete one Song
     * const Song = await prisma.song.delete({
     *   where: {
     *     // ... filter to delete one Song
     *   }
     * })
     * 
     */
    delete<T extends SongDeleteArgs>(args: SelectSubset<T, SongDeleteArgs<ExtArgs>>): Prisma__SongClient<$Result.GetResult<Prisma.$SongPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Song.
     * @param {SongUpdateArgs} args - Arguments to update one Song.
     * @example
     * // Update one Song
     * const song = await prisma.song.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends SongUpdateArgs>(args: SelectSubset<T, SongUpdateArgs<ExtArgs>>): Prisma__SongClient<$Result.GetResult<Prisma.$SongPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Songs.
     * @param {SongDeleteManyArgs} args - Arguments to filter Songs to delete.
     * @example
     * // Delete a few Songs
     * const { count } = await prisma.song.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends SongDeleteManyArgs>(args?: SelectSubset<T, SongDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Songs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SongUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Songs
     * const song = await prisma.song.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends SongUpdateManyArgs>(args: SelectSubset<T, SongUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Songs and returns the data updated in the database.
     * @param {SongUpdateManyAndReturnArgs} args - Arguments to update many Songs.
     * @example
     * // Update many Songs
     * const song = await prisma.song.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Songs and only return the `id`
     * const songWithIdOnly = await prisma.song.updateManyAndReturn({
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
    updateManyAndReturn<T extends SongUpdateManyAndReturnArgs>(args: SelectSubset<T, SongUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SongPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Song.
     * @param {SongUpsertArgs} args - Arguments to update or create a Song.
     * @example
     * // Update or create a Song
     * const song = await prisma.song.upsert({
     *   create: {
     *     // ... data to create a Song
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Song we want to update
     *   }
     * })
     */
    upsert<T extends SongUpsertArgs>(args: SelectSubset<T, SongUpsertArgs<ExtArgs>>): Prisma__SongClient<$Result.GetResult<Prisma.$SongPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Songs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SongCountArgs} args - Arguments to filter Songs to count.
     * @example
     * // Count the number of Songs
     * const count = await prisma.song.count({
     *   where: {
     *     // ... the filter for the Songs we want to count
     *   }
     * })
    **/
    count<T extends SongCountArgs>(
      args?: Subset<T, SongCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], SongCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Song.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SongAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends SongAggregateArgs>(args: Subset<T, SongAggregateArgs>): Prisma.PrismaPromise<GetSongAggregateType<T>>

    /**
     * Group by Song.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SongGroupByArgs} args - Group by arguments.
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
      T extends SongGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: SongGroupByArgs['orderBy'] }
        : { orderBy?: SongGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, SongGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSongGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Song model
   */
  readonly fields: SongFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Song.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__SongClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    sections<T extends Song$sectionsArgs<ExtArgs> = {}>(args?: Subset<T, Song$sectionsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SectionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    setlists<T extends Song$setlistsArgs<ExtArgs> = {}>(args?: Subset<T, Song$setlistsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SetlistSongPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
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
   * Fields of the Song model
   */
  interface SongFieldRefs {
    readonly id: FieldRef<"Song", 'String'>
    readonly title: FieldRef<"Song", 'String'>
    readonly artist: FieldRef<"Song", 'String'>
    readonly originalKey: FieldRef<"Song", 'String'>
    readonly createdAt: FieldRef<"Song", 'DateTime'>
    readonly updatedAt: FieldRef<"Song", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Song findUnique
   */
  export type SongFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Song
     */
    select?: SongSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Song
     */
    omit?: SongOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SongInclude<ExtArgs> | null
    /**
     * Filter, which Song to fetch.
     */
    where: SongWhereUniqueInput
  }

  /**
   * Song findUniqueOrThrow
   */
  export type SongFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Song
     */
    select?: SongSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Song
     */
    omit?: SongOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SongInclude<ExtArgs> | null
    /**
     * Filter, which Song to fetch.
     */
    where: SongWhereUniqueInput
  }

  /**
   * Song findFirst
   */
  export type SongFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Song
     */
    select?: SongSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Song
     */
    omit?: SongOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SongInclude<ExtArgs> | null
    /**
     * Filter, which Song to fetch.
     */
    where?: SongWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Songs to fetch.
     */
    orderBy?: SongOrderByWithRelationInput | SongOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Songs.
     */
    cursor?: SongWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Songs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Songs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Songs.
     */
    distinct?: SongScalarFieldEnum | SongScalarFieldEnum[]
  }

  /**
   * Song findFirstOrThrow
   */
  export type SongFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Song
     */
    select?: SongSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Song
     */
    omit?: SongOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SongInclude<ExtArgs> | null
    /**
     * Filter, which Song to fetch.
     */
    where?: SongWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Songs to fetch.
     */
    orderBy?: SongOrderByWithRelationInput | SongOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Songs.
     */
    cursor?: SongWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Songs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Songs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Songs.
     */
    distinct?: SongScalarFieldEnum | SongScalarFieldEnum[]
  }

  /**
   * Song findMany
   */
  export type SongFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Song
     */
    select?: SongSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Song
     */
    omit?: SongOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SongInclude<ExtArgs> | null
    /**
     * Filter, which Songs to fetch.
     */
    where?: SongWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Songs to fetch.
     */
    orderBy?: SongOrderByWithRelationInput | SongOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Songs.
     */
    cursor?: SongWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Songs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Songs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Songs.
     */
    distinct?: SongScalarFieldEnum | SongScalarFieldEnum[]
  }

  /**
   * Song create
   */
  export type SongCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Song
     */
    select?: SongSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Song
     */
    omit?: SongOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SongInclude<ExtArgs> | null
    /**
     * The data needed to create a Song.
     */
    data: XOR<SongCreateInput, SongUncheckedCreateInput>
  }

  /**
   * Song createMany
   */
  export type SongCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Songs.
     */
    data: SongCreateManyInput | SongCreateManyInput[]
  }

  /**
   * Song createManyAndReturn
   */
  export type SongCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Song
     */
    select?: SongSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Song
     */
    omit?: SongOmit<ExtArgs> | null
    /**
     * The data used to create many Songs.
     */
    data: SongCreateManyInput | SongCreateManyInput[]
  }

  /**
   * Song update
   */
  export type SongUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Song
     */
    select?: SongSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Song
     */
    omit?: SongOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SongInclude<ExtArgs> | null
    /**
     * The data needed to update a Song.
     */
    data: XOR<SongUpdateInput, SongUncheckedUpdateInput>
    /**
     * Choose, which Song to update.
     */
    where: SongWhereUniqueInput
  }

  /**
   * Song updateMany
   */
  export type SongUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Songs.
     */
    data: XOR<SongUpdateManyMutationInput, SongUncheckedUpdateManyInput>
    /**
     * Filter which Songs to update
     */
    where?: SongWhereInput
    /**
     * Limit how many Songs to update.
     */
    limit?: number
  }

  /**
   * Song updateManyAndReturn
   */
  export type SongUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Song
     */
    select?: SongSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Song
     */
    omit?: SongOmit<ExtArgs> | null
    /**
     * The data used to update Songs.
     */
    data: XOR<SongUpdateManyMutationInput, SongUncheckedUpdateManyInput>
    /**
     * Filter which Songs to update
     */
    where?: SongWhereInput
    /**
     * Limit how many Songs to update.
     */
    limit?: number
  }

  /**
   * Song upsert
   */
  export type SongUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Song
     */
    select?: SongSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Song
     */
    omit?: SongOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SongInclude<ExtArgs> | null
    /**
     * The filter to search for the Song to update in case it exists.
     */
    where: SongWhereUniqueInput
    /**
     * In case the Song found by the `where` argument doesn't exist, create a new Song with this data.
     */
    create: XOR<SongCreateInput, SongUncheckedCreateInput>
    /**
     * In case the Song was found with the provided `where` argument, update it with this data.
     */
    update: XOR<SongUpdateInput, SongUncheckedUpdateInput>
  }

  /**
   * Song delete
   */
  export type SongDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Song
     */
    select?: SongSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Song
     */
    omit?: SongOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SongInclude<ExtArgs> | null
    /**
     * Filter which Song to delete.
     */
    where: SongWhereUniqueInput
  }

  /**
   * Song deleteMany
   */
  export type SongDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Songs to delete
     */
    where?: SongWhereInput
    /**
     * Limit how many Songs to delete.
     */
    limit?: number
  }

  /**
   * Song.sections
   */
  export type Song$sectionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Section
     */
    select?: SectionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Section
     */
    omit?: SectionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SectionInclude<ExtArgs> | null
    where?: SectionWhereInput
    orderBy?: SectionOrderByWithRelationInput | SectionOrderByWithRelationInput[]
    cursor?: SectionWhereUniqueInput
    take?: number
    skip?: number
    distinct?: SectionScalarFieldEnum | SectionScalarFieldEnum[]
  }

  /**
   * Song.setlists
   */
  export type Song$setlistsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SetlistSong
     */
    select?: SetlistSongSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SetlistSong
     */
    omit?: SetlistSongOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SetlistSongInclude<ExtArgs> | null
    where?: SetlistSongWhereInput
    orderBy?: SetlistSongOrderByWithRelationInput | SetlistSongOrderByWithRelationInput[]
    cursor?: SetlistSongWhereUniqueInput
    take?: number
    skip?: number
    distinct?: SetlistSongScalarFieldEnum | SetlistSongScalarFieldEnum[]
  }

  /**
   * Song without action
   */
  export type SongDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Song
     */
    select?: SongSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Song
     */
    omit?: SongOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SongInclude<ExtArgs> | null
  }


  /**
   * Model Section
   */

  export type AggregateSection = {
    _count: SectionCountAggregateOutputType | null
    _avg: SectionAvgAggregateOutputType | null
    _sum: SectionSumAggregateOutputType | null
    _min: SectionMinAggregateOutputType | null
    _max: SectionMaxAggregateOutputType | null
  }

  export type SectionAvgAggregateOutputType = {
    orderIndex: number | null
  }

  export type SectionSumAggregateOutputType = {
    orderIndex: number | null
  }

  export type SectionMinAggregateOutputType = {
    id: string | null
    songId: string | null
    type: string | null
    label: string | null
    orderIndex: number | null
  }

  export type SectionMaxAggregateOutputType = {
    id: string | null
    songId: string | null
    type: string | null
    label: string | null
    orderIndex: number | null
  }

  export type SectionCountAggregateOutputType = {
    id: number
    songId: number
    type: number
    label: number
    orderIndex: number
    _all: number
  }


  export type SectionAvgAggregateInputType = {
    orderIndex?: true
  }

  export type SectionSumAggregateInputType = {
    orderIndex?: true
  }

  export type SectionMinAggregateInputType = {
    id?: true
    songId?: true
    type?: true
    label?: true
    orderIndex?: true
  }

  export type SectionMaxAggregateInputType = {
    id?: true
    songId?: true
    type?: true
    label?: true
    orderIndex?: true
  }

  export type SectionCountAggregateInputType = {
    id?: true
    songId?: true
    type?: true
    label?: true
    orderIndex?: true
    _all?: true
  }

  export type SectionAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Section to aggregate.
     */
    where?: SectionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Sections to fetch.
     */
    orderBy?: SectionOrderByWithRelationInput | SectionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: SectionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Sections from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Sections.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Sections
    **/
    _count?: true | SectionCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: SectionAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: SectionSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: SectionMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: SectionMaxAggregateInputType
  }

  export type GetSectionAggregateType<T extends SectionAggregateArgs> = {
        [P in keyof T & keyof AggregateSection]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateSection[P]>
      : GetScalarType<T[P], AggregateSection[P]>
  }




  export type SectionGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SectionWhereInput
    orderBy?: SectionOrderByWithAggregationInput | SectionOrderByWithAggregationInput[]
    by: SectionScalarFieldEnum[] | SectionScalarFieldEnum
    having?: SectionScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: SectionCountAggregateInputType | true
    _avg?: SectionAvgAggregateInputType
    _sum?: SectionSumAggregateInputType
    _min?: SectionMinAggregateInputType
    _max?: SectionMaxAggregateInputType
  }

  export type SectionGroupByOutputType = {
    id: string
    songId: string
    type: string
    label: string
    orderIndex: number
    _count: SectionCountAggregateOutputType | null
    _avg: SectionAvgAggregateOutputType | null
    _sum: SectionSumAggregateOutputType | null
    _min: SectionMinAggregateOutputType | null
    _max: SectionMaxAggregateOutputType | null
  }

  type GetSectionGroupByPayload<T extends SectionGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<SectionGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof SectionGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], SectionGroupByOutputType[P]>
            : GetScalarType<T[P], SectionGroupByOutputType[P]>
        }
      >
    >


  export type SectionSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    songId?: boolean
    type?: boolean
    label?: boolean
    orderIndex?: boolean
    song?: boolean | SongDefaultArgs<ExtArgs>
    lines?: boolean | Section$linesArgs<ExtArgs>
    _count?: boolean | SectionCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["section"]>

  export type SectionSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    songId?: boolean
    type?: boolean
    label?: boolean
    orderIndex?: boolean
    song?: boolean | SongDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["section"]>

  export type SectionSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    songId?: boolean
    type?: boolean
    label?: boolean
    orderIndex?: boolean
    song?: boolean | SongDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["section"]>

  export type SectionSelectScalar = {
    id?: boolean
    songId?: boolean
    type?: boolean
    label?: boolean
    orderIndex?: boolean
  }

  export type SectionOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "songId" | "type" | "label" | "orderIndex", ExtArgs["result"]["section"]>
  export type SectionInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    song?: boolean | SongDefaultArgs<ExtArgs>
    lines?: boolean | Section$linesArgs<ExtArgs>
    _count?: boolean | SectionCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type SectionIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    song?: boolean | SongDefaultArgs<ExtArgs>
  }
  export type SectionIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    song?: boolean | SongDefaultArgs<ExtArgs>
  }

  export type $SectionPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Section"
    objects: {
      song: Prisma.$SongPayload<ExtArgs>
      lines: Prisma.$ChordLinePayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      songId: string
      type: string
      label: string
      orderIndex: number
    }, ExtArgs["result"]["section"]>
    composites: {}
  }

  type SectionGetPayload<S extends boolean | null | undefined | SectionDefaultArgs> = $Result.GetResult<Prisma.$SectionPayload, S>

  type SectionCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<SectionFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: SectionCountAggregateInputType | true
    }

  export interface SectionDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Section'], meta: { name: 'Section' } }
    /**
     * Find zero or one Section that matches the filter.
     * @param {SectionFindUniqueArgs} args - Arguments to find a Section
     * @example
     * // Get one Section
     * const section = await prisma.section.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends SectionFindUniqueArgs>(args: SelectSubset<T, SectionFindUniqueArgs<ExtArgs>>): Prisma__SectionClient<$Result.GetResult<Prisma.$SectionPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Section that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {SectionFindUniqueOrThrowArgs} args - Arguments to find a Section
     * @example
     * // Get one Section
     * const section = await prisma.section.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends SectionFindUniqueOrThrowArgs>(args: SelectSubset<T, SectionFindUniqueOrThrowArgs<ExtArgs>>): Prisma__SectionClient<$Result.GetResult<Prisma.$SectionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Section that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SectionFindFirstArgs} args - Arguments to find a Section
     * @example
     * // Get one Section
     * const section = await prisma.section.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends SectionFindFirstArgs>(args?: SelectSubset<T, SectionFindFirstArgs<ExtArgs>>): Prisma__SectionClient<$Result.GetResult<Prisma.$SectionPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Section that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SectionFindFirstOrThrowArgs} args - Arguments to find a Section
     * @example
     * // Get one Section
     * const section = await prisma.section.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends SectionFindFirstOrThrowArgs>(args?: SelectSubset<T, SectionFindFirstOrThrowArgs<ExtArgs>>): Prisma__SectionClient<$Result.GetResult<Prisma.$SectionPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Sections that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SectionFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Sections
     * const sections = await prisma.section.findMany()
     * 
     * // Get first 10 Sections
     * const sections = await prisma.section.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const sectionWithIdOnly = await prisma.section.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends SectionFindManyArgs>(args?: SelectSubset<T, SectionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SectionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Section.
     * @param {SectionCreateArgs} args - Arguments to create a Section.
     * @example
     * // Create one Section
     * const Section = await prisma.section.create({
     *   data: {
     *     // ... data to create a Section
     *   }
     * })
     * 
     */
    create<T extends SectionCreateArgs>(args: SelectSubset<T, SectionCreateArgs<ExtArgs>>): Prisma__SectionClient<$Result.GetResult<Prisma.$SectionPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Sections.
     * @param {SectionCreateManyArgs} args - Arguments to create many Sections.
     * @example
     * // Create many Sections
     * const section = await prisma.section.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends SectionCreateManyArgs>(args?: SelectSubset<T, SectionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Sections and returns the data saved in the database.
     * @param {SectionCreateManyAndReturnArgs} args - Arguments to create many Sections.
     * @example
     * // Create many Sections
     * const section = await prisma.section.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Sections and only return the `id`
     * const sectionWithIdOnly = await prisma.section.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends SectionCreateManyAndReturnArgs>(args?: SelectSubset<T, SectionCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SectionPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Section.
     * @param {SectionDeleteArgs} args - Arguments to delete one Section.
     * @example
     * // Delete one Section
     * const Section = await prisma.section.delete({
     *   where: {
     *     // ... filter to delete one Section
     *   }
     * })
     * 
     */
    delete<T extends SectionDeleteArgs>(args: SelectSubset<T, SectionDeleteArgs<ExtArgs>>): Prisma__SectionClient<$Result.GetResult<Prisma.$SectionPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Section.
     * @param {SectionUpdateArgs} args - Arguments to update one Section.
     * @example
     * // Update one Section
     * const section = await prisma.section.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends SectionUpdateArgs>(args: SelectSubset<T, SectionUpdateArgs<ExtArgs>>): Prisma__SectionClient<$Result.GetResult<Prisma.$SectionPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Sections.
     * @param {SectionDeleteManyArgs} args - Arguments to filter Sections to delete.
     * @example
     * // Delete a few Sections
     * const { count } = await prisma.section.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends SectionDeleteManyArgs>(args?: SelectSubset<T, SectionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Sections.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SectionUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Sections
     * const section = await prisma.section.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends SectionUpdateManyArgs>(args: SelectSubset<T, SectionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Sections and returns the data updated in the database.
     * @param {SectionUpdateManyAndReturnArgs} args - Arguments to update many Sections.
     * @example
     * // Update many Sections
     * const section = await prisma.section.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Sections and only return the `id`
     * const sectionWithIdOnly = await prisma.section.updateManyAndReturn({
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
    updateManyAndReturn<T extends SectionUpdateManyAndReturnArgs>(args: SelectSubset<T, SectionUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SectionPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Section.
     * @param {SectionUpsertArgs} args - Arguments to update or create a Section.
     * @example
     * // Update or create a Section
     * const section = await prisma.section.upsert({
     *   create: {
     *     // ... data to create a Section
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Section we want to update
     *   }
     * })
     */
    upsert<T extends SectionUpsertArgs>(args: SelectSubset<T, SectionUpsertArgs<ExtArgs>>): Prisma__SectionClient<$Result.GetResult<Prisma.$SectionPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Sections.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SectionCountArgs} args - Arguments to filter Sections to count.
     * @example
     * // Count the number of Sections
     * const count = await prisma.section.count({
     *   where: {
     *     // ... the filter for the Sections we want to count
     *   }
     * })
    **/
    count<T extends SectionCountArgs>(
      args?: Subset<T, SectionCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], SectionCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Section.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SectionAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends SectionAggregateArgs>(args: Subset<T, SectionAggregateArgs>): Prisma.PrismaPromise<GetSectionAggregateType<T>>

    /**
     * Group by Section.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SectionGroupByArgs} args - Group by arguments.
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
      T extends SectionGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: SectionGroupByArgs['orderBy'] }
        : { orderBy?: SectionGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, SectionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSectionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Section model
   */
  readonly fields: SectionFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Section.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__SectionClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    song<T extends SongDefaultArgs<ExtArgs> = {}>(args?: Subset<T, SongDefaultArgs<ExtArgs>>): Prisma__SongClient<$Result.GetResult<Prisma.$SongPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    lines<T extends Section$linesArgs<ExtArgs> = {}>(args?: Subset<T, Section$linesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ChordLinePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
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
   * Fields of the Section model
   */
  interface SectionFieldRefs {
    readonly id: FieldRef<"Section", 'String'>
    readonly songId: FieldRef<"Section", 'String'>
    readonly type: FieldRef<"Section", 'String'>
    readonly label: FieldRef<"Section", 'String'>
    readonly orderIndex: FieldRef<"Section", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * Section findUnique
   */
  export type SectionFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Section
     */
    select?: SectionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Section
     */
    omit?: SectionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SectionInclude<ExtArgs> | null
    /**
     * Filter, which Section to fetch.
     */
    where: SectionWhereUniqueInput
  }

  /**
   * Section findUniqueOrThrow
   */
  export type SectionFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Section
     */
    select?: SectionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Section
     */
    omit?: SectionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SectionInclude<ExtArgs> | null
    /**
     * Filter, which Section to fetch.
     */
    where: SectionWhereUniqueInput
  }

  /**
   * Section findFirst
   */
  export type SectionFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Section
     */
    select?: SectionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Section
     */
    omit?: SectionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SectionInclude<ExtArgs> | null
    /**
     * Filter, which Section to fetch.
     */
    where?: SectionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Sections to fetch.
     */
    orderBy?: SectionOrderByWithRelationInput | SectionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Sections.
     */
    cursor?: SectionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Sections from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Sections.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Sections.
     */
    distinct?: SectionScalarFieldEnum | SectionScalarFieldEnum[]
  }

  /**
   * Section findFirstOrThrow
   */
  export type SectionFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Section
     */
    select?: SectionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Section
     */
    omit?: SectionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SectionInclude<ExtArgs> | null
    /**
     * Filter, which Section to fetch.
     */
    where?: SectionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Sections to fetch.
     */
    orderBy?: SectionOrderByWithRelationInput | SectionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Sections.
     */
    cursor?: SectionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Sections from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Sections.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Sections.
     */
    distinct?: SectionScalarFieldEnum | SectionScalarFieldEnum[]
  }

  /**
   * Section findMany
   */
  export type SectionFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Section
     */
    select?: SectionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Section
     */
    omit?: SectionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SectionInclude<ExtArgs> | null
    /**
     * Filter, which Sections to fetch.
     */
    where?: SectionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Sections to fetch.
     */
    orderBy?: SectionOrderByWithRelationInput | SectionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Sections.
     */
    cursor?: SectionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Sections from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Sections.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Sections.
     */
    distinct?: SectionScalarFieldEnum | SectionScalarFieldEnum[]
  }

  /**
   * Section create
   */
  export type SectionCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Section
     */
    select?: SectionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Section
     */
    omit?: SectionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SectionInclude<ExtArgs> | null
    /**
     * The data needed to create a Section.
     */
    data: XOR<SectionCreateInput, SectionUncheckedCreateInput>
  }

  /**
   * Section createMany
   */
  export type SectionCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Sections.
     */
    data: SectionCreateManyInput | SectionCreateManyInput[]
  }

  /**
   * Section createManyAndReturn
   */
  export type SectionCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Section
     */
    select?: SectionSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Section
     */
    omit?: SectionOmit<ExtArgs> | null
    /**
     * The data used to create many Sections.
     */
    data: SectionCreateManyInput | SectionCreateManyInput[]
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SectionIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Section update
   */
  export type SectionUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Section
     */
    select?: SectionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Section
     */
    omit?: SectionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SectionInclude<ExtArgs> | null
    /**
     * The data needed to update a Section.
     */
    data: XOR<SectionUpdateInput, SectionUncheckedUpdateInput>
    /**
     * Choose, which Section to update.
     */
    where: SectionWhereUniqueInput
  }

  /**
   * Section updateMany
   */
  export type SectionUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Sections.
     */
    data: XOR<SectionUpdateManyMutationInput, SectionUncheckedUpdateManyInput>
    /**
     * Filter which Sections to update
     */
    where?: SectionWhereInput
    /**
     * Limit how many Sections to update.
     */
    limit?: number
  }

  /**
   * Section updateManyAndReturn
   */
  export type SectionUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Section
     */
    select?: SectionSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Section
     */
    omit?: SectionOmit<ExtArgs> | null
    /**
     * The data used to update Sections.
     */
    data: XOR<SectionUpdateManyMutationInput, SectionUncheckedUpdateManyInput>
    /**
     * Filter which Sections to update
     */
    where?: SectionWhereInput
    /**
     * Limit how many Sections to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SectionIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Section upsert
   */
  export type SectionUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Section
     */
    select?: SectionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Section
     */
    omit?: SectionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SectionInclude<ExtArgs> | null
    /**
     * The filter to search for the Section to update in case it exists.
     */
    where: SectionWhereUniqueInput
    /**
     * In case the Section found by the `where` argument doesn't exist, create a new Section with this data.
     */
    create: XOR<SectionCreateInput, SectionUncheckedCreateInput>
    /**
     * In case the Section was found with the provided `where` argument, update it with this data.
     */
    update: XOR<SectionUpdateInput, SectionUncheckedUpdateInput>
  }

  /**
   * Section delete
   */
  export type SectionDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Section
     */
    select?: SectionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Section
     */
    omit?: SectionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SectionInclude<ExtArgs> | null
    /**
     * Filter which Section to delete.
     */
    where: SectionWhereUniqueInput
  }

  /**
   * Section deleteMany
   */
  export type SectionDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Sections to delete
     */
    where?: SectionWhereInput
    /**
     * Limit how many Sections to delete.
     */
    limit?: number
  }

  /**
   * Section.lines
   */
  export type Section$linesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ChordLine
     */
    select?: ChordLineSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ChordLine
     */
    omit?: ChordLineOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ChordLineInclude<ExtArgs> | null
    where?: ChordLineWhereInput
    orderBy?: ChordLineOrderByWithRelationInput | ChordLineOrderByWithRelationInput[]
    cursor?: ChordLineWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ChordLineScalarFieldEnum | ChordLineScalarFieldEnum[]
  }

  /**
   * Section without action
   */
  export type SectionDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Section
     */
    select?: SectionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Section
     */
    omit?: SectionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SectionInclude<ExtArgs> | null
  }


  /**
   * Model ChordLine
   */

  export type AggregateChordLine = {
    _count: ChordLineCountAggregateOutputType | null
    _avg: ChordLineAvgAggregateOutputType | null
    _sum: ChordLineSumAggregateOutputType | null
    _min: ChordLineMinAggregateOutputType | null
    _max: ChordLineMaxAggregateOutputType | null
  }

  export type ChordLineAvgAggregateOutputType = {
    lineIndex: number | null
  }

  export type ChordLineSumAggregateOutputType = {
    lineIndex: number | null
  }

  export type ChordLineMinAggregateOutputType = {
    id: string | null
    sectionId: string | null
    lineIndex: number | null
    text: string | null
  }

  export type ChordLineMaxAggregateOutputType = {
    id: string | null
    sectionId: string | null
    lineIndex: number | null
    text: string | null
  }

  export type ChordLineCountAggregateOutputType = {
    id: number
    sectionId: number
    lineIndex: number
    text: number
    _all: number
  }


  export type ChordLineAvgAggregateInputType = {
    lineIndex?: true
  }

  export type ChordLineSumAggregateInputType = {
    lineIndex?: true
  }

  export type ChordLineMinAggregateInputType = {
    id?: true
    sectionId?: true
    lineIndex?: true
    text?: true
  }

  export type ChordLineMaxAggregateInputType = {
    id?: true
    sectionId?: true
    lineIndex?: true
    text?: true
  }

  export type ChordLineCountAggregateInputType = {
    id?: true
    sectionId?: true
    lineIndex?: true
    text?: true
    _all?: true
  }

  export type ChordLineAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ChordLine to aggregate.
     */
    where?: ChordLineWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ChordLines to fetch.
     */
    orderBy?: ChordLineOrderByWithRelationInput | ChordLineOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ChordLineWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ChordLines from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ChordLines.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned ChordLines
    **/
    _count?: true | ChordLineCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ChordLineAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ChordLineSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ChordLineMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ChordLineMaxAggregateInputType
  }

  export type GetChordLineAggregateType<T extends ChordLineAggregateArgs> = {
        [P in keyof T & keyof AggregateChordLine]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateChordLine[P]>
      : GetScalarType<T[P], AggregateChordLine[P]>
  }




  export type ChordLineGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ChordLineWhereInput
    orderBy?: ChordLineOrderByWithAggregationInput | ChordLineOrderByWithAggregationInput[]
    by: ChordLineScalarFieldEnum[] | ChordLineScalarFieldEnum
    having?: ChordLineScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ChordLineCountAggregateInputType | true
    _avg?: ChordLineAvgAggregateInputType
    _sum?: ChordLineSumAggregateInputType
    _min?: ChordLineMinAggregateInputType
    _max?: ChordLineMaxAggregateInputType
  }

  export type ChordLineGroupByOutputType = {
    id: string
    sectionId: string
    lineIndex: number
    text: string
    _count: ChordLineCountAggregateOutputType | null
    _avg: ChordLineAvgAggregateOutputType | null
    _sum: ChordLineSumAggregateOutputType | null
    _min: ChordLineMinAggregateOutputType | null
    _max: ChordLineMaxAggregateOutputType | null
  }

  type GetChordLineGroupByPayload<T extends ChordLineGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ChordLineGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ChordLineGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ChordLineGroupByOutputType[P]>
            : GetScalarType<T[P], ChordLineGroupByOutputType[P]>
        }
      >
    >


  export type ChordLineSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    sectionId?: boolean
    lineIndex?: boolean
    text?: boolean
    section?: boolean | SectionDefaultArgs<ExtArgs>
    chords?: boolean | ChordLine$chordsArgs<ExtArgs>
    _count?: boolean | ChordLineCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["chordLine"]>

  export type ChordLineSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    sectionId?: boolean
    lineIndex?: boolean
    text?: boolean
    section?: boolean | SectionDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["chordLine"]>

  export type ChordLineSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    sectionId?: boolean
    lineIndex?: boolean
    text?: boolean
    section?: boolean | SectionDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["chordLine"]>

  export type ChordLineSelectScalar = {
    id?: boolean
    sectionId?: boolean
    lineIndex?: boolean
    text?: boolean
  }

  export type ChordLineOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "sectionId" | "lineIndex" | "text", ExtArgs["result"]["chordLine"]>
  export type ChordLineInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    section?: boolean | SectionDefaultArgs<ExtArgs>
    chords?: boolean | ChordLine$chordsArgs<ExtArgs>
    _count?: boolean | ChordLineCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type ChordLineIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    section?: boolean | SectionDefaultArgs<ExtArgs>
  }
  export type ChordLineIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    section?: boolean | SectionDefaultArgs<ExtArgs>
  }

  export type $ChordLinePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ChordLine"
    objects: {
      section: Prisma.$SectionPayload<ExtArgs>
      chords: Prisma.$ChordPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      sectionId: string
      lineIndex: number
      text: string
    }, ExtArgs["result"]["chordLine"]>
    composites: {}
  }

  type ChordLineGetPayload<S extends boolean | null | undefined | ChordLineDefaultArgs> = $Result.GetResult<Prisma.$ChordLinePayload, S>

  type ChordLineCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ChordLineFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ChordLineCountAggregateInputType | true
    }

  export interface ChordLineDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ChordLine'], meta: { name: 'ChordLine' } }
    /**
     * Find zero or one ChordLine that matches the filter.
     * @param {ChordLineFindUniqueArgs} args - Arguments to find a ChordLine
     * @example
     * // Get one ChordLine
     * const chordLine = await prisma.chordLine.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ChordLineFindUniqueArgs>(args: SelectSubset<T, ChordLineFindUniqueArgs<ExtArgs>>): Prisma__ChordLineClient<$Result.GetResult<Prisma.$ChordLinePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one ChordLine that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ChordLineFindUniqueOrThrowArgs} args - Arguments to find a ChordLine
     * @example
     * // Get one ChordLine
     * const chordLine = await prisma.chordLine.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ChordLineFindUniqueOrThrowArgs>(args: SelectSubset<T, ChordLineFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ChordLineClient<$Result.GetResult<Prisma.$ChordLinePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ChordLine that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ChordLineFindFirstArgs} args - Arguments to find a ChordLine
     * @example
     * // Get one ChordLine
     * const chordLine = await prisma.chordLine.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ChordLineFindFirstArgs>(args?: SelectSubset<T, ChordLineFindFirstArgs<ExtArgs>>): Prisma__ChordLineClient<$Result.GetResult<Prisma.$ChordLinePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ChordLine that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ChordLineFindFirstOrThrowArgs} args - Arguments to find a ChordLine
     * @example
     * // Get one ChordLine
     * const chordLine = await prisma.chordLine.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ChordLineFindFirstOrThrowArgs>(args?: SelectSubset<T, ChordLineFindFirstOrThrowArgs<ExtArgs>>): Prisma__ChordLineClient<$Result.GetResult<Prisma.$ChordLinePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more ChordLines that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ChordLineFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ChordLines
     * const chordLines = await prisma.chordLine.findMany()
     * 
     * // Get first 10 ChordLines
     * const chordLines = await prisma.chordLine.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const chordLineWithIdOnly = await prisma.chordLine.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ChordLineFindManyArgs>(args?: SelectSubset<T, ChordLineFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ChordLinePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a ChordLine.
     * @param {ChordLineCreateArgs} args - Arguments to create a ChordLine.
     * @example
     * // Create one ChordLine
     * const ChordLine = await prisma.chordLine.create({
     *   data: {
     *     // ... data to create a ChordLine
     *   }
     * })
     * 
     */
    create<T extends ChordLineCreateArgs>(args: SelectSubset<T, ChordLineCreateArgs<ExtArgs>>): Prisma__ChordLineClient<$Result.GetResult<Prisma.$ChordLinePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many ChordLines.
     * @param {ChordLineCreateManyArgs} args - Arguments to create many ChordLines.
     * @example
     * // Create many ChordLines
     * const chordLine = await prisma.chordLine.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ChordLineCreateManyArgs>(args?: SelectSubset<T, ChordLineCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many ChordLines and returns the data saved in the database.
     * @param {ChordLineCreateManyAndReturnArgs} args - Arguments to create many ChordLines.
     * @example
     * // Create many ChordLines
     * const chordLine = await prisma.chordLine.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many ChordLines and only return the `id`
     * const chordLineWithIdOnly = await prisma.chordLine.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ChordLineCreateManyAndReturnArgs>(args?: SelectSubset<T, ChordLineCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ChordLinePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a ChordLine.
     * @param {ChordLineDeleteArgs} args - Arguments to delete one ChordLine.
     * @example
     * // Delete one ChordLine
     * const ChordLine = await prisma.chordLine.delete({
     *   where: {
     *     // ... filter to delete one ChordLine
     *   }
     * })
     * 
     */
    delete<T extends ChordLineDeleteArgs>(args: SelectSubset<T, ChordLineDeleteArgs<ExtArgs>>): Prisma__ChordLineClient<$Result.GetResult<Prisma.$ChordLinePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one ChordLine.
     * @param {ChordLineUpdateArgs} args - Arguments to update one ChordLine.
     * @example
     * // Update one ChordLine
     * const chordLine = await prisma.chordLine.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ChordLineUpdateArgs>(args: SelectSubset<T, ChordLineUpdateArgs<ExtArgs>>): Prisma__ChordLineClient<$Result.GetResult<Prisma.$ChordLinePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more ChordLines.
     * @param {ChordLineDeleteManyArgs} args - Arguments to filter ChordLines to delete.
     * @example
     * // Delete a few ChordLines
     * const { count } = await prisma.chordLine.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ChordLineDeleteManyArgs>(args?: SelectSubset<T, ChordLineDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ChordLines.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ChordLineUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ChordLines
     * const chordLine = await prisma.chordLine.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ChordLineUpdateManyArgs>(args: SelectSubset<T, ChordLineUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ChordLines and returns the data updated in the database.
     * @param {ChordLineUpdateManyAndReturnArgs} args - Arguments to update many ChordLines.
     * @example
     * // Update many ChordLines
     * const chordLine = await prisma.chordLine.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more ChordLines and only return the `id`
     * const chordLineWithIdOnly = await prisma.chordLine.updateManyAndReturn({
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
    updateManyAndReturn<T extends ChordLineUpdateManyAndReturnArgs>(args: SelectSubset<T, ChordLineUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ChordLinePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one ChordLine.
     * @param {ChordLineUpsertArgs} args - Arguments to update or create a ChordLine.
     * @example
     * // Update or create a ChordLine
     * const chordLine = await prisma.chordLine.upsert({
     *   create: {
     *     // ... data to create a ChordLine
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ChordLine we want to update
     *   }
     * })
     */
    upsert<T extends ChordLineUpsertArgs>(args: SelectSubset<T, ChordLineUpsertArgs<ExtArgs>>): Prisma__ChordLineClient<$Result.GetResult<Prisma.$ChordLinePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of ChordLines.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ChordLineCountArgs} args - Arguments to filter ChordLines to count.
     * @example
     * // Count the number of ChordLines
     * const count = await prisma.chordLine.count({
     *   where: {
     *     // ... the filter for the ChordLines we want to count
     *   }
     * })
    **/
    count<T extends ChordLineCountArgs>(
      args?: Subset<T, ChordLineCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ChordLineCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ChordLine.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ChordLineAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends ChordLineAggregateArgs>(args: Subset<T, ChordLineAggregateArgs>): Prisma.PrismaPromise<GetChordLineAggregateType<T>>

    /**
     * Group by ChordLine.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ChordLineGroupByArgs} args - Group by arguments.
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
      T extends ChordLineGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ChordLineGroupByArgs['orderBy'] }
        : { orderBy?: ChordLineGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, ChordLineGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetChordLineGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ChordLine model
   */
  readonly fields: ChordLineFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ChordLine.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ChordLineClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    section<T extends SectionDefaultArgs<ExtArgs> = {}>(args?: Subset<T, SectionDefaultArgs<ExtArgs>>): Prisma__SectionClient<$Result.GetResult<Prisma.$SectionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    chords<T extends ChordLine$chordsArgs<ExtArgs> = {}>(args?: Subset<T, ChordLine$chordsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ChordPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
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
   * Fields of the ChordLine model
   */
  interface ChordLineFieldRefs {
    readonly id: FieldRef<"ChordLine", 'String'>
    readonly sectionId: FieldRef<"ChordLine", 'String'>
    readonly lineIndex: FieldRef<"ChordLine", 'Int'>
    readonly text: FieldRef<"ChordLine", 'String'>
  }
    

  // Custom InputTypes
  /**
   * ChordLine findUnique
   */
  export type ChordLineFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ChordLine
     */
    select?: ChordLineSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ChordLine
     */
    omit?: ChordLineOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ChordLineInclude<ExtArgs> | null
    /**
     * Filter, which ChordLine to fetch.
     */
    where: ChordLineWhereUniqueInput
  }

  /**
   * ChordLine findUniqueOrThrow
   */
  export type ChordLineFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ChordLine
     */
    select?: ChordLineSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ChordLine
     */
    omit?: ChordLineOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ChordLineInclude<ExtArgs> | null
    /**
     * Filter, which ChordLine to fetch.
     */
    where: ChordLineWhereUniqueInput
  }

  /**
   * ChordLine findFirst
   */
  export type ChordLineFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ChordLine
     */
    select?: ChordLineSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ChordLine
     */
    omit?: ChordLineOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ChordLineInclude<ExtArgs> | null
    /**
     * Filter, which ChordLine to fetch.
     */
    where?: ChordLineWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ChordLines to fetch.
     */
    orderBy?: ChordLineOrderByWithRelationInput | ChordLineOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ChordLines.
     */
    cursor?: ChordLineWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ChordLines from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ChordLines.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ChordLines.
     */
    distinct?: ChordLineScalarFieldEnum | ChordLineScalarFieldEnum[]
  }

  /**
   * ChordLine findFirstOrThrow
   */
  export type ChordLineFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ChordLine
     */
    select?: ChordLineSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ChordLine
     */
    omit?: ChordLineOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ChordLineInclude<ExtArgs> | null
    /**
     * Filter, which ChordLine to fetch.
     */
    where?: ChordLineWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ChordLines to fetch.
     */
    orderBy?: ChordLineOrderByWithRelationInput | ChordLineOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ChordLines.
     */
    cursor?: ChordLineWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ChordLines from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ChordLines.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ChordLines.
     */
    distinct?: ChordLineScalarFieldEnum | ChordLineScalarFieldEnum[]
  }

  /**
   * ChordLine findMany
   */
  export type ChordLineFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ChordLine
     */
    select?: ChordLineSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ChordLine
     */
    omit?: ChordLineOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ChordLineInclude<ExtArgs> | null
    /**
     * Filter, which ChordLines to fetch.
     */
    where?: ChordLineWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ChordLines to fetch.
     */
    orderBy?: ChordLineOrderByWithRelationInput | ChordLineOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing ChordLines.
     */
    cursor?: ChordLineWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ChordLines from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ChordLines.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ChordLines.
     */
    distinct?: ChordLineScalarFieldEnum | ChordLineScalarFieldEnum[]
  }

  /**
   * ChordLine create
   */
  export type ChordLineCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ChordLine
     */
    select?: ChordLineSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ChordLine
     */
    omit?: ChordLineOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ChordLineInclude<ExtArgs> | null
    /**
     * The data needed to create a ChordLine.
     */
    data: XOR<ChordLineCreateInput, ChordLineUncheckedCreateInput>
  }

  /**
   * ChordLine createMany
   */
  export type ChordLineCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ChordLines.
     */
    data: ChordLineCreateManyInput | ChordLineCreateManyInput[]
  }

  /**
   * ChordLine createManyAndReturn
   */
  export type ChordLineCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ChordLine
     */
    select?: ChordLineSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ChordLine
     */
    omit?: ChordLineOmit<ExtArgs> | null
    /**
     * The data used to create many ChordLines.
     */
    data: ChordLineCreateManyInput | ChordLineCreateManyInput[]
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ChordLineIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * ChordLine update
   */
  export type ChordLineUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ChordLine
     */
    select?: ChordLineSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ChordLine
     */
    omit?: ChordLineOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ChordLineInclude<ExtArgs> | null
    /**
     * The data needed to update a ChordLine.
     */
    data: XOR<ChordLineUpdateInput, ChordLineUncheckedUpdateInput>
    /**
     * Choose, which ChordLine to update.
     */
    where: ChordLineWhereUniqueInput
  }

  /**
   * ChordLine updateMany
   */
  export type ChordLineUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ChordLines.
     */
    data: XOR<ChordLineUpdateManyMutationInput, ChordLineUncheckedUpdateManyInput>
    /**
     * Filter which ChordLines to update
     */
    where?: ChordLineWhereInput
    /**
     * Limit how many ChordLines to update.
     */
    limit?: number
  }

  /**
   * ChordLine updateManyAndReturn
   */
  export type ChordLineUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ChordLine
     */
    select?: ChordLineSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ChordLine
     */
    omit?: ChordLineOmit<ExtArgs> | null
    /**
     * The data used to update ChordLines.
     */
    data: XOR<ChordLineUpdateManyMutationInput, ChordLineUncheckedUpdateManyInput>
    /**
     * Filter which ChordLines to update
     */
    where?: ChordLineWhereInput
    /**
     * Limit how many ChordLines to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ChordLineIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * ChordLine upsert
   */
  export type ChordLineUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ChordLine
     */
    select?: ChordLineSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ChordLine
     */
    omit?: ChordLineOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ChordLineInclude<ExtArgs> | null
    /**
     * The filter to search for the ChordLine to update in case it exists.
     */
    where: ChordLineWhereUniqueInput
    /**
     * In case the ChordLine found by the `where` argument doesn't exist, create a new ChordLine with this data.
     */
    create: XOR<ChordLineCreateInput, ChordLineUncheckedCreateInput>
    /**
     * In case the ChordLine was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ChordLineUpdateInput, ChordLineUncheckedUpdateInput>
  }

  /**
   * ChordLine delete
   */
  export type ChordLineDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ChordLine
     */
    select?: ChordLineSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ChordLine
     */
    omit?: ChordLineOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ChordLineInclude<ExtArgs> | null
    /**
     * Filter which ChordLine to delete.
     */
    where: ChordLineWhereUniqueInput
  }

  /**
   * ChordLine deleteMany
   */
  export type ChordLineDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ChordLines to delete
     */
    where?: ChordLineWhereInput
    /**
     * Limit how many ChordLines to delete.
     */
    limit?: number
  }

  /**
   * ChordLine.chords
   */
  export type ChordLine$chordsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Chord
     */
    select?: ChordSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Chord
     */
    omit?: ChordOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ChordInclude<ExtArgs> | null
    where?: ChordWhereInput
    orderBy?: ChordOrderByWithRelationInput | ChordOrderByWithRelationInput[]
    cursor?: ChordWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ChordScalarFieldEnum | ChordScalarFieldEnum[]
  }

  /**
   * ChordLine without action
   */
  export type ChordLineDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ChordLine
     */
    select?: ChordLineSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ChordLine
     */
    omit?: ChordLineOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ChordLineInclude<ExtArgs> | null
  }


  /**
   * Model Chord
   */

  export type AggregateChord = {
    _count: ChordCountAggregateOutputType | null
    _avg: ChordAvgAggregateOutputType | null
    _sum: ChordSumAggregateOutputType | null
    _min: ChordMinAggregateOutputType | null
    _max: ChordMaxAggregateOutputType | null
  }

  export type ChordAvgAggregateOutputType = {
    position: number | null
  }

  export type ChordSumAggregateOutputType = {
    position: number | null
  }

  export type ChordMinAggregateOutputType = {
    id: string | null
    chordLineId: string | null
    position: number | null
    chord: string | null
  }

  export type ChordMaxAggregateOutputType = {
    id: string | null
    chordLineId: string | null
    position: number | null
    chord: string | null
  }

  export type ChordCountAggregateOutputType = {
    id: number
    chordLineId: number
    position: number
    chord: number
    _all: number
  }


  export type ChordAvgAggregateInputType = {
    position?: true
  }

  export type ChordSumAggregateInputType = {
    position?: true
  }

  export type ChordMinAggregateInputType = {
    id?: true
    chordLineId?: true
    position?: true
    chord?: true
  }

  export type ChordMaxAggregateInputType = {
    id?: true
    chordLineId?: true
    position?: true
    chord?: true
  }

  export type ChordCountAggregateInputType = {
    id?: true
    chordLineId?: true
    position?: true
    chord?: true
    _all?: true
  }

  export type ChordAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Chord to aggregate.
     */
    where?: ChordWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Chords to fetch.
     */
    orderBy?: ChordOrderByWithRelationInput | ChordOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ChordWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Chords from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Chords.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Chords
    **/
    _count?: true | ChordCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ChordAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ChordSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ChordMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ChordMaxAggregateInputType
  }

  export type GetChordAggregateType<T extends ChordAggregateArgs> = {
        [P in keyof T & keyof AggregateChord]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateChord[P]>
      : GetScalarType<T[P], AggregateChord[P]>
  }




  export type ChordGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ChordWhereInput
    orderBy?: ChordOrderByWithAggregationInput | ChordOrderByWithAggregationInput[]
    by: ChordScalarFieldEnum[] | ChordScalarFieldEnum
    having?: ChordScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ChordCountAggregateInputType | true
    _avg?: ChordAvgAggregateInputType
    _sum?: ChordSumAggregateInputType
    _min?: ChordMinAggregateInputType
    _max?: ChordMaxAggregateInputType
  }

  export type ChordGroupByOutputType = {
    id: string
    chordLineId: string
    position: number
    chord: string
    _count: ChordCountAggregateOutputType | null
    _avg: ChordAvgAggregateOutputType | null
    _sum: ChordSumAggregateOutputType | null
    _min: ChordMinAggregateOutputType | null
    _max: ChordMaxAggregateOutputType | null
  }

  type GetChordGroupByPayload<T extends ChordGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ChordGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ChordGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ChordGroupByOutputType[P]>
            : GetScalarType<T[P], ChordGroupByOutputType[P]>
        }
      >
    >


  export type ChordSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    chordLineId?: boolean
    position?: boolean
    chord?: boolean
    chordLine?: boolean | ChordLineDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["chord"]>

  export type ChordSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    chordLineId?: boolean
    position?: boolean
    chord?: boolean
    chordLine?: boolean | ChordLineDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["chord"]>

  export type ChordSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    chordLineId?: boolean
    position?: boolean
    chord?: boolean
    chordLine?: boolean | ChordLineDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["chord"]>

  export type ChordSelectScalar = {
    id?: boolean
    chordLineId?: boolean
    position?: boolean
    chord?: boolean
  }

  export type ChordOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "chordLineId" | "position" | "chord", ExtArgs["result"]["chord"]>
  export type ChordInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    chordLine?: boolean | ChordLineDefaultArgs<ExtArgs>
  }
  export type ChordIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    chordLine?: boolean | ChordLineDefaultArgs<ExtArgs>
  }
  export type ChordIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    chordLine?: boolean | ChordLineDefaultArgs<ExtArgs>
  }

  export type $ChordPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Chord"
    objects: {
      chordLine: Prisma.$ChordLinePayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      chordLineId: string
      position: number
      chord: string
    }, ExtArgs["result"]["chord"]>
    composites: {}
  }

  type ChordGetPayload<S extends boolean | null | undefined | ChordDefaultArgs> = $Result.GetResult<Prisma.$ChordPayload, S>

  type ChordCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ChordFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ChordCountAggregateInputType | true
    }

  export interface ChordDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Chord'], meta: { name: 'Chord' } }
    /**
     * Find zero or one Chord that matches the filter.
     * @param {ChordFindUniqueArgs} args - Arguments to find a Chord
     * @example
     * // Get one Chord
     * const chord = await prisma.chord.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ChordFindUniqueArgs>(args: SelectSubset<T, ChordFindUniqueArgs<ExtArgs>>): Prisma__ChordClient<$Result.GetResult<Prisma.$ChordPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Chord that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ChordFindUniqueOrThrowArgs} args - Arguments to find a Chord
     * @example
     * // Get one Chord
     * const chord = await prisma.chord.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ChordFindUniqueOrThrowArgs>(args: SelectSubset<T, ChordFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ChordClient<$Result.GetResult<Prisma.$ChordPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Chord that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ChordFindFirstArgs} args - Arguments to find a Chord
     * @example
     * // Get one Chord
     * const chord = await prisma.chord.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ChordFindFirstArgs>(args?: SelectSubset<T, ChordFindFirstArgs<ExtArgs>>): Prisma__ChordClient<$Result.GetResult<Prisma.$ChordPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Chord that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ChordFindFirstOrThrowArgs} args - Arguments to find a Chord
     * @example
     * // Get one Chord
     * const chord = await prisma.chord.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ChordFindFirstOrThrowArgs>(args?: SelectSubset<T, ChordFindFirstOrThrowArgs<ExtArgs>>): Prisma__ChordClient<$Result.GetResult<Prisma.$ChordPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Chords that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ChordFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Chords
     * const chords = await prisma.chord.findMany()
     * 
     * // Get first 10 Chords
     * const chords = await prisma.chord.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const chordWithIdOnly = await prisma.chord.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ChordFindManyArgs>(args?: SelectSubset<T, ChordFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ChordPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Chord.
     * @param {ChordCreateArgs} args - Arguments to create a Chord.
     * @example
     * // Create one Chord
     * const Chord = await prisma.chord.create({
     *   data: {
     *     // ... data to create a Chord
     *   }
     * })
     * 
     */
    create<T extends ChordCreateArgs>(args: SelectSubset<T, ChordCreateArgs<ExtArgs>>): Prisma__ChordClient<$Result.GetResult<Prisma.$ChordPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Chords.
     * @param {ChordCreateManyArgs} args - Arguments to create many Chords.
     * @example
     * // Create many Chords
     * const chord = await prisma.chord.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ChordCreateManyArgs>(args?: SelectSubset<T, ChordCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Chords and returns the data saved in the database.
     * @param {ChordCreateManyAndReturnArgs} args - Arguments to create many Chords.
     * @example
     * // Create many Chords
     * const chord = await prisma.chord.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Chords and only return the `id`
     * const chordWithIdOnly = await prisma.chord.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ChordCreateManyAndReturnArgs>(args?: SelectSubset<T, ChordCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ChordPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Chord.
     * @param {ChordDeleteArgs} args - Arguments to delete one Chord.
     * @example
     * // Delete one Chord
     * const Chord = await prisma.chord.delete({
     *   where: {
     *     // ... filter to delete one Chord
     *   }
     * })
     * 
     */
    delete<T extends ChordDeleteArgs>(args: SelectSubset<T, ChordDeleteArgs<ExtArgs>>): Prisma__ChordClient<$Result.GetResult<Prisma.$ChordPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Chord.
     * @param {ChordUpdateArgs} args - Arguments to update one Chord.
     * @example
     * // Update one Chord
     * const chord = await prisma.chord.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ChordUpdateArgs>(args: SelectSubset<T, ChordUpdateArgs<ExtArgs>>): Prisma__ChordClient<$Result.GetResult<Prisma.$ChordPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Chords.
     * @param {ChordDeleteManyArgs} args - Arguments to filter Chords to delete.
     * @example
     * // Delete a few Chords
     * const { count } = await prisma.chord.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ChordDeleteManyArgs>(args?: SelectSubset<T, ChordDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Chords.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ChordUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Chords
     * const chord = await prisma.chord.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ChordUpdateManyArgs>(args: SelectSubset<T, ChordUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Chords and returns the data updated in the database.
     * @param {ChordUpdateManyAndReturnArgs} args - Arguments to update many Chords.
     * @example
     * // Update many Chords
     * const chord = await prisma.chord.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Chords and only return the `id`
     * const chordWithIdOnly = await prisma.chord.updateManyAndReturn({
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
    updateManyAndReturn<T extends ChordUpdateManyAndReturnArgs>(args: SelectSubset<T, ChordUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ChordPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Chord.
     * @param {ChordUpsertArgs} args - Arguments to update or create a Chord.
     * @example
     * // Update or create a Chord
     * const chord = await prisma.chord.upsert({
     *   create: {
     *     // ... data to create a Chord
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Chord we want to update
     *   }
     * })
     */
    upsert<T extends ChordUpsertArgs>(args: SelectSubset<T, ChordUpsertArgs<ExtArgs>>): Prisma__ChordClient<$Result.GetResult<Prisma.$ChordPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Chords.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ChordCountArgs} args - Arguments to filter Chords to count.
     * @example
     * // Count the number of Chords
     * const count = await prisma.chord.count({
     *   where: {
     *     // ... the filter for the Chords we want to count
     *   }
     * })
    **/
    count<T extends ChordCountArgs>(
      args?: Subset<T, ChordCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ChordCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Chord.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ChordAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends ChordAggregateArgs>(args: Subset<T, ChordAggregateArgs>): Prisma.PrismaPromise<GetChordAggregateType<T>>

    /**
     * Group by Chord.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ChordGroupByArgs} args - Group by arguments.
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
      T extends ChordGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ChordGroupByArgs['orderBy'] }
        : { orderBy?: ChordGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, ChordGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetChordGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Chord model
   */
  readonly fields: ChordFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Chord.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ChordClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    chordLine<T extends ChordLineDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ChordLineDefaultArgs<ExtArgs>>): Prisma__ChordLineClient<$Result.GetResult<Prisma.$ChordLinePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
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
   * Fields of the Chord model
   */
  interface ChordFieldRefs {
    readonly id: FieldRef<"Chord", 'String'>
    readonly chordLineId: FieldRef<"Chord", 'String'>
    readonly position: FieldRef<"Chord", 'Int'>
    readonly chord: FieldRef<"Chord", 'String'>
  }
    

  // Custom InputTypes
  /**
   * Chord findUnique
   */
  export type ChordFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Chord
     */
    select?: ChordSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Chord
     */
    omit?: ChordOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ChordInclude<ExtArgs> | null
    /**
     * Filter, which Chord to fetch.
     */
    where: ChordWhereUniqueInput
  }

  /**
   * Chord findUniqueOrThrow
   */
  export type ChordFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Chord
     */
    select?: ChordSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Chord
     */
    omit?: ChordOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ChordInclude<ExtArgs> | null
    /**
     * Filter, which Chord to fetch.
     */
    where: ChordWhereUniqueInput
  }

  /**
   * Chord findFirst
   */
  export type ChordFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Chord
     */
    select?: ChordSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Chord
     */
    omit?: ChordOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ChordInclude<ExtArgs> | null
    /**
     * Filter, which Chord to fetch.
     */
    where?: ChordWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Chords to fetch.
     */
    orderBy?: ChordOrderByWithRelationInput | ChordOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Chords.
     */
    cursor?: ChordWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Chords from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Chords.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Chords.
     */
    distinct?: ChordScalarFieldEnum | ChordScalarFieldEnum[]
  }

  /**
   * Chord findFirstOrThrow
   */
  export type ChordFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Chord
     */
    select?: ChordSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Chord
     */
    omit?: ChordOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ChordInclude<ExtArgs> | null
    /**
     * Filter, which Chord to fetch.
     */
    where?: ChordWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Chords to fetch.
     */
    orderBy?: ChordOrderByWithRelationInput | ChordOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Chords.
     */
    cursor?: ChordWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Chords from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Chords.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Chords.
     */
    distinct?: ChordScalarFieldEnum | ChordScalarFieldEnum[]
  }

  /**
   * Chord findMany
   */
  export type ChordFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Chord
     */
    select?: ChordSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Chord
     */
    omit?: ChordOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ChordInclude<ExtArgs> | null
    /**
     * Filter, which Chords to fetch.
     */
    where?: ChordWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Chords to fetch.
     */
    orderBy?: ChordOrderByWithRelationInput | ChordOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Chords.
     */
    cursor?: ChordWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Chords from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Chords.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Chords.
     */
    distinct?: ChordScalarFieldEnum | ChordScalarFieldEnum[]
  }

  /**
   * Chord create
   */
  export type ChordCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Chord
     */
    select?: ChordSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Chord
     */
    omit?: ChordOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ChordInclude<ExtArgs> | null
    /**
     * The data needed to create a Chord.
     */
    data: XOR<ChordCreateInput, ChordUncheckedCreateInput>
  }

  /**
   * Chord createMany
   */
  export type ChordCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Chords.
     */
    data: ChordCreateManyInput | ChordCreateManyInput[]
  }

  /**
   * Chord createManyAndReturn
   */
  export type ChordCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Chord
     */
    select?: ChordSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Chord
     */
    omit?: ChordOmit<ExtArgs> | null
    /**
     * The data used to create many Chords.
     */
    data: ChordCreateManyInput | ChordCreateManyInput[]
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ChordIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Chord update
   */
  export type ChordUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Chord
     */
    select?: ChordSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Chord
     */
    omit?: ChordOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ChordInclude<ExtArgs> | null
    /**
     * The data needed to update a Chord.
     */
    data: XOR<ChordUpdateInput, ChordUncheckedUpdateInput>
    /**
     * Choose, which Chord to update.
     */
    where: ChordWhereUniqueInput
  }

  /**
   * Chord updateMany
   */
  export type ChordUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Chords.
     */
    data: XOR<ChordUpdateManyMutationInput, ChordUncheckedUpdateManyInput>
    /**
     * Filter which Chords to update
     */
    where?: ChordWhereInput
    /**
     * Limit how many Chords to update.
     */
    limit?: number
  }

  /**
   * Chord updateManyAndReturn
   */
  export type ChordUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Chord
     */
    select?: ChordSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Chord
     */
    omit?: ChordOmit<ExtArgs> | null
    /**
     * The data used to update Chords.
     */
    data: XOR<ChordUpdateManyMutationInput, ChordUncheckedUpdateManyInput>
    /**
     * Filter which Chords to update
     */
    where?: ChordWhereInput
    /**
     * Limit how many Chords to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ChordIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Chord upsert
   */
  export type ChordUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Chord
     */
    select?: ChordSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Chord
     */
    omit?: ChordOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ChordInclude<ExtArgs> | null
    /**
     * The filter to search for the Chord to update in case it exists.
     */
    where: ChordWhereUniqueInput
    /**
     * In case the Chord found by the `where` argument doesn't exist, create a new Chord with this data.
     */
    create: XOR<ChordCreateInput, ChordUncheckedCreateInput>
    /**
     * In case the Chord was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ChordUpdateInput, ChordUncheckedUpdateInput>
  }

  /**
   * Chord delete
   */
  export type ChordDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Chord
     */
    select?: ChordSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Chord
     */
    omit?: ChordOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ChordInclude<ExtArgs> | null
    /**
     * Filter which Chord to delete.
     */
    where: ChordWhereUniqueInput
  }

  /**
   * Chord deleteMany
   */
  export type ChordDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Chords to delete
     */
    where?: ChordWhereInput
    /**
     * Limit how many Chords to delete.
     */
    limit?: number
  }

  /**
   * Chord without action
   */
  export type ChordDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Chord
     */
    select?: ChordSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Chord
     */
    omit?: ChordOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ChordInclude<ExtArgs> | null
  }


  /**
   * Model Setlist
   */

  export type AggregateSetlist = {
    _count: SetlistCountAggregateOutputType | null
    _min: SetlistMinAggregateOutputType | null
    _max: SetlistMaxAggregateOutputType | null
  }

  export type SetlistMinAggregateOutputType = {
    id: string | null
    name: string | null
    date: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type SetlistMaxAggregateOutputType = {
    id: string | null
    name: string | null
    date: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type SetlistCountAggregateOutputType = {
    id: number
    name: number
    date: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type SetlistMinAggregateInputType = {
    id?: true
    name?: true
    date?: true
    createdAt?: true
    updatedAt?: true
  }

  export type SetlistMaxAggregateInputType = {
    id?: true
    name?: true
    date?: true
    createdAt?: true
    updatedAt?: true
  }

  export type SetlistCountAggregateInputType = {
    id?: true
    name?: true
    date?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type SetlistAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Setlist to aggregate.
     */
    where?: SetlistWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Setlists to fetch.
     */
    orderBy?: SetlistOrderByWithRelationInput | SetlistOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: SetlistWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Setlists from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Setlists.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Setlists
    **/
    _count?: true | SetlistCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: SetlistMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: SetlistMaxAggregateInputType
  }

  export type GetSetlistAggregateType<T extends SetlistAggregateArgs> = {
        [P in keyof T & keyof AggregateSetlist]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateSetlist[P]>
      : GetScalarType<T[P], AggregateSetlist[P]>
  }




  export type SetlistGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SetlistWhereInput
    orderBy?: SetlistOrderByWithAggregationInput | SetlistOrderByWithAggregationInput[]
    by: SetlistScalarFieldEnum[] | SetlistScalarFieldEnum
    having?: SetlistScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: SetlistCountAggregateInputType | true
    _min?: SetlistMinAggregateInputType
    _max?: SetlistMaxAggregateInputType
  }

  export type SetlistGroupByOutputType = {
    id: string
    name: string
    date: Date
    createdAt: Date
    updatedAt: Date
    _count: SetlistCountAggregateOutputType | null
    _min: SetlistMinAggregateOutputType | null
    _max: SetlistMaxAggregateOutputType | null
  }

  type GetSetlistGroupByPayload<T extends SetlistGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<SetlistGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof SetlistGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], SetlistGroupByOutputType[P]>
            : GetScalarType<T[P], SetlistGroupByOutputType[P]>
        }
      >
    >


  export type SetlistSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    date?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    songs?: boolean | Setlist$songsArgs<ExtArgs>
    _count?: boolean | SetlistCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["setlist"]>

  export type SetlistSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    date?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["setlist"]>

  export type SetlistSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    date?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["setlist"]>

  export type SetlistSelectScalar = {
    id?: boolean
    name?: boolean
    date?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type SetlistOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "name" | "date" | "createdAt" | "updatedAt", ExtArgs["result"]["setlist"]>
  export type SetlistInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    songs?: boolean | Setlist$songsArgs<ExtArgs>
    _count?: boolean | SetlistCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type SetlistIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type SetlistIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $SetlistPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Setlist"
    objects: {
      songs: Prisma.$SetlistSongPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      name: string
      date: Date
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["setlist"]>
    composites: {}
  }

  type SetlistGetPayload<S extends boolean | null | undefined | SetlistDefaultArgs> = $Result.GetResult<Prisma.$SetlistPayload, S>

  type SetlistCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<SetlistFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: SetlistCountAggregateInputType | true
    }

  export interface SetlistDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Setlist'], meta: { name: 'Setlist' } }
    /**
     * Find zero or one Setlist that matches the filter.
     * @param {SetlistFindUniqueArgs} args - Arguments to find a Setlist
     * @example
     * // Get one Setlist
     * const setlist = await prisma.setlist.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends SetlistFindUniqueArgs>(args: SelectSubset<T, SetlistFindUniqueArgs<ExtArgs>>): Prisma__SetlistClient<$Result.GetResult<Prisma.$SetlistPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Setlist that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {SetlistFindUniqueOrThrowArgs} args - Arguments to find a Setlist
     * @example
     * // Get one Setlist
     * const setlist = await prisma.setlist.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends SetlistFindUniqueOrThrowArgs>(args: SelectSubset<T, SetlistFindUniqueOrThrowArgs<ExtArgs>>): Prisma__SetlistClient<$Result.GetResult<Prisma.$SetlistPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Setlist that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SetlistFindFirstArgs} args - Arguments to find a Setlist
     * @example
     * // Get one Setlist
     * const setlist = await prisma.setlist.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends SetlistFindFirstArgs>(args?: SelectSubset<T, SetlistFindFirstArgs<ExtArgs>>): Prisma__SetlistClient<$Result.GetResult<Prisma.$SetlistPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Setlist that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SetlistFindFirstOrThrowArgs} args - Arguments to find a Setlist
     * @example
     * // Get one Setlist
     * const setlist = await prisma.setlist.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends SetlistFindFirstOrThrowArgs>(args?: SelectSubset<T, SetlistFindFirstOrThrowArgs<ExtArgs>>): Prisma__SetlistClient<$Result.GetResult<Prisma.$SetlistPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Setlists that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SetlistFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Setlists
     * const setlists = await prisma.setlist.findMany()
     * 
     * // Get first 10 Setlists
     * const setlists = await prisma.setlist.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const setlistWithIdOnly = await prisma.setlist.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends SetlistFindManyArgs>(args?: SelectSubset<T, SetlistFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SetlistPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Setlist.
     * @param {SetlistCreateArgs} args - Arguments to create a Setlist.
     * @example
     * // Create one Setlist
     * const Setlist = await prisma.setlist.create({
     *   data: {
     *     // ... data to create a Setlist
     *   }
     * })
     * 
     */
    create<T extends SetlistCreateArgs>(args: SelectSubset<T, SetlistCreateArgs<ExtArgs>>): Prisma__SetlistClient<$Result.GetResult<Prisma.$SetlistPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Setlists.
     * @param {SetlistCreateManyArgs} args - Arguments to create many Setlists.
     * @example
     * // Create many Setlists
     * const setlist = await prisma.setlist.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends SetlistCreateManyArgs>(args?: SelectSubset<T, SetlistCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Setlists and returns the data saved in the database.
     * @param {SetlistCreateManyAndReturnArgs} args - Arguments to create many Setlists.
     * @example
     * // Create many Setlists
     * const setlist = await prisma.setlist.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Setlists and only return the `id`
     * const setlistWithIdOnly = await prisma.setlist.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends SetlistCreateManyAndReturnArgs>(args?: SelectSubset<T, SetlistCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SetlistPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Setlist.
     * @param {SetlistDeleteArgs} args - Arguments to delete one Setlist.
     * @example
     * // Delete one Setlist
     * const Setlist = await prisma.setlist.delete({
     *   where: {
     *     // ... filter to delete one Setlist
     *   }
     * })
     * 
     */
    delete<T extends SetlistDeleteArgs>(args: SelectSubset<T, SetlistDeleteArgs<ExtArgs>>): Prisma__SetlistClient<$Result.GetResult<Prisma.$SetlistPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Setlist.
     * @param {SetlistUpdateArgs} args - Arguments to update one Setlist.
     * @example
     * // Update one Setlist
     * const setlist = await prisma.setlist.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends SetlistUpdateArgs>(args: SelectSubset<T, SetlistUpdateArgs<ExtArgs>>): Prisma__SetlistClient<$Result.GetResult<Prisma.$SetlistPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Setlists.
     * @param {SetlistDeleteManyArgs} args - Arguments to filter Setlists to delete.
     * @example
     * // Delete a few Setlists
     * const { count } = await prisma.setlist.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends SetlistDeleteManyArgs>(args?: SelectSubset<T, SetlistDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Setlists.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SetlistUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Setlists
     * const setlist = await prisma.setlist.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends SetlistUpdateManyArgs>(args: SelectSubset<T, SetlistUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Setlists and returns the data updated in the database.
     * @param {SetlistUpdateManyAndReturnArgs} args - Arguments to update many Setlists.
     * @example
     * // Update many Setlists
     * const setlist = await prisma.setlist.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Setlists and only return the `id`
     * const setlistWithIdOnly = await prisma.setlist.updateManyAndReturn({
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
    updateManyAndReturn<T extends SetlistUpdateManyAndReturnArgs>(args: SelectSubset<T, SetlistUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SetlistPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Setlist.
     * @param {SetlistUpsertArgs} args - Arguments to update or create a Setlist.
     * @example
     * // Update or create a Setlist
     * const setlist = await prisma.setlist.upsert({
     *   create: {
     *     // ... data to create a Setlist
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Setlist we want to update
     *   }
     * })
     */
    upsert<T extends SetlistUpsertArgs>(args: SelectSubset<T, SetlistUpsertArgs<ExtArgs>>): Prisma__SetlistClient<$Result.GetResult<Prisma.$SetlistPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Setlists.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SetlistCountArgs} args - Arguments to filter Setlists to count.
     * @example
     * // Count the number of Setlists
     * const count = await prisma.setlist.count({
     *   where: {
     *     // ... the filter for the Setlists we want to count
     *   }
     * })
    **/
    count<T extends SetlistCountArgs>(
      args?: Subset<T, SetlistCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], SetlistCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Setlist.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SetlistAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends SetlistAggregateArgs>(args: Subset<T, SetlistAggregateArgs>): Prisma.PrismaPromise<GetSetlistAggregateType<T>>

    /**
     * Group by Setlist.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SetlistGroupByArgs} args - Group by arguments.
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
      T extends SetlistGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: SetlistGroupByArgs['orderBy'] }
        : { orderBy?: SetlistGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, SetlistGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSetlistGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Setlist model
   */
  readonly fields: SetlistFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Setlist.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__SetlistClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    songs<T extends Setlist$songsArgs<ExtArgs> = {}>(args?: Subset<T, Setlist$songsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SetlistSongPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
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
   * Fields of the Setlist model
   */
  interface SetlistFieldRefs {
    readonly id: FieldRef<"Setlist", 'String'>
    readonly name: FieldRef<"Setlist", 'String'>
    readonly date: FieldRef<"Setlist", 'DateTime'>
    readonly createdAt: FieldRef<"Setlist", 'DateTime'>
    readonly updatedAt: FieldRef<"Setlist", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Setlist findUnique
   */
  export type SetlistFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Setlist
     */
    select?: SetlistSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Setlist
     */
    omit?: SetlistOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SetlistInclude<ExtArgs> | null
    /**
     * Filter, which Setlist to fetch.
     */
    where: SetlistWhereUniqueInput
  }

  /**
   * Setlist findUniqueOrThrow
   */
  export type SetlistFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Setlist
     */
    select?: SetlistSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Setlist
     */
    omit?: SetlistOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SetlistInclude<ExtArgs> | null
    /**
     * Filter, which Setlist to fetch.
     */
    where: SetlistWhereUniqueInput
  }

  /**
   * Setlist findFirst
   */
  export type SetlistFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Setlist
     */
    select?: SetlistSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Setlist
     */
    omit?: SetlistOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SetlistInclude<ExtArgs> | null
    /**
     * Filter, which Setlist to fetch.
     */
    where?: SetlistWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Setlists to fetch.
     */
    orderBy?: SetlistOrderByWithRelationInput | SetlistOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Setlists.
     */
    cursor?: SetlistWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Setlists from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Setlists.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Setlists.
     */
    distinct?: SetlistScalarFieldEnum | SetlistScalarFieldEnum[]
  }

  /**
   * Setlist findFirstOrThrow
   */
  export type SetlistFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Setlist
     */
    select?: SetlistSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Setlist
     */
    omit?: SetlistOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SetlistInclude<ExtArgs> | null
    /**
     * Filter, which Setlist to fetch.
     */
    where?: SetlistWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Setlists to fetch.
     */
    orderBy?: SetlistOrderByWithRelationInput | SetlistOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Setlists.
     */
    cursor?: SetlistWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Setlists from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Setlists.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Setlists.
     */
    distinct?: SetlistScalarFieldEnum | SetlistScalarFieldEnum[]
  }

  /**
   * Setlist findMany
   */
  export type SetlistFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Setlist
     */
    select?: SetlistSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Setlist
     */
    omit?: SetlistOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SetlistInclude<ExtArgs> | null
    /**
     * Filter, which Setlists to fetch.
     */
    where?: SetlistWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Setlists to fetch.
     */
    orderBy?: SetlistOrderByWithRelationInput | SetlistOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Setlists.
     */
    cursor?: SetlistWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Setlists from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Setlists.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Setlists.
     */
    distinct?: SetlistScalarFieldEnum | SetlistScalarFieldEnum[]
  }

  /**
   * Setlist create
   */
  export type SetlistCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Setlist
     */
    select?: SetlistSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Setlist
     */
    omit?: SetlistOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SetlistInclude<ExtArgs> | null
    /**
     * The data needed to create a Setlist.
     */
    data: XOR<SetlistCreateInput, SetlistUncheckedCreateInput>
  }

  /**
   * Setlist createMany
   */
  export type SetlistCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Setlists.
     */
    data: SetlistCreateManyInput | SetlistCreateManyInput[]
  }

  /**
   * Setlist createManyAndReturn
   */
  export type SetlistCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Setlist
     */
    select?: SetlistSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Setlist
     */
    omit?: SetlistOmit<ExtArgs> | null
    /**
     * The data used to create many Setlists.
     */
    data: SetlistCreateManyInput | SetlistCreateManyInput[]
  }

  /**
   * Setlist update
   */
  export type SetlistUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Setlist
     */
    select?: SetlistSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Setlist
     */
    omit?: SetlistOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SetlistInclude<ExtArgs> | null
    /**
     * The data needed to update a Setlist.
     */
    data: XOR<SetlistUpdateInput, SetlistUncheckedUpdateInput>
    /**
     * Choose, which Setlist to update.
     */
    where: SetlistWhereUniqueInput
  }

  /**
   * Setlist updateMany
   */
  export type SetlistUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Setlists.
     */
    data: XOR<SetlistUpdateManyMutationInput, SetlistUncheckedUpdateManyInput>
    /**
     * Filter which Setlists to update
     */
    where?: SetlistWhereInput
    /**
     * Limit how many Setlists to update.
     */
    limit?: number
  }

  /**
   * Setlist updateManyAndReturn
   */
  export type SetlistUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Setlist
     */
    select?: SetlistSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Setlist
     */
    omit?: SetlistOmit<ExtArgs> | null
    /**
     * The data used to update Setlists.
     */
    data: XOR<SetlistUpdateManyMutationInput, SetlistUncheckedUpdateManyInput>
    /**
     * Filter which Setlists to update
     */
    where?: SetlistWhereInput
    /**
     * Limit how many Setlists to update.
     */
    limit?: number
  }

  /**
   * Setlist upsert
   */
  export type SetlistUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Setlist
     */
    select?: SetlistSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Setlist
     */
    omit?: SetlistOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SetlistInclude<ExtArgs> | null
    /**
     * The filter to search for the Setlist to update in case it exists.
     */
    where: SetlistWhereUniqueInput
    /**
     * In case the Setlist found by the `where` argument doesn't exist, create a new Setlist with this data.
     */
    create: XOR<SetlistCreateInput, SetlistUncheckedCreateInput>
    /**
     * In case the Setlist was found with the provided `where` argument, update it with this data.
     */
    update: XOR<SetlistUpdateInput, SetlistUncheckedUpdateInput>
  }

  /**
   * Setlist delete
   */
  export type SetlistDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Setlist
     */
    select?: SetlistSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Setlist
     */
    omit?: SetlistOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SetlistInclude<ExtArgs> | null
    /**
     * Filter which Setlist to delete.
     */
    where: SetlistWhereUniqueInput
  }

  /**
   * Setlist deleteMany
   */
  export type SetlistDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Setlists to delete
     */
    where?: SetlistWhereInput
    /**
     * Limit how many Setlists to delete.
     */
    limit?: number
  }

  /**
   * Setlist.songs
   */
  export type Setlist$songsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SetlistSong
     */
    select?: SetlistSongSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SetlistSong
     */
    omit?: SetlistSongOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SetlistSongInclude<ExtArgs> | null
    where?: SetlistSongWhereInput
    orderBy?: SetlistSongOrderByWithRelationInput | SetlistSongOrderByWithRelationInput[]
    cursor?: SetlistSongWhereUniqueInput
    take?: number
    skip?: number
    distinct?: SetlistSongScalarFieldEnum | SetlistSongScalarFieldEnum[]
  }

  /**
   * Setlist without action
   */
  export type SetlistDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Setlist
     */
    select?: SetlistSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Setlist
     */
    omit?: SetlistOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SetlistInclude<ExtArgs> | null
  }


  /**
   * Model SetlistSong
   */

  export type AggregateSetlistSong = {
    _count: SetlistSongCountAggregateOutputType | null
    _avg: SetlistSongAvgAggregateOutputType | null
    _sum: SetlistSongSumAggregateOutputType | null
    _min: SetlistSongMinAggregateOutputType | null
    _max: SetlistSongMaxAggregateOutputType | null
  }

  export type SetlistSongAvgAggregateOutputType = {
    orderIndex: number | null
  }

  export type SetlistSongSumAggregateOutputType = {
    orderIndex: number | null
  }

  export type SetlistSongMinAggregateOutputType = {
    id: string | null
    setlistId: string | null
    songId: string | null
    orderIndex: number | null
  }

  export type SetlistSongMaxAggregateOutputType = {
    id: string | null
    setlistId: string | null
    songId: string | null
    orderIndex: number | null
  }

  export type SetlistSongCountAggregateOutputType = {
    id: number
    setlistId: number
    songId: number
    orderIndex: number
    _all: number
  }


  export type SetlistSongAvgAggregateInputType = {
    orderIndex?: true
  }

  export type SetlistSongSumAggregateInputType = {
    orderIndex?: true
  }

  export type SetlistSongMinAggregateInputType = {
    id?: true
    setlistId?: true
    songId?: true
    orderIndex?: true
  }

  export type SetlistSongMaxAggregateInputType = {
    id?: true
    setlistId?: true
    songId?: true
    orderIndex?: true
  }

  export type SetlistSongCountAggregateInputType = {
    id?: true
    setlistId?: true
    songId?: true
    orderIndex?: true
    _all?: true
  }

  export type SetlistSongAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which SetlistSong to aggregate.
     */
    where?: SetlistSongWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SetlistSongs to fetch.
     */
    orderBy?: SetlistSongOrderByWithRelationInput | SetlistSongOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: SetlistSongWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SetlistSongs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SetlistSongs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned SetlistSongs
    **/
    _count?: true | SetlistSongCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: SetlistSongAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: SetlistSongSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: SetlistSongMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: SetlistSongMaxAggregateInputType
  }

  export type GetSetlistSongAggregateType<T extends SetlistSongAggregateArgs> = {
        [P in keyof T & keyof AggregateSetlistSong]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateSetlistSong[P]>
      : GetScalarType<T[P], AggregateSetlistSong[P]>
  }




  export type SetlistSongGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SetlistSongWhereInput
    orderBy?: SetlistSongOrderByWithAggregationInput | SetlistSongOrderByWithAggregationInput[]
    by: SetlistSongScalarFieldEnum[] | SetlistSongScalarFieldEnum
    having?: SetlistSongScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: SetlistSongCountAggregateInputType | true
    _avg?: SetlistSongAvgAggregateInputType
    _sum?: SetlistSongSumAggregateInputType
    _min?: SetlistSongMinAggregateInputType
    _max?: SetlistSongMaxAggregateInputType
  }

  export type SetlistSongGroupByOutputType = {
    id: string
    setlistId: string
    songId: string
    orderIndex: number
    _count: SetlistSongCountAggregateOutputType | null
    _avg: SetlistSongAvgAggregateOutputType | null
    _sum: SetlistSongSumAggregateOutputType | null
    _min: SetlistSongMinAggregateOutputType | null
    _max: SetlistSongMaxAggregateOutputType | null
  }

  type GetSetlistSongGroupByPayload<T extends SetlistSongGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<SetlistSongGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof SetlistSongGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], SetlistSongGroupByOutputType[P]>
            : GetScalarType<T[P], SetlistSongGroupByOutputType[P]>
        }
      >
    >


  export type SetlistSongSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    setlistId?: boolean
    songId?: boolean
    orderIndex?: boolean
    setlist?: boolean | SetlistDefaultArgs<ExtArgs>
    song?: boolean | SongDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["setlistSong"]>

  export type SetlistSongSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    setlistId?: boolean
    songId?: boolean
    orderIndex?: boolean
    setlist?: boolean | SetlistDefaultArgs<ExtArgs>
    song?: boolean | SongDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["setlistSong"]>

  export type SetlistSongSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    setlistId?: boolean
    songId?: boolean
    orderIndex?: boolean
    setlist?: boolean | SetlistDefaultArgs<ExtArgs>
    song?: boolean | SongDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["setlistSong"]>

  export type SetlistSongSelectScalar = {
    id?: boolean
    setlistId?: boolean
    songId?: boolean
    orderIndex?: boolean
  }

  export type SetlistSongOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "setlistId" | "songId" | "orderIndex", ExtArgs["result"]["setlistSong"]>
  export type SetlistSongInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    setlist?: boolean | SetlistDefaultArgs<ExtArgs>
    song?: boolean | SongDefaultArgs<ExtArgs>
  }
  export type SetlistSongIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    setlist?: boolean | SetlistDefaultArgs<ExtArgs>
    song?: boolean | SongDefaultArgs<ExtArgs>
  }
  export type SetlistSongIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    setlist?: boolean | SetlistDefaultArgs<ExtArgs>
    song?: boolean | SongDefaultArgs<ExtArgs>
  }

  export type $SetlistSongPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "SetlistSong"
    objects: {
      setlist: Prisma.$SetlistPayload<ExtArgs>
      song: Prisma.$SongPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      setlistId: string
      songId: string
      orderIndex: number
    }, ExtArgs["result"]["setlistSong"]>
    composites: {}
  }

  type SetlistSongGetPayload<S extends boolean | null | undefined | SetlistSongDefaultArgs> = $Result.GetResult<Prisma.$SetlistSongPayload, S>

  type SetlistSongCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<SetlistSongFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: SetlistSongCountAggregateInputType | true
    }

  export interface SetlistSongDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['SetlistSong'], meta: { name: 'SetlistSong' } }
    /**
     * Find zero or one SetlistSong that matches the filter.
     * @param {SetlistSongFindUniqueArgs} args - Arguments to find a SetlistSong
     * @example
     * // Get one SetlistSong
     * const setlistSong = await prisma.setlistSong.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends SetlistSongFindUniqueArgs>(args: SelectSubset<T, SetlistSongFindUniqueArgs<ExtArgs>>): Prisma__SetlistSongClient<$Result.GetResult<Prisma.$SetlistSongPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one SetlistSong that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {SetlistSongFindUniqueOrThrowArgs} args - Arguments to find a SetlistSong
     * @example
     * // Get one SetlistSong
     * const setlistSong = await prisma.setlistSong.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends SetlistSongFindUniqueOrThrowArgs>(args: SelectSubset<T, SetlistSongFindUniqueOrThrowArgs<ExtArgs>>): Prisma__SetlistSongClient<$Result.GetResult<Prisma.$SetlistSongPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first SetlistSong that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SetlistSongFindFirstArgs} args - Arguments to find a SetlistSong
     * @example
     * // Get one SetlistSong
     * const setlistSong = await prisma.setlistSong.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends SetlistSongFindFirstArgs>(args?: SelectSubset<T, SetlistSongFindFirstArgs<ExtArgs>>): Prisma__SetlistSongClient<$Result.GetResult<Prisma.$SetlistSongPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first SetlistSong that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SetlistSongFindFirstOrThrowArgs} args - Arguments to find a SetlistSong
     * @example
     * // Get one SetlistSong
     * const setlistSong = await prisma.setlistSong.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends SetlistSongFindFirstOrThrowArgs>(args?: SelectSubset<T, SetlistSongFindFirstOrThrowArgs<ExtArgs>>): Prisma__SetlistSongClient<$Result.GetResult<Prisma.$SetlistSongPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more SetlistSongs that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SetlistSongFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all SetlistSongs
     * const setlistSongs = await prisma.setlistSong.findMany()
     * 
     * // Get first 10 SetlistSongs
     * const setlistSongs = await prisma.setlistSong.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const setlistSongWithIdOnly = await prisma.setlistSong.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends SetlistSongFindManyArgs>(args?: SelectSubset<T, SetlistSongFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SetlistSongPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a SetlistSong.
     * @param {SetlistSongCreateArgs} args - Arguments to create a SetlistSong.
     * @example
     * // Create one SetlistSong
     * const SetlistSong = await prisma.setlistSong.create({
     *   data: {
     *     // ... data to create a SetlistSong
     *   }
     * })
     * 
     */
    create<T extends SetlistSongCreateArgs>(args: SelectSubset<T, SetlistSongCreateArgs<ExtArgs>>): Prisma__SetlistSongClient<$Result.GetResult<Prisma.$SetlistSongPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many SetlistSongs.
     * @param {SetlistSongCreateManyArgs} args - Arguments to create many SetlistSongs.
     * @example
     * // Create many SetlistSongs
     * const setlistSong = await prisma.setlistSong.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends SetlistSongCreateManyArgs>(args?: SelectSubset<T, SetlistSongCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many SetlistSongs and returns the data saved in the database.
     * @param {SetlistSongCreateManyAndReturnArgs} args - Arguments to create many SetlistSongs.
     * @example
     * // Create many SetlistSongs
     * const setlistSong = await prisma.setlistSong.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many SetlistSongs and only return the `id`
     * const setlistSongWithIdOnly = await prisma.setlistSong.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends SetlistSongCreateManyAndReturnArgs>(args?: SelectSubset<T, SetlistSongCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SetlistSongPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a SetlistSong.
     * @param {SetlistSongDeleteArgs} args - Arguments to delete one SetlistSong.
     * @example
     * // Delete one SetlistSong
     * const SetlistSong = await prisma.setlistSong.delete({
     *   where: {
     *     // ... filter to delete one SetlistSong
     *   }
     * })
     * 
     */
    delete<T extends SetlistSongDeleteArgs>(args: SelectSubset<T, SetlistSongDeleteArgs<ExtArgs>>): Prisma__SetlistSongClient<$Result.GetResult<Prisma.$SetlistSongPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one SetlistSong.
     * @param {SetlistSongUpdateArgs} args - Arguments to update one SetlistSong.
     * @example
     * // Update one SetlistSong
     * const setlistSong = await prisma.setlistSong.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends SetlistSongUpdateArgs>(args: SelectSubset<T, SetlistSongUpdateArgs<ExtArgs>>): Prisma__SetlistSongClient<$Result.GetResult<Prisma.$SetlistSongPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more SetlistSongs.
     * @param {SetlistSongDeleteManyArgs} args - Arguments to filter SetlistSongs to delete.
     * @example
     * // Delete a few SetlistSongs
     * const { count } = await prisma.setlistSong.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends SetlistSongDeleteManyArgs>(args?: SelectSubset<T, SetlistSongDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more SetlistSongs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SetlistSongUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many SetlistSongs
     * const setlistSong = await prisma.setlistSong.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends SetlistSongUpdateManyArgs>(args: SelectSubset<T, SetlistSongUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more SetlistSongs and returns the data updated in the database.
     * @param {SetlistSongUpdateManyAndReturnArgs} args - Arguments to update many SetlistSongs.
     * @example
     * // Update many SetlistSongs
     * const setlistSong = await prisma.setlistSong.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more SetlistSongs and only return the `id`
     * const setlistSongWithIdOnly = await prisma.setlistSong.updateManyAndReturn({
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
    updateManyAndReturn<T extends SetlistSongUpdateManyAndReturnArgs>(args: SelectSubset<T, SetlistSongUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SetlistSongPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one SetlistSong.
     * @param {SetlistSongUpsertArgs} args - Arguments to update or create a SetlistSong.
     * @example
     * // Update or create a SetlistSong
     * const setlistSong = await prisma.setlistSong.upsert({
     *   create: {
     *     // ... data to create a SetlistSong
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the SetlistSong we want to update
     *   }
     * })
     */
    upsert<T extends SetlistSongUpsertArgs>(args: SelectSubset<T, SetlistSongUpsertArgs<ExtArgs>>): Prisma__SetlistSongClient<$Result.GetResult<Prisma.$SetlistSongPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of SetlistSongs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SetlistSongCountArgs} args - Arguments to filter SetlistSongs to count.
     * @example
     * // Count the number of SetlistSongs
     * const count = await prisma.setlistSong.count({
     *   where: {
     *     // ... the filter for the SetlistSongs we want to count
     *   }
     * })
    **/
    count<T extends SetlistSongCountArgs>(
      args?: Subset<T, SetlistSongCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], SetlistSongCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a SetlistSong.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SetlistSongAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends SetlistSongAggregateArgs>(args: Subset<T, SetlistSongAggregateArgs>): Prisma.PrismaPromise<GetSetlistSongAggregateType<T>>

    /**
     * Group by SetlistSong.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SetlistSongGroupByArgs} args - Group by arguments.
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
      T extends SetlistSongGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: SetlistSongGroupByArgs['orderBy'] }
        : { orderBy?: SetlistSongGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, SetlistSongGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSetlistSongGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the SetlistSong model
   */
  readonly fields: SetlistSongFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for SetlistSong.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__SetlistSongClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    setlist<T extends SetlistDefaultArgs<ExtArgs> = {}>(args?: Subset<T, SetlistDefaultArgs<ExtArgs>>): Prisma__SetlistClient<$Result.GetResult<Prisma.$SetlistPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    song<T extends SongDefaultArgs<ExtArgs> = {}>(args?: Subset<T, SongDefaultArgs<ExtArgs>>): Prisma__SongClient<$Result.GetResult<Prisma.$SongPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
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
   * Fields of the SetlistSong model
   */
  interface SetlistSongFieldRefs {
    readonly id: FieldRef<"SetlistSong", 'String'>
    readonly setlistId: FieldRef<"SetlistSong", 'String'>
    readonly songId: FieldRef<"SetlistSong", 'String'>
    readonly orderIndex: FieldRef<"SetlistSong", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * SetlistSong findUnique
   */
  export type SetlistSongFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SetlistSong
     */
    select?: SetlistSongSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SetlistSong
     */
    omit?: SetlistSongOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SetlistSongInclude<ExtArgs> | null
    /**
     * Filter, which SetlistSong to fetch.
     */
    where: SetlistSongWhereUniqueInput
  }

  /**
   * SetlistSong findUniqueOrThrow
   */
  export type SetlistSongFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SetlistSong
     */
    select?: SetlistSongSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SetlistSong
     */
    omit?: SetlistSongOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SetlistSongInclude<ExtArgs> | null
    /**
     * Filter, which SetlistSong to fetch.
     */
    where: SetlistSongWhereUniqueInput
  }

  /**
   * SetlistSong findFirst
   */
  export type SetlistSongFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SetlistSong
     */
    select?: SetlistSongSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SetlistSong
     */
    omit?: SetlistSongOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SetlistSongInclude<ExtArgs> | null
    /**
     * Filter, which SetlistSong to fetch.
     */
    where?: SetlistSongWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SetlistSongs to fetch.
     */
    orderBy?: SetlistSongOrderByWithRelationInput | SetlistSongOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for SetlistSongs.
     */
    cursor?: SetlistSongWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SetlistSongs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SetlistSongs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of SetlistSongs.
     */
    distinct?: SetlistSongScalarFieldEnum | SetlistSongScalarFieldEnum[]
  }

  /**
   * SetlistSong findFirstOrThrow
   */
  export type SetlistSongFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SetlistSong
     */
    select?: SetlistSongSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SetlistSong
     */
    omit?: SetlistSongOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SetlistSongInclude<ExtArgs> | null
    /**
     * Filter, which SetlistSong to fetch.
     */
    where?: SetlistSongWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SetlistSongs to fetch.
     */
    orderBy?: SetlistSongOrderByWithRelationInput | SetlistSongOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for SetlistSongs.
     */
    cursor?: SetlistSongWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SetlistSongs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SetlistSongs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of SetlistSongs.
     */
    distinct?: SetlistSongScalarFieldEnum | SetlistSongScalarFieldEnum[]
  }

  /**
   * SetlistSong findMany
   */
  export type SetlistSongFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SetlistSong
     */
    select?: SetlistSongSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SetlistSong
     */
    omit?: SetlistSongOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SetlistSongInclude<ExtArgs> | null
    /**
     * Filter, which SetlistSongs to fetch.
     */
    where?: SetlistSongWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SetlistSongs to fetch.
     */
    orderBy?: SetlistSongOrderByWithRelationInput | SetlistSongOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing SetlistSongs.
     */
    cursor?: SetlistSongWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SetlistSongs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SetlistSongs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of SetlistSongs.
     */
    distinct?: SetlistSongScalarFieldEnum | SetlistSongScalarFieldEnum[]
  }

  /**
   * SetlistSong create
   */
  export type SetlistSongCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SetlistSong
     */
    select?: SetlistSongSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SetlistSong
     */
    omit?: SetlistSongOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SetlistSongInclude<ExtArgs> | null
    /**
     * The data needed to create a SetlistSong.
     */
    data: XOR<SetlistSongCreateInput, SetlistSongUncheckedCreateInput>
  }

  /**
   * SetlistSong createMany
   */
  export type SetlistSongCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many SetlistSongs.
     */
    data: SetlistSongCreateManyInput | SetlistSongCreateManyInput[]
  }

  /**
   * SetlistSong createManyAndReturn
   */
  export type SetlistSongCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SetlistSong
     */
    select?: SetlistSongSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the SetlistSong
     */
    omit?: SetlistSongOmit<ExtArgs> | null
    /**
     * The data used to create many SetlistSongs.
     */
    data: SetlistSongCreateManyInput | SetlistSongCreateManyInput[]
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SetlistSongIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * SetlistSong update
   */
  export type SetlistSongUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SetlistSong
     */
    select?: SetlistSongSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SetlistSong
     */
    omit?: SetlistSongOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SetlistSongInclude<ExtArgs> | null
    /**
     * The data needed to update a SetlistSong.
     */
    data: XOR<SetlistSongUpdateInput, SetlistSongUncheckedUpdateInput>
    /**
     * Choose, which SetlistSong to update.
     */
    where: SetlistSongWhereUniqueInput
  }

  /**
   * SetlistSong updateMany
   */
  export type SetlistSongUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update SetlistSongs.
     */
    data: XOR<SetlistSongUpdateManyMutationInput, SetlistSongUncheckedUpdateManyInput>
    /**
     * Filter which SetlistSongs to update
     */
    where?: SetlistSongWhereInput
    /**
     * Limit how many SetlistSongs to update.
     */
    limit?: number
  }

  /**
   * SetlistSong updateManyAndReturn
   */
  export type SetlistSongUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SetlistSong
     */
    select?: SetlistSongSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the SetlistSong
     */
    omit?: SetlistSongOmit<ExtArgs> | null
    /**
     * The data used to update SetlistSongs.
     */
    data: XOR<SetlistSongUpdateManyMutationInput, SetlistSongUncheckedUpdateManyInput>
    /**
     * Filter which SetlistSongs to update
     */
    where?: SetlistSongWhereInput
    /**
     * Limit how many SetlistSongs to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SetlistSongIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * SetlistSong upsert
   */
  export type SetlistSongUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SetlistSong
     */
    select?: SetlistSongSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SetlistSong
     */
    omit?: SetlistSongOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SetlistSongInclude<ExtArgs> | null
    /**
     * The filter to search for the SetlistSong to update in case it exists.
     */
    where: SetlistSongWhereUniqueInput
    /**
     * In case the SetlistSong found by the `where` argument doesn't exist, create a new SetlistSong with this data.
     */
    create: XOR<SetlistSongCreateInput, SetlistSongUncheckedCreateInput>
    /**
     * In case the SetlistSong was found with the provided `where` argument, update it with this data.
     */
    update: XOR<SetlistSongUpdateInput, SetlistSongUncheckedUpdateInput>
  }

  /**
   * SetlistSong delete
   */
  export type SetlistSongDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SetlistSong
     */
    select?: SetlistSongSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SetlistSong
     */
    omit?: SetlistSongOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SetlistSongInclude<ExtArgs> | null
    /**
     * Filter which SetlistSong to delete.
     */
    where: SetlistSongWhereUniqueInput
  }

  /**
   * SetlistSong deleteMany
   */
  export type SetlistSongDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which SetlistSongs to delete
     */
    where?: SetlistSongWhereInput
    /**
     * Limit how many SetlistSongs to delete.
     */
    limit?: number
  }

  /**
   * SetlistSong without action
   */
  export type SetlistSongDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SetlistSong
     */
    select?: SetlistSongSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SetlistSong
     */
    omit?: SetlistSongOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SetlistSongInclude<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const SongScalarFieldEnum: {
    id: 'id',
    title: 'title',
    artist: 'artist',
    originalKey: 'originalKey',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type SongScalarFieldEnum = (typeof SongScalarFieldEnum)[keyof typeof SongScalarFieldEnum]


  export const SectionScalarFieldEnum: {
    id: 'id',
    songId: 'songId',
    type: 'type',
    label: 'label',
    orderIndex: 'orderIndex'
  };

  export type SectionScalarFieldEnum = (typeof SectionScalarFieldEnum)[keyof typeof SectionScalarFieldEnum]


  export const ChordLineScalarFieldEnum: {
    id: 'id',
    sectionId: 'sectionId',
    lineIndex: 'lineIndex',
    text: 'text'
  };

  export type ChordLineScalarFieldEnum = (typeof ChordLineScalarFieldEnum)[keyof typeof ChordLineScalarFieldEnum]


  export const ChordScalarFieldEnum: {
    id: 'id',
    chordLineId: 'chordLineId',
    position: 'position',
    chord: 'chord'
  };

  export type ChordScalarFieldEnum = (typeof ChordScalarFieldEnum)[keyof typeof ChordScalarFieldEnum]


  export const SetlistScalarFieldEnum: {
    id: 'id',
    name: 'name',
    date: 'date',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type SetlistScalarFieldEnum = (typeof SetlistScalarFieldEnum)[keyof typeof SetlistScalarFieldEnum]


  export const SetlistSongScalarFieldEnum: {
    id: 'id',
    setlistId: 'setlistId',
    songId: 'songId',
    orderIndex: 'orderIndex'
  };

  export type SetlistSongScalarFieldEnum = (typeof SetlistSongScalarFieldEnum)[keyof typeof SetlistSongScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    
  /**
   * Deep Input Types
   */


  export type SongWhereInput = {
    AND?: SongWhereInput | SongWhereInput[]
    OR?: SongWhereInput[]
    NOT?: SongWhereInput | SongWhereInput[]
    id?: StringFilter<"Song"> | string
    title?: StringFilter<"Song"> | string
    artist?: StringFilter<"Song"> | string
    originalKey?: StringFilter<"Song"> | string
    createdAt?: DateTimeFilter<"Song"> | Date | string
    updatedAt?: DateTimeFilter<"Song"> | Date | string
    sections?: SectionListRelationFilter
    setlists?: SetlistSongListRelationFilter
  }

  export type SongOrderByWithRelationInput = {
    id?: SortOrder
    title?: SortOrder
    artist?: SortOrder
    originalKey?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    sections?: SectionOrderByRelationAggregateInput
    setlists?: SetlistSongOrderByRelationAggregateInput
  }

  export type SongWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: SongWhereInput | SongWhereInput[]
    OR?: SongWhereInput[]
    NOT?: SongWhereInput | SongWhereInput[]
    title?: StringFilter<"Song"> | string
    artist?: StringFilter<"Song"> | string
    originalKey?: StringFilter<"Song"> | string
    createdAt?: DateTimeFilter<"Song"> | Date | string
    updatedAt?: DateTimeFilter<"Song"> | Date | string
    sections?: SectionListRelationFilter
    setlists?: SetlistSongListRelationFilter
  }, "id">

  export type SongOrderByWithAggregationInput = {
    id?: SortOrder
    title?: SortOrder
    artist?: SortOrder
    originalKey?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: SongCountOrderByAggregateInput
    _max?: SongMaxOrderByAggregateInput
    _min?: SongMinOrderByAggregateInput
  }

  export type SongScalarWhereWithAggregatesInput = {
    AND?: SongScalarWhereWithAggregatesInput | SongScalarWhereWithAggregatesInput[]
    OR?: SongScalarWhereWithAggregatesInput[]
    NOT?: SongScalarWhereWithAggregatesInput | SongScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Song"> | string
    title?: StringWithAggregatesFilter<"Song"> | string
    artist?: StringWithAggregatesFilter<"Song"> | string
    originalKey?: StringWithAggregatesFilter<"Song"> | string
    createdAt?: DateTimeWithAggregatesFilter<"Song"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Song"> | Date | string
  }

  export type SectionWhereInput = {
    AND?: SectionWhereInput | SectionWhereInput[]
    OR?: SectionWhereInput[]
    NOT?: SectionWhereInput | SectionWhereInput[]
    id?: StringFilter<"Section"> | string
    songId?: StringFilter<"Section"> | string
    type?: StringFilter<"Section"> | string
    label?: StringFilter<"Section"> | string
    orderIndex?: IntFilter<"Section"> | number
    song?: XOR<SongScalarRelationFilter, SongWhereInput>
    lines?: ChordLineListRelationFilter
  }

  export type SectionOrderByWithRelationInput = {
    id?: SortOrder
    songId?: SortOrder
    type?: SortOrder
    label?: SortOrder
    orderIndex?: SortOrder
    song?: SongOrderByWithRelationInput
    lines?: ChordLineOrderByRelationAggregateInput
  }

  export type SectionWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: SectionWhereInput | SectionWhereInput[]
    OR?: SectionWhereInput[]
    NOT?: SectionWhereInput | SectionWhereInput[]
    songId?: StringFilter<"Section"> | string
    type?: StringFilter<"Section"> | string
    label?: StringFilter<"Section"> | string
    orderIndex?: IntFilter<"Section"> | number
    song?: XOR<SongScalarRelationFilter, SongWhereInput>
    lines?: ChordLineListRelationFilter
  }, "id">

  export type SectionOrderByWithAggregationInput = {
    id?: SortOrder
    songId?: SortOrder
    type?: SortOrder
    label?: SortOrder
    orderIndex?: SortOrder
    _count?: SectionCountOrderByAggregateInput
    _avg?: SectionAvgOrderByAggregateInput
    _max?: SectionMaxOrderByAggregateInput
    _min?: SectionMinOrderByAggregateInput
    _sum?: SectionSumOrderByAggregateInput
  }

  export type SectionScalarWhereWithAggregatesInput = {
    AND?: SectionScalarWhereWithAggregatesInput | SectionScalarWhereWithAggregatesInput[]
    OR?: SectionScalarWhereWithAggregatesInput[]
    NOT?: SectionScalarWhereWithAggregatesInput | SectionScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Section"> | string
    songId?: StringWithAggregatesFilter<"Section"> | string
    type?: StringWithAggregatesFilter<"Section"> | string
    label?: StringWithAggregatesFilter<"Section"> | string
    orderIndex?: IntWithAggregatesFilter<"Section"> | number
  }

  export type ChordLineWhereInput = {
    AND?: ChordLineWhereInput | ChordLineWhereInput[]
    OR?: ChordLineWhereInput[]
    NOT?: ChordLineWhereInput | ChordLineWhereInput[]
    id?: StringFilter<"ChordLine"> | string
    sectionId?: StringFilter<"ChordLine"> | string
    lineIndex?: IntFilter<"ChordLine"> | number
    text?: StringFilter<"ChordLine"> | string
    section?: XOR<SectionScalarRelationFilter, SectionWhereInput>
    chords?: ChordListRelationFilter
  }

  export type ChordLineOrderByWithRelationInput = {
    id?: SortOrder
    sectionId?: SortOrder
    lineIndex?: SortOrder
    text?: SortOrder
    section?: SectionOrderByWithRelationInput
    chords?: ChordOrderByRelationAggregateInput
  }

  export type ChordLineWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: ChordLineWhereInput | ChordLineWhereInput[]
    OR?: ChordLineWhereInput[]
    NOT?: ChordLineWhereInput | ChordLineWhereInput[]
    sectionId?: StringFilter<"ChordLine"> | string
    lineIndex?: IntFilter<"ChordLine"> | number
    text?: StringFilter<"ChordLine"> | string
    section?: XOR<SectionScalarRelationFilter, SectionWhereInput>
    chords?: ChordListRelationFilter
  }, "id">

  export type ChordLineOrderByWithAggregationInput = {
    id?: SortOrder
    sectionId?: SortOrder
    lineIndex?: SortOrder
    text?: SortOrder
    _count?: ChordLineCountOrderByAggregateInput
    _avg?: ChordLineAvgOrderByAggregateInput
    _max?: ChordLineMaxOrderByAggregateInput
    _min?: ChordLineMinOrderByAggregateInput
    _sum?: ChordLineSumOrderByAggregateInput
  }

  export type ChordLineScalarWhereWithAggregatesInput = {
    AND?: ChordLineScalarWhereWithAggregatesInput | ChordLineScalarWhereWithAggregatesInput[]
    OR?: ChordLineScalarWhereWithAggregatesInput[]
    NOT?: ChordLineScalarWhereWithAggregatesInput | ChordLineScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"ChordLine"> | string
    sectionId?: StringWithAggregatesFilter<"ChordLine"> | string
    lineIndex?: IntWithAggregatesFilter<"ChordLine"> | number
    text?: StringWithAggregatesFilter<"ChordLine"> | string
  }

  export type ChordWhereInput = {
    AND?: ChordWhereInput | ChordWhereInput[]
    OR?: ChordWhereInput[]
    NOT?: ChordWhereInput | ChordWhereInput[]
    id?: StringFilter<"Chord"> | string
    chordLineId?: StringFilter<"Chord"> | string
    position?: IntFilter<"Chord"> | number
    chord?: StringFilter<"Chord"> | string
    chordLine?: XOR<ChordLineScalarRelationFilter, ChordLineWhereInput>
  }

  export type ChordOrderByWithRelationInput = {
    id?: SortOrder
    chordLineId?: SortOrder
    position?: SortOrder
    chord?: SortOrder
    chordLine?: ChordLineOrderByWithRelationInput
  }

  export type ChordWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: ChordWhereInput | ChordWhereInput[]
    OR?: ChordWhereInput[]
    NOT?: ChordWhereInput | ChordWhereInput[]
    chordLineId?: StringFilter<"Chord"> | string
    position?: IntFilter<"Chord"> | number
    chord?: StringFilter<"Chord"> | string
    chordLine?: XOR<ChordLineScalarRelationFilter, ChordLineWhereInput>
  }, "id">

  export type ChordOrderByWithAggregationInput = {
    id?: SortOrder
    chordLineId?: SortOrder
    position?: SortOrder
    chord?: SortOrder
    _count?: ChordCountOrderByAggregateInput
    _avg?: ChordAvgOrderByAggregateInput
    _max?: ChordMaxOrderByAggregateInput
    _min?: ChordMinOrderByAggregateInput
    _sum?: ChordSumOrderByAggregateInput
  }

  export type ChordScalarWhereWithAggregatesInput = {
    AND?: ChordScalarWhereWithAggregatesInput | ChordScalarWhereWithAggregatesInput[]
    OR?: ChordScalarWhereWithAggregatesInput[]
    NOT?: ChordScalarWhereWithAggregatesInput | ChordScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Chord"> | string
    chordLineId?: StringWithAggregatesFilter<"Chord"> | string
    position?: IntWithAggregatesFilter<"Chord"> | number
    chord?: StringWithAggregatesFilter<"Chord"> | string
  }

  export type SetlistWhereInput = {
    AND?: SetlistWhereInput | SetlistWhereInput[]
    OR?: SetlistWhereInput[]
    NOT?: SetlistWhereInput | SetlistWhereInput[]
    id?: StringFilter<"Setlist"> | string
    name?: StringFilter<"Setlist"> | string
    date?: DateTimeFilter<"Setlist"> | Date | string
    createdAt?: DateTimeFilter<"Setlist"> | Date | string
    updatedAt?: DateTimeFilter<"Setlist"> | Date | string
    songs?: SetlistSongListRelationFilter
  }

  export type SetlistOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    date?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    songs?: SetlistSongOrderByRelationAggregateInput
  }

  export type SetlistWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: SetlistWhereInput | SetlistWhereInput[]
    OR?: SetlistWhereInput[]
    NOT?: SetlistWhereInput | SetlistWhereInput[]
    name?: StringFilter<"Setlist"> | string
    date?: DateTimeFilter<"Setlist"> | Date | string
    createdAt?: DateTimeFilter<"Setlist"> | Date | string
    updatedAt?: DateTimeFilter<"Setlist"> | Date | string
    songs?: SetlistSongListRelationFilter
  }, "id">

  export type SetlistOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    date?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: SetlistCountOrderByAggregateInput
    _max?: SetlistMaxOrderByAggregateInput
    _min?: SetlistMinOrderByAggregateInput
  }

  export type SetlistScalarWhereWithAggregatesInput = {
    AND?: SetlistScalarWhereWithAggregatesInput | SetlistScalarWhereWithAggregatesInput[]
    OR?: SetlistScalarWhereWithAggregatesInput[]
    NOT?: SetlistScalarWhereWithAggregatesInput | SetlistScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Setlist"> | string
    name?: StringWithAggregatesFilter<"Setlist"> | string
    date?: DateTimeWithAggregatesFilter<"Setlist"> | Date | string
    createdAt?: DateTimeWithAggregatesFilter<"Setlist"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Setlist"> | Date | string
  }

  export type SetlistSongWhereInput = {
    AND?: SetlistSongWhereInput | SetlistSongWhereInput[]
    OR?: SetlistSongWhereInput[]
    NOT?: SetlistSongWhereInput | SetlistSongWhereInput[]
    id?: StringFilter<"SetlistSong"> | string
    setlistId?: StringFilter<"SetlistSong"> | string
    songId?: StringFilter<"SetlistSong"> | string
    orderIndex?: IntFilter<"SetlistSong"> | number
    setlist?: XOR<SetlistScalarRelationFilter, SetlistWhereInput>
    song?: XOR<SongScalarRelationFilter, SongWhereInput>
  }

  export type SetlistSongOrderByWithRelationInput = {
    id?: SortOrder
    setlistId?: SortOrder
    songId?: SortOrder
    orderIndex?: SortOrder
    setlist?: SetlistOrderByWithRelationInput
    song?: SongOrderByWithRelationInput
  }

  export type SetlistSongWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: SetlistSongWhereInput | SetlistSongWhereInput[]
    OR?: SetlistSongWhereInput[]
    NOT?: SetlistSongWhereInput | SetlistSongWhereInput[]
    setlistId?: StringFilter<"SetlistSong"> | string
    songId?: StringFilter<"SetlistSong"> | string
    orderIndex?: IntFilter<"SetlistSong"> | number
    setlist?: XOR<SetlistScalarRelationFilter, SetlistWhereInput>
    song?: XOR<SongScalarRelationFilter, SongWhereInput>
  }, "id">

  export type SetlistSongOrderByWithAggregationInput = {
    id?: SortOrder
    setlistId?: SortOrder
    songId?: SortOrder
    orderIndex?: SortOrder
    _count?: SetlistSongCountOrderByAggregateInput
    _avg?: SetlistSongAvgOrderByAggregateInput
    _max?: SetlistSongMaxOrderByAggregateInput
    _min?: SetlistSongMinOrderByAggregateInput
    _sum?: SetlistSongSumOrderByAggregateInput
  }

  export type SetlistSongScalarWhereWithAggregatesInput = {
    AND?: SetlistSongScalarWhereWithAggregatesInput | SetlistSongScalarWhereWithAggregatesInput[]
    OR?: SetlistSongScalarWhereWithAggregatesInput[]
    NOT?: SetlistSongScalarWhereWithAggregatesInput | SetlistSongScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"SetlistSong"> | string
    setlistId?: StringWithAggregatesFilter<"SetlistSong"> | string
    songId?: StringWithAggregatesFilter<"SetlistSong"> | string
    orderIndex?: IntWithAggregatesFilter<"SetlistSong"> | number
  }

  export type SongCreateInput = {
    id?: string
    title: string
    artist: string
    originalKey: string
    createdAt?: Date | string
    updatedAt?: Date | string
    sections?: SectionCreateNestedManyWithoutSongInput
    setlists?: SetlistSongCreateNestedManyWithoutSongInput
  }

  export type SongUncheckedCreateInput = {
    id?: string
    title: string
    artist: string
    originalKey: string
    createdAt?: Date | string
    updatedAt?: Date | string
    sections?: SectionUncheckedCreateNestedManyWithoutSongInput
    setlists?: SetlistSongUncheckedCreateNestedManyWithoutSongInput
  }

  export type SongUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    artist?: StringFieldUpdateOperationsInput | string
    originalKey?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    sections?: SectionUpdateManyWithoutSongNestedInput
    setlists?: SetlistSongUpdateManyWithoutSongNestedInput
  }

  export type SongUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    artist?: StringFieldUpdateOperationsInput | string
    originalKey?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    sections?: SectionUncheckedUpdateManyWithoutSongNestedInput
    setlists?: SetlistSongUncheckedUpdateManyWithoutSongNestedInput
  }

  export type SongCreateManyInput = {
    id?: string
    title: string
    artist: string
    originalKey: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type SongUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    artist?: StringFieldUpdateOperationsInput | string
    originalKey?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SongUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    artist?: StringFieldUpdateOperationsInput | string
    originalKey?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SectionCreateInput = {
    id?: string
    type: string
    label: string
    orderIndex: number
    song: SongCreateNestedOneWithoutSectionsInput
    lines?: ChordLineCreateNestedManyWithoutSectionInput
  }

  export type SectionUncheckedCreateInput = {
    id?: string
    songId: string
    type: string
    label: string
    orderIndex: number
    lines?: ChordLineUncheckedCreateNestedManyWithoutSectionInput
  }

  export type SectionUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    label?: StringFieldUpdateOperationsInput | string
    orderIndex?: IntFieldUpdateOperationsInput | number
    song?: SongUpdateOneRequiredWithoutSectionsNestedInput
    lines?: ChordLineUpdateManyWithoutSectionNestedInput
  }

  export type SectionUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    songId?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    label?: StringFieldUpdateOperationsInput | string
    orderIndex?: IntFieldUpdateOperationsInput | number
    lines?: ChordLineUncheckedUpdateManyWithoutSectionNestedInput
  }

  export type SectionCreateManyInput = {
    id?: string
    songId: string
    type: string
    label: string
    orderIndex: number
  }

  export type SectionUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    label?: StringFieldUpdateOperationsInput | string
    orderIndex?: IntFieldUpdateOperationsInput | number
  }

  export type SectionUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    songId?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    label?: StringFieldUpdateOperationsInput | string
    orderIndex?: IntFieldUpdateOperationsInput | number
  }

  export type ChordLineCreateInput = {
    id?: string
    lineIndex: number
    text: string
    section: SectionCreateNestedOneWithoutLinesInput
    chords?: ChordCreateNestedManyWithoutChordLineInput
  }

  export type ChordLineUncheckedCreateInput = {
    id?: string
    sectionId: string
    lineIndex: number
    text: string
    chords?: ChordUncheckedCreateNestedManyWithoutChordLineInput
  }

  export type ChordLineUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    lineIndex?: IntFieldUpdateOperationsInput | number
    text?: StringFieldUpdateOperationsInput | string
    section?: SectionUpdateOneRequiredWithoutLinesNestedInput
    chords?: ChordUpdateManyWithoutChordLineNestedInput
  }

  export type ChordLineUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    sectionId?: StringFieldUpdateOperationsInput | string
    lineIndex?: IntFieldUpdateOperationsInput | number
    text?: StringFieldUpdateOperationsInput | string
    chords?: ChordUncheckedUpdateManyWithoutChordLineNestedInput
  }

  export type ChordLineCreateManyInput = {
    id?: string
    sectionId: string
    lineIndex: number
    text: string
  }

  export type ChordLineUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    lineIndex?: IntFieldUpdateOperationsInput | number
    text?: StringFieldUpdateOperationsInput | string
  }

  export type ChordLineUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    sectionId?: StringFieldUpdateOperationsInput | string
    lineIndex?: IntFieldUpdateOperationsInput | number
    text?: StringFieldUpdateOperationsInput | string
  }

  export type ChordCreateInput = {
    id?: string
    position: number
    chord: string
    chordLine: ChordLineCreateNestedOneWithoutChordsInput
  }

  export type ChordUncheckedCreateInput = {
    id?: string
    chordLineId: string
    position: number
    chord: string
  }

  export type ChordUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    position?: IntFieldUpdateOperationsInput | number
    chord?: StringFieldUpdateOperationsInput | string
    chordLine?: ChordLineUpdateOneRequiredWithoutChordsNestedInput
  }

  export type ChordUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    chordLineId?: StringFieldUpdateOperationsInput | string
    position?: IntFieldUpdateOperationsInput | number
    chord?: StringFieldUpdateOperationsInput | string
  }

  export type ChordCreateManyInput = {
    id?: string
    chordLineId: string
    position: number
    chord: string
  }

  export type ChordUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    position?: IntFieldUpdateOperationsInput | number
    chord?: StringFieldUpdateOperationsInput | string
  }

  export type ChordUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    chordLineId?: StringFieldUpdateOperationsInput | string
    position?: IntFieldUpdateOperationsInput | number
    chord?: StringFieldUpdateOperationsInput | string
  }

  export type SetlistCreateInput = {
    id?: string
    name: string
    date?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
    songs?: SetlistSongCreateNestedManyWithoutSetlistInput
  }

  export type SetlistUncheckedCreateInput = {
    id?: string
    name: string
    date?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
    songs?: SetlistSongUncheckedCreateNestedManyWithoutSetlistInput
  }

  export type SetlistUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    songs?: SetlistSongUpdateManyWithoutSetlistNestedInput
  }

  export type SetlistUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    songs?: SetlistSongUncheckedUpdateManyWithoutSetlistNestedInput
  }

  export type SetlistCreateManyInput = {
    id?: string
    name: string
    date?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type SetlistUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SetlistUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SetlistSongCreateInput = {
    id?: string
    orderIndex: number
    setlist: SetlistCreateNestedOneWithoutSongsInput
    song: SongCreateNestedOneWithoutSetlistsInput
  }

  export type SetlistSongUncheckedCreateInput = {
    id?: string
    setlistId: string
    songId: string
    orderIndex: number
  }

  export type SetlistSongUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    orderIndex?: IntFieldUpdateOperationsInput | number
    setlist?: SetlistUpdateOneRequiredWithoutSongsNestedInput
    song?: SongUpdateOneRequiredWithoutSetlistsNestedInput
  }

  export type SetlistSongUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    setlistId?: StringFieldUpdateOperationsInput | string
    songId?: StringFieldUpdateOperationsInput | string
    orderIndex?: IntFieldUpdateOperationsInput | number
  }

  export type SetlistSongCreateManyInput = {
    id?: string
    setlistId: string
    songId: string
    orderIndex: number
  }

  export type SetlistSongUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    orderIndex?: IntFieldUpdateOperationsInput | number
  }

  export type SetlistSongUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    setlistId?: StringFieldUpdateOperationsInput | string
    songId?: StringFieldUpdateOperationsInput | string
    orderIndex?: IntFieldUpdateOperationsInput | number
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type SectionListRelationFilter = {
    every?: SectionWhereInput
    some?: SectionWhereInput
    none?: SectionWhereInput
  }

  export type SetlistSongListRelationFilter = {
    every?: SetlistSongWhereInput
    some?: SetlistSongWhereInput
    none?: SetlistSongWhereInput
  }

  export type SectionOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type SetlistSongOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type SongCountOrderByAggregateInput = {
    id?: SortOrder
    title?: SortOrder
    artist?: SortOrder
    originalKey?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type SongMaxOrderByAggregateInput = {
    id?: SortOrder
    title?: SortOrder
    artist?: SortOrder
    originalKey?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type SongMinOrderByAggregateInput = {
    id?: SortOrder
    title?: SortOrder
    artist?: SortOrder
    originalKey?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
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

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type SongScalarRelationFilter = {
    is?: SongWhereInput
    isNot?: SongWhereInput
  }

  export type ChordLineListRelationFilter = {
    every?: ChordLineWhereInput
    some?: ChordLineWhereInput
    none?: ChordLineWhereInput
  }

  export type ChordLineOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type SectionCountOrderByAggregateInput = {
    id?: SortOrder
    songId?: SortOrder
    type?: SortOrder
    label?: SortOrder
    orderIndex?: SortOrder
  }

  export type SectionAvgOrderByAggregateInput = {
    orderIndex?: SortOrder
  }

  export type SectionMaxOrderByAggregateInput = {
    id?: SortOrder
    songId?: SortOrder
    type?: SortOrder
    label?: SortOrder
    orderIndex?: SortOrder
  }

  export type SectionMinOrderByAggregateInput = {
    id?: SortOrder
    songId?: SortOrder
    type?: SortOrder
    label?: SortOrder
    orderIndex?: SortOrder
  }

  export type SectionSumOrderByAggregateInput = {
    orderIndex?: SortOrder
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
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

  export type SectionScalarRelationFilter = {
    is?: SectionWhereInput
    isNot?: SectionWhereInput
  }

  export type ChordListRelationFilter = {
    every?: ChordWhereInput
    some?: ChordWhereInput
    none?: ChordWhereInput
  }

  export type ChordOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type ChordLineCountOrderByAggregateInput = {
    id?: SortOrder
    sectionId?: SortOrder
    lineIndex?: SortOrder
    text?: SortOrder
  }

  export type ChordLineAvgOrderByAggregateInput = {
    lineIndex?: SortOrder
  }

  export type ChordLineMaxOrderByAggregateInput = {
    id?: SortOrder
    sectionId?: SortOrder
    lineIndex?: SortOrder
    text?: SortOrder
  }

  export type ChordLineMinOrderByAggregateInput = {
    id?: SortOrder
    sectionId?: SortOrder
    lineIndex?: SortOrder
    text?: SortOrder
  }

  export type ChordLineSumOrderByAggregateInput = {
    lineIndex?: SortOrder
  }

  export type ChordLineScalarRelationFilter = {
    is?: ChordLineWhereInput
    isNot?: ChordLineWhereInput
  }

  export type ChordCountOrderByAggregateInput = {
    id?: SortOrder
    chordLineId?: SortOrder
    position?: SortOrder
    chord?: SortOrder
  }

  export type ChordAvgOrderByAggregateInput = {
    position?: SortOrder
  }

  export type ChordMaxOrderByAggregateInput = {
    id?: SortOrder
    chordLineId?: SortOrder
    position?: SortOrder
    chord?: SortOrder
  }

  export type ChordMinOrderByAggregateInput = {
    id?: SortOrder
    chordLineId?: SortOrder
    position?: SortOrder
    chord?: SortOrder
  }

  export type ChordSumOrderByAggregateInput = {
    position?: SortOrder
  }

  export type SetlistCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    date?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type SetlistMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    date?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type SetlistMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    date?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type SetlistScalarRelationFilter = {
    is?: SetlistWhereInput
    isNot?: SetlistWhereInput
  }

  export type SetlistSongCountOrderByAggregateInput = {
    id?: SortOrder
    setlistId?: SortOrder
    songId?: SortOrder
    orderIndex?: SortOrder
  }

  export type SetlistSongAvgOrderByAggregateInput = {
    orderIndex?: SortOrder
  }

  export type SetlistSongMaxOrderByAggregateInput = {
    id?: SortOrder
    setlistId?: SortOrder
    songId?: SortOrder
    orderIndex?: SortOrder
  }

  export type SetlistSongMinOrderByAggregateInput = {
    id?: SortOrder
    setlistId?: SortOrder
    songId?: SortOrder
    orderIndex?: SortOrder
  }

  export type SetlistSongSumOrderByAggregateInput = {
    orderIndex?: SortOrder
  }

  export type SectionCreateNestedManyWithoutSongInput = {
    create?: XOR<SectionCreateWithoutSongInput, SectionUncheckedCreateWithoutSongInput> | SectionCreateWithoutSongInput[] | SectionUncheckedCreateWithoutSongInput[]
    connectOrCreate?: SectionCreateOrConnectWithoutSongInput | SectionCreateOrConnectWithoutSongInput[]
    createMany?: SectionCreateManySongInputEnvelope
    connect?: SectionWhereUniqueInput | SectionWhereUniqueInput[]
  }

  export type SetlistSongCreateNestedManyWithoutSongInput = {
    create?: XOR<SetlistSongCreateWithoutSongInput, SetlistSongUncheckedCreateWithoutSongInput> | SetlistSongCreateWithoutSongInput[] | SetlistSongUncheckedCreateWithoutSongInput[]
    connectOrCreate?: SetlistSongCreateOrConnectWithoutSongInput | SetlistSongCreateOrConnectWithoutSongInput[]
    createMany?: SetlistSongCreateManySongInputEnvelope
    connect?: SetlistSongWhereUniqueInput | SetlistSongWhereUniqueInput[]
  }

  export type SectionUncheckedCreateNestedManyWithoutSongInput = {
    create?: XOR<SectionCreateWithoutSongInput, SectionUncheckedCreateWithoutSongInput> | SectionCreateWithoutSongInput[] | SectionUncheckedCreateWithoutSongInput[]
    connectOrCreate?: SectionCreateOrConnectWithoutSongInput | SectionCreateOrConnectWithoutSongInput[]
    createMany?: SectionCreateManySongInputEnvelope
    connect?: SectionWhereUniqueInput | SectionWhereUniqueInput[]
  }

  export type SetlistSongUncheckedCreateNestedManyWithoutSongInput = {
    create?: XOR<SetlistSongCreateWithoutSongInput, SetlistSongUncheckedCreateWithoutSongInput> | SetlistSongCreateWithoutSongInput[] | SetlistSongUncheckedCreateWithoutSongInput[]
    connectOrCreate?: SetlistSongCreateOrConnectWithoutSongInput | SetlistSongCreateOrConnectWithoutSongInput[]
    createMany?: SetlistSongCreateManySongInputEnvelope
    connect?: SetlistSongWhereUniqueInput | SetlistSongWhereUniqueInput[]
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type SectionUpdateManyWithoutSongNestedInput = {
    create?: XOR<SectionCreateWithoutSongInput, SectionUncheckedCreateWithoutSongInput> | SectionCreateWithoutSongInput[] | SectionUncheckedCreateWithoutSongInput[]
    connectOrCreate?: SectionCreateOrConnectWithoutSongInput | SectionCreateOrConnectWithoutSongInput[]
    upsert?: SectionUpsertWithWhereUniqueWithoutSongInput | SectionUpsertWithWhereUniqueWithoutSongInput[]
    createMany?: SectionCreateManySongInputEnvelope
    set?: SectionWhereUniqueInput | SectionWhereUniqueInput[]
    disconnect?: SectionWhereUniqueInput | SectionWhereUniqueInput[]
    delete?: SectionWhereUniqueInput | SectionWhereUniqueInput[]
    connect?: SectionWhereUniqueInput | SectionWhereUniqueInput[]
    update?: SectionUpdateWithWhereUniqueWithoutSongInput | SectionUpdateWithWhereUniqueWithoutSongInput[]
    updateMany?: SectionUpdateManyWithWhereWithoutSongInput | SectionUpdateManyWithWhereWithoutSongInput[]
    deleteMany?: SectionScalarWhereInput | SectionScalarWhereInput[]
  }

  export type SetlistSongUpdateManyWithoutSongNestedInput = {
    create?: XOR<SetlistSongCreateWithoutSongInput, SetlistSongUncheckedCreateWithoutSongInput> | SetlistSongCreateWithoutSongInput[] | SetlistSongUncheckedCreateWithoutSongInput[]
    connectOrCreate?: SetlistSongCreateOrConnectWithoutSongInput | SetlistSongCreateOrConnectWithoutSongInput[]
    upsert?: SetlistSongUpsertWithWhereUniqueWithoutSongInput | SetlistSongUpsertWithWhereUniqueWithoutSongInput[]
    createMany?: SetlistSongCreateManySongInputEnvelope
    set?: SetlistSongWhereUniqueInput | SetlistSongWhereUniqueInput[]
    disconnect?: SetlistSongWhereUniqueInput | SetlistSongWhereUniqueInput[]
    delete?: SetlistSongWhereUniqueInput | SetlistSongWhereUniqueInput[]
    connect?: SetlistSongWhereUniqueInput | SetlistSongWhereUniqueInput[]
    update?: SetlistSongUpdateWithWhereUniqueWithoutSongInput | SetlistSongUpdateWithWhereUniqueWithoutSongInput[]
    updateMany?: SetlistSongUpdateManyWithWhereWithoutSongInput | SetlistSongUpdateManyWithWhereWithoutSongInput[]
    deleteMany?: SetlistSongScalarWhereInput | SetlistSongScalarWhereInput[]
  }

  export type SectionUncheckedUpdateManyWithoutSongNestedInput = {
    create?: XOR<SectionCreateWithoutSongInput, SectionUncheckedCreateWithoutSongInput> | SectionCreateWithoutSongInput[] | SectionUncheckedCreateWithoutSongInput[]
    connectOrCreate?: SectionCreateOrConnectWithoutSongInput | SectionCreateOrConnectWithoutSongInput[]
    upsert?: SectionUpsertWithWhereUniqueWithoutSongInput | SectionUpsertWithWhereUniqueWithoutSongInput[]
    createMany?: SectionCreateManySongInputEnvelope
    set?: SectionWhereUniqueInput | SectionWhereUniqueInput[]
    disconnect?: SectionWhereUniqueInput | SectionWhereUniqueInput[]
    delete?: SectionWhereUniqueInput | SectionWhereUniqueInput[]
    connect?: SectionWhereUniqueInput | SectionWhereUniqueInput[]
    update?: SectionUpdateWithWhereUniqueWithoutSongInput | SectionUpdateWithWhereUniqueWithoutSongInput[]
    updateMany?: SectionUpdateManyWithWhereWithoutSongInput | SectionUpdateManyWithWhereWithoutSongInput[]
    deleteMany?: SectionScalarWhereInput | SectionScalarWhereInput[]
  }

  export type SetlistSongUncheckedUpdateManyWithoutSongNestedInput = {
    create?: XOR<SetlistSongCreateWithoutSongInput, SetlistSongUncheckedCreateWithoutSongInput> | SetlistSongCreateWithoutSongInput[] | SetlistSongUncheckedCreateWithoutSongInput[]
    connectOrCreate?: SetlistSongCreateOrConnectWithoutSongInput | SetlistSongCreateOrConnectWithoutSongInput[]
    upsert?: SetlistSongUpsertWithWhereUniqueWithoutSongInput | SetlistSongUpsertWithWhereUniqueWithoutSongInput[]
    createMany?: SetlistSongCreateManySongInputEnvelope
    set?: SetlistSongWhereUniqueInput | SetlistSongWhereUniqueInput[]
    disconnect?: SetlistSongWhereUniqueInput | SetlistSongWhereUniqueInput[]
    delete?: SetlistSongWhereUniqueInput | SetlistSongWhereUniqueInput[]
    connect?: SetlistSongWhereUniqueInput | SetlistSongWhereUniqueInput[]
    update?: SetlistSongUpdateWithWhereUniqueWithoutSongInput | SetlistSongUpdateWithWhereUniqueWithoutSongInput[]
    updateMany?: SetlistSongUpdateManyWithWhereWithoutSongInput | SetlistSongUpdateManyWithWhereWithoutSongInput[]
    deleteMany?: SetlistSongScalarWhereInput | SetlistSongScalarWhereInput[]
  }

  export type SongCreateNestedOneWithoutSectionsInput = {
    create?: XOR<SongCreateWithoutSectionsInput, SongUncheckedCreateWithoutSectionsInput>
    connectOrCreate?: SongCreateOrConnectWithoutSectionsInput
    connect?: SongWhereUniqueInput
  }

  export type ChordLineCreateNestedManyWithoutSectionInput = {
    create?: XOR<ChordLineCreateWithoutSectionInput, ChordLineUncheckedCreateWithoutSectionInput> | ChordLineCreateWithoutSectionInput[] | ChordLineUncheckedCreateWithoutSectionInput[]
    connectOrCreate?: ChordLineCreateOrConnectWithoutSectionInput | ChordLineCreateOrConnectWithoutSectionInput[]
    createMany?: ChordLineCreateManySectionInputEnvelope
    connect?: ChordLineWhereUniqueInput | ChordLineWhereUniqueInput[]
  }

  export type ChordLineUncheckedCreateNestedManyWithoutSectionInput = {
    create?: XOR<ChordLineCreateWithoutSectionInput, ChordLineUncheckedCreateWithoutSectionInput> | ChordLineCreateWithoutSectionInput[] | ChordLineUncheckedCreateWithoutSectionInput[]
    connectOrCreate?: ChordLineCreateOrConnectWithoutSectionInput | ChordLineCreateOrConnectWithoutSectionInput[]
    createMany?: ChordLineCreateManySectionInputEnvelope
    connect?: ChordLineWhereUniqueInput | ChordLineWhereUniqueInput[]
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type SongUpdateOneRequiredWithoutSectionsNestedInput = {
    create?: XOR<SongCreateWithoutSectionsInput, SongUncheckedCreateWithoutSectionsInput>
    connectOrCreate?: SongCreateOrConnectWithoutSectionsInput
    upsert?: SongUpsertWithoutSectionsInput
    connect?: SongWhereUniqueInput
    update?: XOR<XOR<SongUpdateToOneWithWhereWithoutSectionsInput, SongUpdateWithoutSectionsInput>, SongUncheckedUpdateWithoutSectionsInput>
  }

  export type ChordLineUpdateManyWithoutSectionNestedInput = {
    create?: XOR<ChordLineCreateWithoutSectionInput, ChordLineUncheckedCreateWithoutSectionInput> | ChordLineCreateWithoutSectionInput[] | ChordLineUncheckedCreateWithoutSectionInput[]
    connectOrCreate?: ChordLineCreateOrConnectWithoutSectionInput | ChordLineCreateOrConnectWithoutSectionInput[]
    upsert?: ChordLineUpsertWithWhereUniqueWithoutSectionInput | ChordLineUpsertWithWhereUniqueWithoutSectionInput[]
    createMany?: ChordLineCreateManySectionInputEnvelope
    set?: ChordLineWhereUniqueInput | ChordLineWhereUniqueInput[]
    disconnect?: ChordLineWhereUniqueInput | ChordLineWhereUniqueInput[]
    delete?: ChordLineWhereUniqueInput | ChordLineWhereUniqueInput[]
    connect?: ChordLineWhereUniqueInput | ChordLineWhereUniqueInput[]
    update?: ChordLineUpdateWithWhereUniqueWithoutSectionInput | ChordLineUpdateWithWhereUniqueWithoutSectionInput[]
    updateMany?: ChordLineUpdateManyWithWhereWithoutSectionInput | ChordLineUpdateManyWithWhereWithoutSectionInput[]
    deleteMany?: ChordLineScalarWhereInput | ChordLineScalarWhereInput[]
  }

  export type ChordLineUncheckedUpdateManyWithoutSectionNestedInput = {
    create?: XOR<ChordLineCreateWithoutSectionInput, ChordLineUncheckedCreateWithoutSectionInput> | ChordLineCreateWithoutSectionInput[] | ChordLineUncheckedCreateWithoutSectionInput[]
    connectOrCreate?: ChordLineCreateOrConnectWithoutSectionInput | ChordLineCreateOrConnectWithoutSectionInput[]
    upsert?: ChordLineUpsertWithWhereUniqueWithoutSectionInput | ChordLineUpsertWithWhereUniqueWithoutSectionInput[]
    createMany?: ChordLineCreateManySectionInputEnvelope
    set?: ChordLineWhereUniqueInput | ChordLineWhereUniqueInput[]
    disconnect?: ChordLineWhereUniqueInput | ChordLineWhereUniqueInput[]
    delete?: ChordLineWhereUniqueInput | ChordLineWhereUniqueInput[]
    connect?: ChordLineWhereUniqueInput | ChordLineWhereUniqueInput[]
    update?: ChordLineUpdateWithWhereUniqueWithoutSectionInput | ChordLineUpdateWithWhereUniqueWithoutSectionInput[]
    updateMany?: ChordLineUpdateManyWithWhereWithoutSectionInput | ChordLineUpdateManyWithWhereWithoutSectionInput[]
    deleteMany?: ChordLineScalarWhereInput | ChordLineScalarWhereInput[]
  }

  export type SectionCreateNestedOneWithoutLinesInput = {
    create?: XOR<SectionCreateWithoutLinesInput, SectionUncheckedCreateWithoutLinesInput>
    connectOrCreate?: SectionCreateOrConnectWithoutLinesInput
    connect?: SectionWhereUniqueInput
  }

  export type ChordCreateNestedManyWithoutChordLineInput = {
    create?: XOR<ChordCreateWithoutChordLineInput, ChordUncheckedCreateWithoutChordLineInput> | ChordCreateWithoutChordLineInput[] | ChordUncheckedCreateWithoutChordLineInput[]
    connectOrCreate?: ChordCreateOrConnectWithoutChordLineInput | ChordCreateOrConnectWithoutChordLineInput[]
    createMany?: ChordCreateManyChordLineInputEnvelope
    connect?: ChordWhereUniqueInput | ChordWhereUniqueInput[]
  }

  export type ChordUncheckedCreateNestedManyWithoutChordLineInput = {
    create?: XOR<ChordCreateWithoutChordLineInput, ChordUncheckedCreateWithoutChordLineInput> | ChordCreateWithoutChordLineInput[] | ChordUncheckedCreateWithoutChordLineInput[]
    connectOrCreate?: ChordCreateOrConnectWithoutChordLineInput | ChordCreateOrConnectWithoutChordLineInput[]
    createMany?: ChordCreateManyChordLineInputEnvelope
    connect?: ChordWhereUniqueInput | ChordWhereUniqueInput[]
  }

  export type SectionUpdateOneRequiredWithoutLinesNestedInput = {
    create?: XOR<SectionCreateWithoutLinesInput, SectionUncheckedCreateWithoutLinesInput>
    connectOrCreate?: SectionCreateOrConnectWithoutLinesInput
    upsert?: SectionUpsertWithoutLinesInput
    connect?: SectionWhereUniqueInput
    update?: XOR<XOR<SectionUpdateToOneWithWhereWithoutLinesInput, SectionUpdateWithoutLinesInput>, SectionUncheckedUpdateWithoutLinesInput>
  }

  export type ChordUpdateManyWithoutChordLineNestedInput = {
    create?: XOR<ChordCreateWithoutChordLineInput, ChordUncheckedCreateWithoutChordLineInput> | ChordCreateWithoutChordLineInput[] | ChordUncheckedCreateWithoutChordLineInput[]
    connectOrCreate?: ChordCreateOrConnectWithoutChordLineInput | ChordCreateOrConnectWithoutChordLineInput[]
    upsert?: ChordUpsertWithWhereUniqueWithoutChordLineInput | ChordUpsertWithWhereUniqueWithoutChordLineInput[]
    createMany?: ChordCreateManyChordLineInputEnvelope
    set?: ChordWhereUniqueInput | ChordWhereUniqueInput[]
    disconnect?: ChordWhereUniqueInput | ChordWhereUniqueInput[]
    delete?: ChordWhereUniqueInput | ChordWhereUniqueInput[]
    connect?: ChordWhereUniqueInput | ChordWhereUniqueInput[]
    update?: ChordUpdateWithWhereUniqueWithoutChordLineInput | ChordUpdateWithWhereUniqueWithoutChordLineInput[]
    updateMany?: ChordUpdateManyWithWhereWithoutChordLineInput | ChordUpdateManyWithWhereWithoutChordLineInput[]
    deleteMany?: ChordScalarWhereInput | ChordScalarWhereInput[]
  }

  export type ChordUncheckedUpdateManyWithoutChordLineNestedInput = {
    create?: XOR<ChordCreateWithoutChordLineInput, ChordUncheckedCreateWithoutChordLineInput> | ChordCreateWithoutChordLineInput[] | ChordUncheckedCreateWithoutChordLineInput[]
    connectOrCreate?: ChordCreateOrConnectWithoutChordLineInput | ChordCreateOrConnectWithoutChordLineInput[]
    upsert?: ChordUpsertWithWhereUniqueWithoutChordLineInput | ChordUpsertWithWhereUniqueWithoutChordLineInput[]
    createMany?: ChordCreateManyChordLineInputEnvelope
    set?: ChordWhereUniqueInput | ChordWhereUniqueInput[]
    disconnect?: ChordWhereUniqueInput | ChordWhereUniqueInput[]
    delete?: ChordWhereUniqueInput | ChordWhereUniqueInput[]
    connect?: ChordWhereUniqueInput | ChordWhereUniqueInput[]
    update?: ChordUpdateWithWhereUniqueWithoutChordLineInput | ChordUpdateWithWhereUniqueWithoutChordLineInput[]
    updateMany?: ChordUpdateManyWithWhereWithoutChordLineInput | ChordUpdateManyWithWhereWithoutChordLineInput[]
    deleteMany?: ChordScalarWhereInput | ChordScalarWhereInput[]
  }

  export type ChordLineCreateNestedOneWithoutChordsInput = {
    create?: XOR<ChordLineCreateWithoutChordsInput, ChordLineUncheckedCreateWithoutChordsInput>
    connectOrCreate?: ChordLineCreateOrConnectWithoutChordsInput
    connect?: ChordLineWhereUniqueInput
  }

  export type ChordLineUpdateOneRequiredWithoutChordsNestedInput = {
    create?: XOR<ChordLineCreateWithoutChordsInput, ChordLineUncheckedCreateWithoutChordsInput>
    connectOrCreate?: ChordLineCreateOrConnectWithoutChordsInput
    upsert?: ChordLineUpsertWithoutChordsInput
    connect?: ChordLineWhereUniqueInput
    update?: XOR<XOR<ChordLineUpdateToOneWithWhereWithoutChordsInput, ChordLineUpdateWithoutChordsInput>, ChordLineUncheckedUpdateWithoutChordsInput>
  }

  export type SetlistSongCreateNestedManyWithoutSetlistInput = {
    create?: XOR<SetlistSongCreateWithoutSetlistInput, SetlistSongUncheckedCreateWithoutSetlistInput> | SetlistSongCreateWithoutSetlistInput[] | SetlistSongUncheckedCreateWithoutSetlistInput[]
    connectOrCreate?: SetlistSongCreateOrConnectWithoutSetlistInput | SetlistSongCreateOrConnectWithoutSetlistInput[]
    createMany?: SetlistSongCreateManySetlistInputEnvelope
    connect?: SetlistSongWhereUniqueInput | SetlistSongWhereUniqueInput[]
  }

  export type SetlistSongUncheckedCreateNestedManyWithoutSetlistInput = {
    create?: XOR<SetlistSongCreateWithoutSetlistInput, SetlistSongUncheckedCreateWithoutSetlistInput> | SetlistSongCreateWithoutSetlistInput[] | SetlistSongUncheckedCreateWithoutSetlistInput[]
    connectOrCreate?: SetlistSongCreateOrConnectWithoutSetlistInput | SetlistSongCreateOrConnectWithoutSetlistInput[]
    createMany?: SetlistSongCreateManySetlistInputEnvelope
    connect?: SetlistSongWhereUniqueInput | SetlistSongWhereUniqueInput[]
  }

  export type SetlistSongUpdateManyWithoutSetlistNestedInput = {
    create?: XOR<SetlistSongCreateWithoutSetlistInput, SetlistSongUncheckedCreateWithoutSetlistInput> | SetlistSongCreateWithoutSetlistInput[] | SetlistSongUncheckedCreateWithoutSetlistInput[]
    connectOrCreate?: SetlistSongCreateOrConnectWithoutSetlistInput | SetlistSongCreateOrConnectWithoutSetlistInput[]
    upsert?: SetlistSongUpsertWithWhereUniqueWithoutSetlistInput | SetlistSongUpsertWithWhereUniqueWithoutSetlistInput[]
    createMany?: SetlistSongCreateManySetlistInputEnvelope
    set?: SetlistSongWhereUniqueInput | SetlistSongWhereUniqueInput[]
    disconnect?: SetlistSongWhereUniqueInput | SetlistSongWhereUniqueInput[]
    delete?: SetlistSongWhereUniqueInput | SetlistSongWhereUniqueInput[]
    connect?: SetlistSongWhereUniqueInput | SetlistSongWhereUniqueInput[]
    update?: SetlistSongUpdateWithWhereUniqueWithoutSetlistInput | SetlistSongUpdateWithWhereUniqueWithoutSetlistInput[]
    updateMany?: SetlistSongUpdateManyWithWhereWithoutSetlistInput | SetlistSongUpdateManyWithWhereWithoutSetlistInput[]
    deleteMany?: SetlistSongScalarWhereInput | SetlistSongScalarWhereInput[]
  }

  export type SetlistSongUncheckedUpdateManyWithoutSetlistNestedInput = {
    create?: XOR<SetlistSongCreateWithoutSetlistInput, SetlistSongUncheckedCreateWithoutSetlistInput> | SetlistSongCreateWithoutSetlistInput[] | SetlistSongUncheckedCreateWithoutSetlistInput[]
    connectOrCreate?: SetlistSongCreateOrConnectWithoutSetlistInput | SetlistSongCreateOrConnectWithoutSetlistInput[]
    upsert?: SetlistSongUpsertWithWhereUniqueWithoutSetlistInput | SetlistSongUpsertWithWhereUniqueWithoutSetlistInput[]
    createMany?: SetlistSongCreateManySetlistInputEnvelope
    set?: SetlistSongWhereUniqueInput | SetlistSongWhereUniqueInput[]
    disconnect?: SetlistSongWhereUniqueInput | SetlistSongWhereUniqueInput[]
    delete?: SetlistSongWhereUniqueInput | SetlistSongWhereUniqueInput[]
    connect?: SetlistSongWhereUniqueInput | SetlistSongWhereUniqueInput[]
    update?: SetlistSongUpdateWithWhereUniqueWithoutSetlistInput | SetlistSongUpdateWithWhereUniqueWithoutSetlistInput[]
    updateMany?: SetlistSongUpdateManyWithWhereWithoutSetlistInput | SetlistSongUpdateManyWithWhereWithoutSetlistInput[]
    deleteMany?: SetlistSongScalarWhereInput | SetlistSongScalarWhereInput[]
  }

  export type SetlistCreateNestedOneWithoutSongsInput = {
    create?: XOR<SetlistCreateWithoutSongsInput, SetlistUncheckedCreateWithoutSongsInput>
    connectOrCreate?: SetlistCreateOrConnectWithoutSongsInput
    connect?: SetlistWhereUniqueInput
  }

  export type SongCreateNestedOneWithoutSetlistsInput = {
    create?: XOR<SongCreateWithoutSetlistsInput, SongUncheckedCreateWithoutSetlistsInput>
    connectOrCreate?: SongCreateOrConnectWithoutSetlistsInput
    connect?: SongWhereUniqueInput
  }

  export type SetlistUpdateOneRequiredWithoutSongsNestedInput = {
    create?: XOR<SetlistCreateWithoutSongsInput, SetlistUncheckedCreateWithoutSongsInput>
    connectOrCreate?: SetlistCreateOrConnectWithoutSongsInput
    upsert?: SetlistUpsertWithoutSongsInput
    connect?: SetlistWhereUniqueInput
    update?: XOR<XOR<SetlistUpdateToOneWithWhereWithoutSongsInput, SetlistUpdateWithoutSongsInput>, SetlistUncheckedUpdateWithoutSongsInput>
  }

  export type SongUpdateOneRequiredWithoutSetlistsNestedInput = {
    create?: XOR<SongCreateWithoutSetlistsInput, SongUncheckedCreateWithoutSetlistsInput>
    connectOrCreate?: SongCreateOrConnectWithoutSetlistsInput
    upsert?: SongUpsertWithoutSetlistsInput
    connect?: SongWhereUniqueInput
    update?: XOR<XOR<SongUpdateToOneWithWhereWithoutSetlistsInput, SongUpdateWithoutSetlistsInput>, SongUncheckedUpdateWithoutSetlistsInput>
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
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
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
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
    in?: number[]
    notIn?: number[]
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type SectionCreateWithoutSongInput = {
    id?: string
    type: string
    label: string
    orderIndex: number
    lines?: ChordLineCreateNestedManyWithoutSectionInput
  }

  export type SectionUncheckedCreateWithoutSongInput = {
    id?: string
    type: string
    label: string
    orderIndex: number
    lines?: ChordLineUncheckedCreateNestedManyWithoutSectionInput
  }

  export type SectionCreateOrConnectWithoutSongInput = {
    where: SectionWhereUniqueInput
    create: XOR<SectionCreateWithoutSongInput, SectionUncheckedCreateWithoutSongInput>
  }

  export type SectionCreateManySongInputEnvelope = {
    data: SectionCreateManySongInput | SectionCreateManySongInput[]
  }

  export type SetlistSongCreateWithoutSongInput = {
    id?: string
    orderIndex: number
    setlist: SetlistCreateNestedOneWithoutSongsInput
  }

  export type SetlistSongUncheckedCreateWithoutSongInput = {
    id?: string
    setlistId: string
    orderIndex: number
  }

  export type SetlistSongCreateOrConnectWithoutSongInput = {
    where: SetlistSongWhereUniqueInput
    create: XOR<SetlistSongCreateWithoutSongInput, SetlistSongUncheckedCreateWithoutSongInput>
  }

  export type SetlistSongCreateManySongInputEnvelope = {
    data: SetlistSongCreateManySongInput | SetlistSongCreateManySongInput[]
  }

  export type SectionUpsertWithWhereUniqueWithoutSongInput = {
    where: SectionWhereUniqueInput
    update: XOR<SectionUpdateWithoutSongInput, SectionUncheckedUpdateWithoutSongInput>
    create: XOR<SectionCreateWithoutSongInput, SectionUncheckedCreateWithoutSongInput>
  }

  export type SectionUpdateWithWhereUniqueWithoutSongInput = {
    where: SectionWhereUniqueInput
    data: XOR<SectionUpdateWithoutSongInput, SectionUncheckedUpdateWithoutSongInput>
  }

  export type SectionUpdateManyWithWhereWithoutSongInput = {
    where: SectionScalarWhereInput
    data: XOR<SectionUpdateManyMutationInput, SectionUncheckedUpdateManyWithoutSongInput>
  }

  export type SectionScalarWhereInput = {
    AND?: SectionScalarWhereInput | SectionScalarWhereInput[]
    OR?: SectionScalarWhereInput[]
    NOT?: SectionScalarWhereInput | SectionScalarWhereInput[]
    id?: StringFilter<"Section"> | string
    songId?: StringFilter<"Section"> | string
    type?: StringFilter<"Section"> | string
    label?: StringFilter<"Section"> | string
    orderIndex?: IntFilter<"Section"> | number
  }

  export type SetlistSongUpsertWithWhereUniqueWithoutSongInput = {
    where: SetlistSongWhereUniqueInput
    update: XOR<SetlistSongUpdateWithoutSongInput, SetlistSongUncheckedUpdateWithoutSongInput>
    create: XOR<SetlistSongCreateWithoutSongInput, SetlistSongUncheckedCreateWithoutSongInput>
  }

  export type SetlistSongUpdateWithWhereUniqueWithoutSongInput = {
    where: SetlistSongWhereUniqueInput
    data: XOR<SetlistSongUpdateWithoutSongInput, SetlistSongUncheckedUpdateWithoutSongInput>
  }

  export type SetlistSongUpdateManyWithWhereWithoutSongInput = {
    where: SetlistSongScalarWhereInput
    data: XOR<SetlistSongUpdateManyMutationInput, SetlistSongUncheckedUpdateManyWithoutSongInput>
  }

  export type SetlistSongScalarWhereInput = {
    AND?: SetlistSongScalarWhereInput | SetlistSongScalarWhereInput[]
    OR?: SetlistSongScalarWhereInput[]
    NOT?: SetlistSongScalarWhereInput | SetlistSongScalarWhereInput[]
    id?: StringFilter<"SetlistSong"> | string
    setlistId?: StringFilter<"SetlistSong"> | string
    songId?: StringFilter<"SetlistSong"> | string
    orderIndex?: IntFilter<"SetlistSong"> | number
  }

  export type SongCreateWithoutSectionsInput = {
    id?: string
    title: string
    artist: string
    originalKey: string
    createdAt?: Date | string
    updatedAt?: Date | string
    setlists?: SetlistSongCreateNestedManyWithoutSongInput
  }

  export type SongUncheckedCreateWithoutSectionsInput = {
    id?: string
    title: string
    artist: string
    originalKey: string
    createdAt?: Date | string
    updatedAt?: Date | string
    setlists?: SetlistSongUncheckedCreateNestedManyWithoutSongInput
  }

  export type SongCreateOrConnectWithoutSectionsInput = {
    where: SongWhereUniqueInput
    create: XOR<SongCreateWithoutSectionsInput, SongUncheckedCreateWithoutSectionsInput>
  }

  export type ChordLineCreateWithoutSectionInput = {
    id?: string
    lineIndex: number
    text: string
    chords?: ChordCreateNestedManyWithoutChordLineInput
  }

  export type ChordLineUncheckedCreateWithoutSectionInput = {
    id?: string
    lineIndex: number
    text: string
    chords?: ChordUncheckedCreateNestedManyWithoutChordLineInput
  }

  export type ChordLineCreateOrConnectWithoutSectionInput = {
    where: ChordLineWhereUniqueInput
    create: XOR<ChordLineCreateWithoutSectionInput, ChordLineUncheckedCreateWithoutSectionInput>
  }

  export type ChordLineCreateManySectionInputEnvelope = {
    data: ChordLineCreateManySectionInput | ChordLineCreateManySectionInput[]
  }

  export type SongUpsertWithoutSectionsInput = {
    update: XOR<SongUpdateWithoutSectionsInput, SongUncheckedUpdateWithoutSectionsInput>
    create: XOR<SongCreateWithoutSectionsInput, SongUncheckedCreateWithoutSectionsInput>
    where?: SongWhereInput
  }

  export type SongUpdateToOneWithWhereWithoutSectionsInput = {
    where?: SongWhereInput
    data: XOR<SongUpdateWithoutSectionsInput, SongUncheckedUpdateWithoutSectionsInput>
  }

  export type SongUpdateWithoutSectionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    artist?: StringFieldUpdateOperationsInput | string
    originalKey?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    setlists?: SetlistSongUpdateManyWithoutSongNestedInput
  }

  export type SongUncheckedUpdateWithoutSectionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    artist?: StringFieldUpdateOperationsInput | string
    originalKey?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    setlists?: SetlistSongUncheckedUpdateManyWithoutSongNestedInput
  }

  export type ChordLineUpsertWithWhereUniqueWithoutSectionInput = {
    where: ChordLineWhereUniqueInput
    update: XOR<ChordLineUpdateWithoutSectionInput, ChordLineUncheckedUpdateWithoutSectionInput>
    create: XOR<ChordLineCreateWithoutSectionInput, ChordLineUncheckedCreateWithoutSectionInput>
  }

  export type ChordLineUpdateWithWhereUniqueWithoutSectionInput = {
    where: ChordLineWhereUniqueInput
    data: XOR<ChordLineUpdateWithoutSectionInput, ChordLineUncheckedUpdateWithoutSectionInput>
  }

  export type ChordLineUpdateManyWithWhereWithoutSectionInput = {
    where: ChordLineScalarWhereInput
    data: XOR<ChordLineUpdateManyMutationInput, ChordLineUncheckedUpdateManyWithoutSectionInput>
  }

  export type ChordLineScalarWhereInput = {
    AND?: ChordLineScalarWhereInput | ChordLineScalarWhereInput[]
    OR?: ChordLineScalarWhereInput[]
    NOT?: ChordLineScalarWhereInput | ChordLineScalarWhereInput[]
    id?: StringFilter<"ChordLine"> | string
    sectionId?: StringFilter<"ChordLine"> | string
    lineIndex?: IntFilter<"ChordLine"> | number
    text?: StringFilter<"ChordLine"> | string
  }

  export type SectionCreateWithoutLinesInput = {
    id?: string
    type: string
    label: string
    orderIndex: number
    song: SongCreateNestedOneWithoutSectionsInput
  }

  export type SectionUncheckedCreateWithoutLinesInput = {
    id?: string
    songId: string
    type: string
    label: string
    orderIndex: number
  }

  export type SectionCreateOrConnectWithoutLinesInput = {
    where: SectionWhereUniqueInput
    create: XOR<SectionCreateWithoutLinesInput, SectionUncheckedCreateWithoutLinesInput>
  }

  export type ChordCreateWithoutChordLineInput = {
    id?: string
    position: number
    chord: string
  }

  export type ChordUncheckedCreateWithoutChordLineInput = {
    id?: string
    position: number
    chord: string
  }

  export type ChordCreateOrConnectWithoutChordLineInput = {
    where: ChordWhereUniqueInput
    create: XOR<ChordCreateWithoutChordLineInput, ChordUncheckedCreateWithoutChordLineInput>
  }

  export type ChordCreateManyChordLineInputEnvelope = {
    data: ChordCreateManyChordLineInput | ChordCreateManyChordLineInput[]
  }

  export type SectionUpsertWithoutLinesInput = {
    update: XOR<SectionUpdateWithoutLinesInput, SectionUncheckedUpdateWithoutLinesInput>
    create: XOR<SectionCreateWithoutLinesInput, SectionUncheckedCreateWithoutLinesInput>
    where?: SectionWhereInput
  }

  export type SectionUpdateToOneWithWhereWithoutLinesInput = {
    where?: SectionWhereInput
    data: XOR<SectionUpdateWithoutLinesInput, SectionUncheckedUpdateWithoutLinesInput>
  }

  export type SectionUpdateWithoutLinesInput = {
    id?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    label?: StringFieldUpdateOperationsInput | string
    orderIndex?: IntFieldUpdateOperationsInput | number
    song?: SongUpdateOneRequiredWithoutSectionsNestedInput
  }

  export type SectionUncheckedUpdateWithoutLinesInput = {
    id?: StringFieldUpdateOperationsInput | string
    songId?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    label?: StringFieldUpdateOperationsInput | string
    orderIndex?: IntFieldUpdateOperationsInput | number
  }

  export type ChordUpsertWithWhereUniqueWithoutChordLineInput = {
    where: ChordWhereUniqueInput
    update: XOR<ChordUpdateWithoutChordLineInput, ChordUncheckedUpdateWithoutChordLineInput>
    create: XOR<ChordCreateWithoutChordLineInput, ChordUncheckedCreateWithoutChordLineInput>
  }

  export type ChordUpdateWithWhereUniqueWithoutChordLineInput = {
    where: ChordWhereUniqueInput
    data: XOR<ChordUpdateWithoutChordLineInput, ChordUncheckedUpdateWithoutChordLineInput>
  }

  export type ChordUpdateManyWithWhereWithoutChordLineInput = {
    where: ChordScalarWhereInput
    data: XOR<ChordUpdateManyMutationInput, ChordUncheckedUpdateManyWithoutChordLineInput>
  }

  export type ChordScalarWhereInput = {
    AND?: ChordScalarWhereInput | ChordScalarWhereInput[]
    OR?: ChordScalarWhereInput[]
    NOT?: ChordScalarWhereInput | ChordScalarWhereInput[]
    id?: StringFilter<"Chord"> | string
    chordLineId?: StringFilter<"Chord"> | string
    position?: IntFilter<"Chord"> | number
    chord?: StringFilter<"Chord"> | string
  }

  export type ChordLineCreateWithoutChordsInput = {
    id?: string
    lineIndex: number
    text: string
    section: SectionCreateNestedOneWithoutLinesInput
  }

  export type ChordLineUncheckedCreateWithoutChordsInput = {
    id?: string
    sectionId: string
    lineIndex: number
    text: string
  }

  export type ChordLineCreateOrConnectWithoutChordsInput = {
    where: ChordLineWhereUniqueInput
    create: XOR<ChordLineCreateWithoutChordsInput, ChordLineUncheckedCreateWithoutChordsInput>
  }

  export type ChordLineUpsertWithoutChordsInput = {
    update: XOR<ChordLineUpdateWithoutChordsInput, ChordLineUncheckedUpdateWithoutChordsInput>
    create: XOR<ChordLineCreateWithoutChordsInput, ChordLineUncheckedCreateWithoutChordsInput>
    where?: ChordLineWhereInput
  }

  export type ChordLineUpdateToOneWithWhereWithoutChordsInput = {
    where?: ChordLineWhereInput
    data: XOR<ChordLineUpdateWithoutChordsInput, ChordLineUncheckedUpdateWithoutChordsInput>
  }

  export type ChordLineUpdateWithoutChordsInput = {
    id?: StringFieldUpdateOperationsInput | string
    lineIndex?: IntFieldUpdateOperationsInput | number
    text?: StringFieldUpdateOperationsInput | string
    section?: SectionUpdateOneRequiredWithoutLinesNestedInput
  }

  export type ChordLineUncheckedUpdateWithoutChordsInput = {
    id?: StringFieldUpdateOperationsInput | string
    sectionId?: StringFieldUpdateOperationsInput | string
    lineIndex?: IntFieldUpdateOperationsInput | number
    text?: StringFieldUpdateOperationsInput | string
  }

  export type SetlistSongCreateWithoutSetlistInput = {
    id?: string
    orderIndex: number
    song: SongCreateNestedOneWithoutSetlistsInput
  }

  export type SetlistSongUncheckedCreateWithoutSetlistInput = {
    id?: string
    songId: string
    orderIndex: number
  }

  export type SetlistSongCreateOrConnectWithoutSetlistInput = {
    where: SetlistSongWhereUniqueInput
    create: XOR<SetlistSongCreateWithoutSetlistInput, SetlistSongUncheckedCreateWithoutSetlistInput>
  }

  export type SetlistSongCreateManySetlistInputEnvelope = {
    data: SetlistSongCreateManySetlistInput | SetlistSongCreateManySetlistInput[]
  }

  export type SetlistSongUpsertWithWhereUniqueWithoutSetlistInput = {
    where: SetlistSongWhereUniqueInput
    update: XOR<SetlistSongUpdateWithoutSetlistInput, SetlistSongUncheckedUpdateWithoutSetlistInput>
    create: XOR<SetlistSongCreateWithoutSetlistInput, SetlistSongUncheckedCreateWithoutSetlistInput>
  }

  export type SetlistSongUpdateWithWhereUniqueWithoutSetlistInput = {
    where: SetlistSongWhereUniqueInput
    data: XOR<SetlistSongUpdateWithoutSetlistInput, SetlistSongUncheckedUpdateWithoutSetlistInput>
  }

  export type SetlistSongUpdateManyWithWhereWithoutSetlistInput = {
    where: SetlistSongScalarWhereInput
    data: XOR<SetlistSongUpdateManyMutationInput, SetlistSongUncheckedUpdateManyWithoutSetlistInput>
  }

  export type SetlistCreateWithoutSongsInput = {
    id?: string
    name: string
    date?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type SetlistUncheckedCreateWithoutSongsInput = {
    id?: string
    name: string
    date?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type SetlistCreateOrConnectWithoutSongsInput = {
    where: SetlistWhereUniqueInput
    create: XOR<SetlistCreateWithoutSongsInput, SetlistUncheckedCreateWithoutSongsInput>
  }

  export type SongCreateWithoutSetlistsInput = {
    id?: string
    title: string
    artist: string
    originalKey: string
    createdAt?: Date | string
    updatedAt?: Date | string
    sections?: SectionCreateNestedManyWithoutSongInput
  }

  export type SongUncheckedCreateWithoutSetlistsInput = {
    id?: string
    title: string
    artist: string
    originalKey: string
    createdAt?: Date | string
    updatedAt?: Date | string
    sections?: SectionUncheckedCreateNestedManyWithoutSongInput
  }

  export type SongCreateOrConnectWithoutSetlistsInput = {
    where: SongWhereUniqueInput
    create: XOR<SongCreateWithoutSetlistsInput, SongUncheckedCreateWithoutSetlistsInput>
  }

  export type SetlistUpsertWithoutSongsInput = {
    update: XOR<SetlistUpdateWithoutSongsInput, SetlistUncheckedUpdateWithoutSongsInput>
    create: XOR<SetlistCreateWithoutSongsInput, SetlistUncheckedCreateWithoutSongsInput>
    where?: SetlistWhereInput
  }

  export type SetlistUpdateToOneWithWhereWithoutSongsInput = {
    where?: SetlistWhereInput
    data: XOR<SetlistUpdateWithoutSongsInput, SetlistUncheckedUpdateWithoutSongsInput>
  }

  export type SetlistUpdateWithoutSongsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SetlistUncheckedUpdateWithoutSongsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SongUpsertWithoutSetlistsInput = {
    update: XOR<SongUpdateWithoutSetlistsInput, SongUncheckedUpdateWithoutSetlistsInput>
    create: XOR<SongCreateWithoutSetlistsInput, SongUncheckedCreateWithoutSetlistsInput>
    where?: SongWhereInput
  }

  export type SongUpdateToOneWithWhereWithoutSetlistsInput = {
    where?: SongWhereInput
    data: XOR<SongUpdateWithoutSetlistsInput, SongUncheckedUpdateWithoutSetlistsInput>
  }

  export type SongUpdateWithoutSetlistsInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    artist?: StringFieldUpdateOperationsInput | string
    originalKey?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    sections?: SectionUpdateManyWithoutSongNestedInput
  }

  export type SongUncheckedUpdateWithoutSetlistsInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    artist?: StringFieldUpdateOperationsInput | string
    originalKey?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    sections?: SectionUncheckedUpdateManyWithoutSongNestedInput
  }

  export type SectionCreateManySongInput = {
    id?: string
    type: string
    label: string
    orderIndex: number
  }

  export type SetlistSongCreateManySongInput = {
    id?: string
    setlistId: string
    orderIndex: number
  }

  export type SectionUpdateWithoutSongInput = {
    id?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    label?: StringFieldUpdateOperationsInput | string
    orderIndex?: IntFieldUpdateOperationsInput | number
    lines?: ChordLineUpdateManyWithoutSectionNestedInput
  }

  export type SectionUncheckedUpdateWithoutSongInput = {
    id?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    label?: StringFieldUpdateOperationsInput | string
    orderIndex?: IntFieldUpdateOperationsInput | number
    lines?: ChordLineUncheckedUpdateManyWithoutSectionNestedInput
  }

  export type SectionUncheckedUpdateManyWithoutSongInput = {
    id?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    label?: StringFieldUpdateOperationsInput | string
    orderIndex?: IntFieldUpdateOperationsInput | number
  }

  export type SetlistSongUpdateWithoutSongInput = {
    id?: StringFieldUpdateOperationsInput | string
    orderIndex?: IntFieldUpdateOperationsInput | number
    setlist?: SetlistUpdateOneRequiredWithoutSongsNestedInput
  }

  export type SetlistSongUncheckedUpdateWithoutSongInput = {
    id?: StringFieldUpdateOperationsInput | string
    setlistId?: StringFieldUpdateOperationsInput | string
    orderIndex?: IntFieldUpdateOperationsInput | number
  }

  export type SetlistSongUncheckedUpdateManyWithoutSongInput = {
    id?: StringFieldUpdateOperationsInput | string
    setlistId?: StringFieldUpdateOperationsInput | string
    orderIndex?: IntFieldUpdateOperationsInput | number
  }

  export type ChordLineCreateManySectionInput = {
    id?: string
    lineIndex: number
    text: string
  }

  export type ChordLineUpdateWithoutSectionInput = {
    id?: StringFieldUpdateOperationsInput | string
    lineIndex?: IntFieldUpdateOperationsInput | number
    text?: StringFieldUpdateOperationsInput | string
    chords?: ChordUpdateManyWithoutChordLineNestedInput
  }

  export type ChordLineUncheckedUpdateWithoutSectionInput = {
    id?: StringFieldUpdateOperationsInput | string
    lineIndex?: IntFieldUpdateOperationsInput | number
    text?: StringFieldUpdateOperationsInput | string
    chords?: ChordUncheckedUpdateManyWithoutChordLineNestedInput
  }

  export type ChordLineUncheckedUpdateManyWithoutSectionInput = {
    id?: StringFieldUpdateOperationsInput | string
    lineIndex?: IntFieldUpdateOperationsInput | number
    text?: StringFieldUpdateOperationsInput | string
  }

  export type ChordCreateManyChordLineInput = {
    id?: string
    position: number
    chord: string
  }

  export type ChordUpdateWithoutChordLineInput = {
    id?: StringFieldUpdateOperationsInput | string
    position?: IntFieldUpdateOperationsInput | number
    chord?: StringFieldUpdateOperationsInput | string
  }

  export type ChordUncheckedUpdateWithoutChordLineInput = {
    id?: StringFieldUpdateOperationsInput | string
    position?: IntFieldUpdateOperationsInput | number
    chord?: StringFieldUpdateOperationsInput | string
  }

  export type ChordUncheckedUpdateManyWithoutChordLineInput = {
    id?: StringFieldUpdateOperationsInput | string
    position?: IntFieldUpdateOperationsInput | number
    chord?: StringFieldUpdateOperationsInput | string
  }

  export type SetlistSongCreateManySetlistInput = {
    id?: string
    songId: string
    orderIndex: number
  }

  export type SetlistSongUpdateWithoutSetlistInput = {
    id?: StringFieldUpdateOperationsInput | string
    orderIndex?: IntFieldUpdateOperationsInput | number
    song?: SongUpdateOneRequiredWithoutSetlistsNestedInput
  }

  export type SetlistSongUncheckedUpdateWithoutSetlistInput = {
    id?: StringFieldUpdateOperationsInput | string
    songId?: StringFieldUpdateOperationsInput | string
    orderIndex?: IntFieldUpdateOperationsInput | number
  }

  export type SetlistSongUncheckedUpdateManyWithoutSetlistInput = {
    id?: StringFieldUpdateOperationsInput | string
    songId?: StringFieldUpdateOperationsInput | string
    orderIndex?: IntFieldUpdateOperationsInput | number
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