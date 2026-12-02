import type { Article } from '~server/types'
import { UTC2Date } from '@lincy/utils'
import { eq } from 'drizzle-orm'
import { defineEventHandler, readBody } from 'h3'

import { useSqlite3Drizzle } from '~server/db/client'
import { articles } from '~server/db/schema'
import { fail, success } from '~server/utils/response'

export default defineEventHandler(async (event) => {
    const body = (await readBody<Partial<Article>>(event)) ?? {}
    const id = Number(body.id)
    const title = typeof body.title === 'string' ? body.title.trim() : ''
    const content = typeof body.content === 'string' ? body.content.trim() : ''
    const category = typeof body.category === 'string' ? body.category.trim() : ''

    if (!Number.isInteger(id) || id <= 0) {
        return fail(400, 'ID不能为空')
    }
    if (!title || !content || !category) {
        return fail(400, '请填写标题、内容、分类')
    }

    const db = useSqlite3Drizzle()
    const date = UTC2Date('', 'yyyy-mm-dd hh:ii:ss')
    const run = db.update(articles).set({
        title,
        content,
        category,
        date,
    }).where(eq(articles.id, id)).run()

    return success({
        success: run.changes > 0,
        changes: run.changes,
    })
})
