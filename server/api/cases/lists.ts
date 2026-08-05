import type { ListPageType } from '~server/types'
import { defineEventHandler, getQuery } from 'h3'
import { listCases } from '~server/services/case.service'
import { parsePageQuery } from '~server/utils/pagination'
import { success } from '~server/utils/response'

export default defineEventHandler(async (event) => {
    const query = getQuery<ListPageType>(event)
    const { page, pageSize } = parsePageQuery(query)
    return success(listCases(page, pageSize))
})
