import { count, desc, eq } from 'drizzle-orm'
import { useSqlite3Drizzle } from '~server/db/client'
import { mapArticleRow } from '~server/db/maps'
import { articles } from '~server/db/schema'
import { buildPageMeta, parsePageQuery } from '~server/utils/pagination'

/**
 * 分页查询文章列表
 */
export function listArticles(query: { page?: number, pageSize?: number }) {
    const db = useSqlite3Drizzle()
    const { page, pageSize, offset } = parsePageQuery(query)

    const rows = db.select().from(articles).orderBy(desc(articles.id)).limit(pageSize).offset(offset).all()
    const data = rows.map(mapArticleRow)
    const [{ total }] = db.select({ total: count() }).from(articles).all()

    return {
        list: data,
        ...buildPageMeta(total, page, pageSize, offset),
    }
}

/**
 * 按 ID 查询文章详情
 */
export function getArticleById(id: number) {
    const db = useSqlite3Drizzle()
    const row = db.select().from(articles).where(eq(articles.id, id)).get()
    return row ? mapArticleRow(row) : null
}

/**
 * 侧栏推荐文章（按浏览量）
 */
export function listArticleRecommend(limit = 4) {
    const db = useSqlite3Drizzle()
    return db
        .select({
            id: articles.id,
            date: articles.date,
            title: articles.title,
        })
        .from(articles)
        .orderBy(desc(articles.views))
        .limit(limit)
        .all()
        .map(row => ({
            id: row.id,
            date: row.date ?? '',
            title: row.title ?? '',
        }))
}

/**
 * 相关推荐文章（按浏览量）
 */
export function listArticleRelated(limit = 10) {
    const db = useSqlite3Drizzle()
    return db
        .select()
        .from(articles)
        .orderBy(desc(articles.views))
        .limit(limit)
        .all()
        .map(mapArticleRow)
}
