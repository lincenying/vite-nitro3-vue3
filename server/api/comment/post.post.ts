import { defineEventHandler, readBody } from 'h3'
import { createComment, normalizeCommentType } from '~server/services/comment.service'
import { fail, success } from '~server/utils/response'

interface ICommentPostBody {
    comment_type?: string
    comment_id?: string | number
    user?: string
    content?: string
}

export default defineEventHandler(async (event) => {
    const body = (await readBody<ICommentPostBody>(event)) ?? {}
    const contentType = typeof body.comment_type === 'string' ? normalizeCommentType(body.comment_type) : null
    const contentId = Number(body.comment_id)
    const user = typeof body.user === 'string' ? body.user.trim() : ''
    const content = typeof body.content === 'string' ? body.content.trim() : ''

    if (!contentType) {
        return fail(400, '无效的评论类型')
    }
    if (!Number.isInteger(contentId) || contentId <= 0) {
        return fail(400, '无效的内容 ID')
    }
    if (!user) {
        return fail(400, '请输入昵称')
    }
    if (!content) {
        return fail(400, '请输入评论内容')
    }

    createComment({
        contentType,
        contentId,
        user,
        content,
    })
    return success(null)
})
