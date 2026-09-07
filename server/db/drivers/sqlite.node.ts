import type { Database } from 'better-sqlite3'
import type { BetterSQLite3Database } from 'drizzle-orm/better-sqlite3'
import { mkdirSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import BetterSqlite3 from 'better-sqlite3'
import { drizzle } from 'drizzle-orm/better-sqlite3'

/** 与 nitro.config `database.default.options.path` 保持一致 */
const SQLITE_DB_PATH = resolve(process.cwd(), '.data/db.sqlite3')

let nativeClient: Database | undefined

/**
 * 获取 better-sqlite3 同步客户端（Drizzle 驱动要求同步 API，不能直接使用 db0 异步 getInstance）
 */
export function getSqliteNativeClient(): Database {
    if (!nativeClient) {
        mkdirSync(dirname(SQLITE_DB_PATH), { recursive: true })
        nativeClient = new BetterSqlite3(SQLITE_DB_PATH)
    }
    return nativeClient
}

export function drizzleForSqlite<TSchema extends Record<string, unknown>>(
    client: unknown,
    config: { schema: TSchema },
): BetterSQLite3Database<TSchema> {
    return drizzle(client as never, config)
}
