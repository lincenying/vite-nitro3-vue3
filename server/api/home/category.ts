import { defineEventHandler, setCookie } from 'h3'
import { listCategories } from '~server/services/product.service'
import { success } from '~server/utils/response'

export default defineEventHandler(async (event) => {
    setCookie(event, 'category', `${Date.now()}`, { maxAge: 60 * 60 * 24 * 7 })
    return success(listCategories())
})
