import { defineEventHandler, getQuery } from 'h3'
import { getCaseDetail } from '~server/services/case.service'
import { fail, success } from '~server/utils/response'

export default defineEventHandler(async (event) => {
    const { id } = getQuery<{ id?: string }>(event)
    const caseId = Number(id)
    if (!Number.isInteger(caseId) || caseId <= 0) {
        return fail(400, '无效的案例 ID')
    }
    const data = getCaseDetail(caseId)
    if (!data) {
        return fail(404, '案例不存在')
    }
    return success(data)
})
