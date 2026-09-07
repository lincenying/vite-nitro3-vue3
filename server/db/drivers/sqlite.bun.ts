/// <reference path="./sqlite.bun.d.ts" />

import type { Database } from 'bun:sqlite'
import type { BunSQLiteDatabase } from 'drizzle-orm/bun-sqlite'
import { mkdirSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { Database as BunDatabase } from 'bun:sqlite'
import { drizzle } from 'drizzle-orm/bun-sqlite'

/** 与 nitro.config `database.default.options.path` 保持一致 */
const SQLITE_DB_PATH = resolve(process.cwd(), '.data/db.sqlite3')

let nativeClient: Database | undefined

/**
 * 获取 bun:sqlite 同步客户端
 */
export function getSqliteNativeClient(): Database {
    if (!nativeClient) {
        mkdirSync(dirname(SQLITE_DB_PATH), { recursive: true })
        nativeClient = new BunDatabase(SQLITE_DB_PATH, { create: true })
    }
    return nativeClient
}

export function drizzleForSqlite<TSchema extends Record<string, unknown>>(
    client: unknown,
    config: { schema: TSchema },
): BunSQLiteDatabase<TSchema> {
    return drizzle(client as never, config)
}
