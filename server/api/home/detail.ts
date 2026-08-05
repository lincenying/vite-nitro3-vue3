import { defineEventHandler, getQuery } from 'h3'
import { getProductDetail } from '~server/services/product.service'
import { fail, success } from '~server/utils/response'

export default defineEventHandler(async (event) => {
    const { id } = getQuery<{ id?: string }>(event)
    const productId = Number(id)
    if (!Number.isInteger(productId) || productId <= 0) {
        return fail(400, '无效的产品 ID')
    }
    const data = getProductDetail(productId)
    if (!data) {
        return fail(404, '产品不存在')
    }
    return success(data)
})
