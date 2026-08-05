import { defineEventHandler } from 'h3'
import { listCaseRecommend } from '~server/services/case.service'
import { success } from '~server/utils/response'

export default defineEventHandler(async () => {
    return success(listCaseRecommend())
})
