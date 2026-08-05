import { defineEventHandler, getQuery } from 'h3'
import { getNewsDetail } from '~server/services/news.service'
import { fail, success } from '~server/utils/response'

export default defineEventHandler(async (event) => {
    const { id } = getQuery<{ id?: string }>(event)
    const newsId = Number(id)
    if (!Number.isInteger(newsId) || newsId <= 0) {
        return fail(400, '无效的新闻 ID')
    }
    const data = getNewsDetail(newsId)
    if (!data) {
        return fail(404, '新闻不存在')
    }
    return success(data)
})
