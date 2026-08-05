import type { ListPageType } from '~server/types'
import { defineEventHandler, getQuery } from 'h3'
import { listComments, normalizeCommentType } from '~server/services/comment.service'
import { parsePageQuery } from '~server/utils/pagination'
import { fail, success } from '~server/utils/response'

export default defineEventHandler(async (event) => {
    const query = getQuery<ListPageType & { id?: string, type?: string }>(event)
    const { page, pageSize } = parsePageQuery(query, 10)
    const contentId = Number(query.id)
    const contentType = typeof query.type === 'string' ? normalizeCommentType(query.type) : null

    if (!Number.isInteger(contentId) || contentId <= 0) {
        return fail(400, '无效的内容 ID')
    }
    if (!contentType) {
        return fail(400, '无效的评论类型')
    }

    return success(listComments({
        page,
        pageSize,
        contentId,
        contentType,
    }))
})
