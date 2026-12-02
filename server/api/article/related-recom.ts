import { defineEventHandler } from 'h3'
import { listArticleRelated } from '~server/services/article.service'
import { success } from '~server/utils/response'

export default defineEventHandler(() => {
    return success(listArticleRelated())
})
