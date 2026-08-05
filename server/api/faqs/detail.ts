import { defineEventHandler, getQuery } from 'h3'
import { getFaqDetail } from '~server/services/faq.service'
import { fail, success } from '~server/utils/response'

export default defineEventHandler(async (event) => {
    const { id } = getQuery<{ id?: string }>(event)
    const faqId = Number(id)
    if (!Number.isInteger(faqId) || faqId <= 0) {
        return fail(400, '无效的 FAQ ID')
    }
    const data = getFaqDetail(faqId)
    if (!data) {
        return fail(404, 'FAQ 不存在')
    }
    return success(data)
})
