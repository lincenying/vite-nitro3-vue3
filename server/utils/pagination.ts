import type { ListPageType } from '~server/types'

export interface IPageMeta {
    total: number
    currPage: number
    pageSize: number
    hasNext: number
    hasprev: number
    totalPage: number
}

/**
 * 计算分页偏移量
 */
export function getOffset(page: number, pageSize: number): number {
    return (page - 1) * pageSize
}

/**
 * 解析分页查询参数
 */
export function parsePageQuery(query: Partial<ListPageType>, defaultPageSize = 12) {
    const page = Number(query.page) > 0 ? Number(query.page) : 1
    const pageSize = Number(query.pageSize) > 0 ? Number(query.pageSize) : defaultPageSize
    const offset = getOffset(page, pageSize)
    return { page, pageSize, offset }
}

/**
 * 构建分页元数据（兼容旧 sqlite3 字段 hasprev）
 */
export function buildPageMeta(total: number, page: number, pageSize: number, offset: number): IPageMeta {
    return {
        total,
        currPage: page,
        pageSize,
        hasNext: total > offset + pageSize ? 1 : 0,
        hasprev: page > 1 ? 1 : 0,
        totalPage: Math.ceil(total / pageSize),
    }
}

/**
 * 构造前端约定的分页结果（home/news/cases/faqs/comment）
 */
export function buildPageResult<T>(options: {
    list: T[]
    total: number
    page: number
    pageSize: number
    extra?: Record<string, number>
}) {
    const { list, total, page, pageSize, extra } = options
    const offset = getOffset(page, pageSize)
    return {
        list,
        total,
        pageSize,
        currPage: page,
        totalPage: Math.ceil(total / pageSize),
        hasPrev: page > 1 ? 1 : 0,
        hasNext: total > offset + pageSize ? 1 : 0,
        ...extra,
    }
}
