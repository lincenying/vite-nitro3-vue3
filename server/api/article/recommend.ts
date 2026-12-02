import { defineEventHandler } from 'h3'
import { listArticleRecommend } from '~server/services/article.service'
import { success } from '~server/utils/response'

export default defineEventHandler(() => {
    return success(listArticleRecommend())
})
