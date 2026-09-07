/**
 * Bun 运行时内置模块类型（仅 Bun preset 使用）
 */
declare module 'bun:sqlite' {
    export interface DatabaseOptions {
        readonly?: boolean
        create?: boolean
        safeIntegers?: boolean
        strict?: boolean
    }

    export interface Changes {
        changes: number
        lastInsertRowid: number | bigint
    }

    export class Database {
        constructor(path: string, options?: DatabaseOptions)
        close(): void
        prepare(query: string): Statement
        run(query: string, ...params: unknown[]): Changes
        exec(query: string): void
    }

    export interface Statement {
        all: (...params: unknown[]) => unknown[]
        get: (...params: unknown[]) => unknown
        run: (...params: unknown[]) => Changes
    }
}
