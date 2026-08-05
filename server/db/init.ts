import { count, sql } from 'drizzle-orm'
import { useSqlite3Drizzle } from '~server/db/client'
import { authUsers } from '~server/db/schema'
import { seedAuthUsers } from '~server/services/user.service'

const createAuthUsersTable = sql.raw(`
    CREATE TABLE IF NOT EXISTS auth_users (
        "id" INTEGER PRIMARY KEY AUTOINCREMENT,
        "name" VARCHAR(50) NOT NULL,
        "password_hash" VARCHAR(100) NOT NULL,
        "nickName" VARCHAR(50),
        "role" VARCHAR(50),
        "is_admin" INTEGER DEFAULT 0
    )`)

const createUsersTable = sql.raw(`
    CREATE TABLE IF NOT EXISTS users (
        "id" INTEGER PRIMARY KEY AUTOINCREMENT,
        "name" TEXT NOT NULL UNIQUE,
        "password" TEXT NOT NULL DEFAULT '',
        "nick_name" TEXT NOT NULL DEFAULT '',
        "role" TEXT NOT NULL DEFAULT '',
        "is_admin" INTEGER NOT NULL DEFAULT 0,
        "token" TEXT NOT NULL DEFAULT '',
        "userid" TEXT,
        "first_name" TEXT,
        "last_name" TEXT,
        "email" TEXT
    )`)

const createArticleTable = sql.raw(`
    CREATE TABLE IF NOT EXISTS article (
        "id" INTEGER PRIMARY KEY AUTOINCREMENT,
        "title" VARCHAR(100),
        "content" TEXT,
        "author" VARCHAR(20),
        "category" VARCHAR(20),
        "views" INTEGER,
        "date" VARCHAR(20)
    )`)

/** 按真实查询路径补齐索引（IF NOT EXISTS，兼容已迁移库） */
const ensureIndexes = [
    sql.raw('CREATE UNIQUE INDEX IF NOT EXISTS auth_users_name_uidx ON auth_users ("name")'),
    sql.raw('CREATE INDEX IF NOT EXISTS articles_views_idx ON articles ("views")'),
    sql.raw('CREATE INDEX IF NOT EXISTS products_category_views_idx ON products ("category_id", "views")'),
    sql.raw('CREATE INDEX IF NOT EXISTS news_category_views_idx ON news ("category_id", "views")'),
    sql.raw('CREATE INDEX IF NOT EXISTS cases_category_views_idx ON cases ("category_id", "views")'),
    sql.raw('CREATE INDEX IF NOT EXISTS faqs_category_views_idx ON faqs ("category_id", "views")'),
    sql.raw('CREATE INDEX IF NOT EXISTS comments_content_parent_idx ON comments ("content_type", "content_id", "parent_id")'),
    sql.raw('CREATE INDEX IF NOT EXISTS comments_parent_id_idx ON comments ("parent_id")'),
]

let initialized = false

/**
 * 安全执行 DDL：表不存在时跳过对应索引，避免启动失败
 */
function runSafe(db: ReturnType<typeof useSqlite3Drizzle>, statement: ReturnType<typeof sql.raw>) {
    try {
        db.run(statement)
    }
    catch {
        // 表尚未迁移到当前库时忽略
    }
}

/**
 * 确保 sqlite3 主库表结构存在，并在无用户时写入默认账号
 */
export function ensureSqlite3Database(options?: { reset?: boolean }) {
    if (initialized && !options?.reset) {
        return
    }

    const db = useSqlite3Drizzle()

    if (options?.reset) {
        const resetStatements = [
            sql.raw('DROP TABLE IF EXISTS auth_users'),
            createAuthUsersTable,
            sql.raw('DROP TABLE IF EXISTS users'),
            createUsersTable,
            sql.raw('DROP TABLE IF EXISTS article'),
            createArticleTable,
        ]
        for (const statement of resetStatements) {
            db.run(statement)
        }
        for (const statement of ensureIndexes) {
            runSafe(db, statement)
        }
        seedAuthUsers()
        initialized = true
        return
    }

    db.run(createAuthUsersTable)
    db.run(createUsersTable)
    db.run(createArticleTable)
    for (const statement of ensureIndexes) {
        runSafe(db, statement)
    }

    const [{ total }] = db.select({ total: count() }).from(authUsers).all()
    if (total === 0) {
        seedAuthUsers()
    }

    initialized = true
}
