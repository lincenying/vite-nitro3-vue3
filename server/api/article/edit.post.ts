import type { Article, InsertSucces } from '~server/types'
import { UTC2Date } from '@lincy/utils'
import { eq } from 'drizzle-orm'
import { defineEventHandler, HTTPError, readBody } from 'h3'

import { useSqlite3Drizzle } from '~server/db/client'
import { articles } from '~server/db/schema'

export default defineEventHandler(async (event) => {
    const db = useSqlite3Drizzle()

    const body = await readBody<Article>(event)

    const { id, title, content, category } = body!

    const date = UTC2Date('', 'yyyy-mm-dd hh:ii:ss')

    if (!id) {
        return new HTTPError({
            status: 400,
            statusMessage: 'ID不能为空',
            data: { field: 'id' },
        })
    }

    if (!title || !content || !category) {
        return new HTTPError({
            status: 400,
            statusMessage: '请填写标题、内容、分类',
            data: { field: 'title, content, category' },
        })
    }

    const run = db.update(articles).set({
        title,
        content,
        category,
        date,
    }).where(eq(articles.id, Number(id))).run()

    const data: InsertSucces = {
        success: run.changes > 0,
        lastInsertRowid: Number(run.lastInsertRowid),
        changes: run.changes,
    }

    return {
        code: 200,
        message: 'API is working!',
        data,
    }
})
