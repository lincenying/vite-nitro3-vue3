import type { Article } from '~server/types'
import { UTC2Date } from '@lincy/utils'
import { eq } from 'drizzle-orm'
import { defineEventHandler, readBody } from 'h3'

import { useSqlite3Drizzle } from '~server/db/client'
import { mapArticleRow } from '~server/db/maps'
import { articles } from '~server/db/schema'
import { fail, success } from '~server/utils/response'

export default defineEventHandler(async (event) => {
    const body = (await readBody<Partial<Article>>(event)) ?? {}
    const title = typeof body.title === 'string' ? body.title.trim() : ''
    const content = typeof body.content === 'string' ? body.content.trim() : ''
    const category = typeof body.category === 'string' ? body.category.trim() : ''

    if (!title || !content || !category) {
        return fail(400, '请填写标题、内容、分类')
    }

    const db = useSqlite3Drizzle()
    const date = UTC2Date('', 'yyyy-mm-dd hh:ii:ss')
    const run = db.insert(articles).values({
        title,
        content,
        author: '央视网',
        category,
        views: 0,
        date,
    }).run()

    const row = db.select().from(articles).where(eq(articles.id, Number(run.lastInsertRowid))).get()
    return success(row ? mapArticleRow(row) : null)
})
