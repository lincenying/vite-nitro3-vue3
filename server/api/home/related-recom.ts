import { defineEventHandler, getQuery } from 'h3'
import { listProductRelated } from '~server/services/product.service'
import { success } from '~server/utils/response'

export default defineEventHandler(async (event) => {
    const { categoryId } = getQuery<{ categoryId?: string }>(event)
    const parsed = categoryId ? Number(categoryId) : undefined
    const id = parsed && Number.isInteger(parsed) && parsed > 0 ? parsed : undefined
    return success(listProductRelated(id))
})
