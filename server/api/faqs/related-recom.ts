import { defineEventHandler } from 'h3'
import { listFaqRelated } from '~server/services/faq.service'
import { success } from '~server/utils/response'

export default defineEventHandler(async () => {
    return success(listFaqRelated())
})
