import type { Integer, Key } from './NumbersTransition.enums';
import type { NumbersTransitionTheme } from './NumbersTransition.styles';
import type {
  Assert,
  At,
  Drop,
  First,
  Fn,
  Last,
  Mutable,
  Nullable,
  Optional,
  OrArray,
  OrFn,
  OrReadOnly,
  ReactElement,
  ReactNode,
  Slice,
  Take,
  Tuple,
  Zip,
} from './NumbersTransition.types';

declare global {
  interface NumberConstructor {
    subtract(first: number, second: number): number;
    sum(first: number, second: number): number;
  }

  interface BigInt {
    readonly digit: number;
  }

  interface String {
    readonly number: number;
    capitalize(): string;
    capitalize<T extends string>(this: T): Capitalize<T>;
    partition(index: number): [string, string];
    take(size: number): string;
  }

  interface Object {
    bind<T>(this: T): T;
    callOrGet<T extends unknown[], U>(this: OrFn<T, U>, ...args: T): U;
    callOrGet<T extends unknown[], U extends unknown[], V>(this: OrFn<T, V>, ...args: T | U): V;
    clone<T>(this: T): Mutable<T>;
    keys(): string[];
    map<T, U>(this: Record<string, T>, mapper: Fn<[[string, T]], [string, U]>): Record<string, U>;
    matches<T, U extends T>(this: T, predicate: unknown): this is U;
    pipe<T, U = T>(this: T, mapper: Fn<[T], U>): U;
    pipeEach<T, U extends unknown[]>(this: T, ...mappers: { [I in keyof U]: Fn<[At<[T, ...U], I>], U[I]> }): Last<U>;
    values<T>(this: Record<string, T>): T[];
    values<T, U extends T[]>(this: Record<string, T>): U;
  }

  interface ArrayConstructor {
    first<T extends unknown[]>(array: T): First<T>;
    isArray<T>(arg: OrArray<T>): arg is T[];
    isArray<T, U extends OrReadOnly<unknown[]>>(arg: T | U): arg is T extends OrReadOnly<unknown[]> ? T | U : U;
    range(size: number): number[];
    toArray<T>(value: OrArray<T>): T[];
  }

  interface Array<T> {
    readonly depth: number;
    readonly self: this;
    all(): boolean;
    any(): boolean;
    append(element: T): T[];
    append<U>(element: U): T extends U ? U[] : never;
    at(index: number): Optional<T>;
    at<U extends number>(index: U): At<this, U>;
    collapse(): string;
    equals<U extends T>(array: U[]): boolean;
    filterEach(...predicates: Fn<[T, number, T[]], unknown>[]): T[];
    findMap<U>(mapper: Fn<[T, number, T[]], Optional<U>>): Optional<U>;
    findMap<U>(mapper: Fn<[T, number, T[]], Optional<U>>, fallback: U): U;
    first(): First<this>;
    insert(index: number, value: T): T[];
    intersects(array: T[]): boolean;
    last(): Last<this>;
    map<U>(callback: Fn<[T, number, T[]], U>, thisArg?: unknown): { [I in keyof this]: U };
    map<U, V extends number | U[]>(callback: Fn<[T, number, T[]], U>, thisArg?: unknown): V extends number ? Tuple<U, V> : V;
    mapEach(...mappers: Fn<[T, number, T[]], T>[]): T[];
    mapEach<U>(...mappers: [Fn<[T, number, T[]], U>, ...Fn<[U, number, U[]], U>[]]): U[];
    mapEach<U extends unknown[], V extends { [I in keyof U]: U[I][] } = { [I in keyof U]: U[I][] }>(
      ...mappers: { [I in keyof U]: Fn<[Assert<At<[this, ...V], I>, unknown[]>[number], number, At<[this, ...V], I>], U[I]> }
    ): Last<V>;
    mapEach<
      U extends unknown[],
      V extends number | { [I in keyof U]: U[I][] },
      W extends { [I in keyof U]: U[I][] } = { [I in keyof U]: V extends number ? Tuple<U[I], V> : U[I][] },
    >(
      ...mappers: { [I in keyof U]: Fn<[Assert<At<[this, ...W], I>, unknown[]>[number], number, At<[this, ...W], I>], U[I]> }
    ): Last<W>;
    pipe<U>(mapper: Fn<[this], U>): U;
    pipeEach<U extends unknown[]>(...mappers: { [I in keyof U]: Fn<[At<[this, ...U], I>], U[I]> }): Last<U>;
    reduce<U = T>(callback: Fn<[U, U, number, U[]], U>): T extends U ? U : never;
    reduce<U extends unknown[], V extends number | U>(callback: Fn<[U, T, number, T[]], U>, initial: U): V extends number ? Tuple<U[number], V> : V;
    slice(start?: number, end?: number): T[];
    slice<U extends number = Integer.Zero>(start: U): Slice<[...this], U, this[Key.Length]>;
    slice<U extends number = Integer.Zero, V extends number = this[Key.Length]>(start: U, end: V): Slice<[...this], U, V>;
    slice<U extends number = Integer.Zero, V extends number = this[Key.Length], W = Slice<[...this], U, V>>(start: U, end: V): Slice<[...this], U, V> extends W ? W : never;
    when(predicate: unknown): T[];
    zip<U extends unknown[]>(...array: U): Zip<this, U>;
    zip<U extends this, V extends unknown[]>(...array: V): Zip<U, V>;
  }

  interface ReadonlyArray<T> {
    readonly depth: number;
    map<U>(callback: Fn<[T, number, readonly T[]], U>, thisArg?: unknown): { -readonly [I in keyof this]: U };
    map<U, V extends number | U[]>(callback: Fn<[T, number, readonly T[]], U>, thisArg?: unknown): V extends number ? Tuple<U, V> : V;
  }

  interface FunctionConstructor {
    call<T extends Fn<any[], unknown>>(callback: T, ...args: Parameters<T>): ReturnType<T>;
  }

  interface Function {
    bindArgs<T extends Fn<any[], unknown>, U extends number>(this: T, ...args: Take<Parameters<T>, U>): Fn<Drop<Parameters<T>, U>, ReturnType<T>>;
    bindWhen<T extends Fn<any[], unknown>>(this: T, condition: OrFn<Parameters<T>, unknown>): Fn<Parameters<T>, Optional<ReturnType<T>>>;
    callWhen<T extends Fn<any[], unknown>>(this: T, condition: OrFn<Parameters<T>, unknown>, ...args: Parameters<T>): Optional<ReturnType<T>>;
    invokeWhen<T extends Fn<any[], unknown>>(this: T, condition: OrFn<Parameters<T>, unknown>, ...args: Parameters<T>): void;
    splitArgs<T extends Fn<any[], unknown>, U extends number>(this: T, index: U): Fn<Take<Parameters<T>, U>, Fn<Drop<Parameters<T>, U>, ReturnType<T>>>;
  }

  interface Math {
    roundTo(value: number, precision: number): number;
  }

  interface HTMLElement {
    readonly boundingClientRect: DOMRect;
    readonly computedStyle: CSSStyleDeclaration;
  }

  interface CSSStyleDeclaration {
    readonly transformProperty: string;
  }
}

declare module 'styled-components' {
  export interface DefaultTheme extends NumbersTransitionTheme {}

  export interface ThemeProviderProps {
    children?: ReactNode;
    theme: OrFn<[Partial<DefaultTheme>], Partial<DefaultTheme>>;
  }

  export function ThemeProvider(props: ThemeProviderProps): Nullable<ReactElement>;
}
