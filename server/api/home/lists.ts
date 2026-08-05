import type { ListPageType } from '~server/types'
import { defineEventHandler, getQuery, setCookie } from 'h3'
import { listProducts } from '~server/services/product.service'
import { parsePageQuery } from '~server/utils/pagination'
import { success } from '~server/utils/response'

export default defineEventHandler(async (event) => {
    const query = getQuery<ListPageType & { tag?: string }>(event)
    const { page, pageSize } = parsePageQuery(query)
    const category = typeof query.category === 'string' ? query.category : undefined
    const tag = typeof query.tag === 'string' ? query.tag : undefined
    const data = listProducts(page, pageSize, category, tag)
    setCookie(event, 'productlist', `${Date.now()},${Date.now()}`, { maxAge: 60 * 60 * 24 * 7 })
    return success(data)
})
