import type { InferSelectModel } from 'drizzle-orm'
import { index, integer, sqliteTable, text, uniqueIndex } from 'drizzle-orm/sqlite-core'

/** 用户表（演示用户 + 迁移后字段） */
export const users = sqliteTable('users', {
    id: integer('id').primaryKey({ autoIncrement: true }),
    name: text('name').notNull().unique(),
    password: text('password').notNull().default(''),
    nickName: text('nick_name').notNull().default(''),
    role: text('role').notNull().default(''),
    isAdmin: integer('is_admin').notNull().default(0),
    token: text('token').notNull().default(''),
    userid: text('userid'),
    firstName: text('first_name'),
    lastName: text('last_name'),
    email: text('email'),
})

/** 登录鉴权用户表 */
export const authUsers = sqliteTable('auth_users', {
    id: integer('id').primaryKey({ autoIncrement: true }),
    name: text('name').notNull(),
    passwordHash: text('password_hash').notNull(),
    nickName: text('nickName'),
    role: text('role'),
    isAdmin: integer('is_admin').default(0),
}, table => [
    uniqueIndex('auth_users_name_uidx').on(table.name),
])

export const articles = sqliteTable('articles', {
    id: integer('id').primaryKey({ autoIncrement: true }),
    title: text('title'),
    content: text('content'),
    author: text('author'),
    category: text('category'),
    views: integer('views'),
    date: text('date'),
}, table => [
    index('articles_views_idx').on(table.views),
])

export const archive = sqliteTable('archive', {
    c_id: integer('c_id').primaryKey({ autoIncrement: true }),
    c_title: text('c_title'),
    c_intro: text('c_intro'),
    c_content: text('c_content'),
    c_cateid: integer('c_cateid'),
    c_allcateid: text('c_allcateid'),
    c_group: integer('c_group'),
    c_type: integer('c_type'),
    c_pass: text('c_pass'),
    c_img: text('c_img'),
    c_down: text('c_down'),
    c_free: text('c_free'),
    c_cb: integer('c_cb'),
    c_view: integer('c_view'),
    c_posttime: text('c_posttime'),
    c_lasttime: text('c_lasttime'),
    c_user: text('c_user'),
    c_userid: integer('c_userid'),
    c_isshow: integer('c_isshow'),
    c_istop: integer('c_istop'),
    c_iscatetop: integer('c_iscatetop'),
    c_favnum: integer('c_favnum'),
    c_upnum: integer('c_upnum'),
    c_downnum: integer('c_downnum'),
    c_disk: text('c_disk'),
    c_buynum: integer('c_buynum'),
    c_errnum: integer('c_errnum'),
    c_last: text('c_last'),
    c_spider: integer('c_spider'),
})

/** 产品分类表 */
export const categories = sqliteTable('categories', {
    id: integer('id').primaryKey({ autoIncrement: true }),
    title: text('title').notNull(),
})

/** 产品（home）表 */
export const products = sqliteTable('products', {
    id: integer('id').primaryKey({ autoIncrement: true }),
    title: text('title').notNull(),
    author: text('author').notNull(),
    date: text('date').notNull(),
    category: text('category').notNull(),
    categoryId: integer('category_id').notNull().references(() => categories.id),
    intro: text('intro').notNull(),
    content: text('content').notNull(),
    imgUrl: text('img_url').notNull(),
    views: integer('views').notNull().default(0),
    tags: text('tags').notNull().default('[]'),
}, table => [
    index('products_category_views_idx').on(table.categoryId, table.views),
])

/** 新闻表 */
export const news = sqliteTable('news', {
    id: integer('id').primaryKey({ autoIncrement: true }),
    title: text('title').notNull(),
    author: text('author').notNull(),
    date: text('date').notNull(),
    category: text('category').notNull(),
    categoryId: integer('category_id').notNull().default(0),
    intro: text('intro').notNull(),
    content: text('content').notNull(),
    imgUrl: text('img_url').notNull(),
    views: integer('views').notNull().default(0),
}, table => [
    index('news_category_views_idx').on(table.categoryId, table.views),
])

/** 案例表 */
export const cases = sqliteTable('cases', {
    id: integer('id').primaryKey({ autoIncrement: true }),
    title: text('title').notNull(),
    author: text('author').notNull(),
    date: text('date').notNull(),
    category: text('category').notNull(),
    categoryId: integer('category_id').notNull().default(0),
    intro: text('intro').notNull(),
    content: text('content').notNull(),
    imgUrl: text('img_url').notNull(),
    views: integer('views').notNull().default(0),
}, table => [
    index('cases_category_views_idx').on(table.categoryId, table.views),
])

/** FAQ 表 */
export const faqs = sqliteTable('faqs', {
    id: integer('id').primaryKey({ autoIncrement: true }),
    title: text('title').notNull(),
    author: text('author').notNull(),
    date: text('date').notNull(),
    category: text('category').notNull(),
    categoryId: integer('category_id').notNull().default(0),
    intro: text('intro').notNull(),
    content: text('content').notNull(),
    imgUrl: text('img_url').notNull(),
    views: integer('views').notNull().default(0),
}, table => [
    index('faqs_category_views_idx').on(table.categoryId, table.views),
])

/** 评论内容类型（库内存储） */
export type CommentContentType = 'product' | 'case' | 'news' | 'faq' | 'articles'

/** 评论表（多态关联） */
export const comments = sqliteTable('comments', {
    id: integer('id').primaryKey({ autoIncrement: true }),
    contentType: text('content_type').notNull().$type<CommentContentType>(),
    contentId: integer('content_id').notNull(),
    parentId: integer('parent_id'),
    userName: text('user_name').notNull(),
    avatar: text('avatar').notNull(),
    date: text('date').notNull(),
    body: text('body').notNull(),
}, table => [
    index('comments_content_parent_idx').on(table.contentType, table.contentId, table.parentId),
    index('comments_parent_id_idx').on(table.parentId),
])

export type UserRow = InferSelectModel<typeof users>
export type ArticleRow = InferSelectModel<typeof articles>
export type AuthUserRow = InferSelectModel<typeof authUsers>
export type ArchiveRow = InferSelectModel<typeof archive>
export type CategoryRow = InferSelectModel<typeof categories>
export type ProductRow = InferSelectModel<typeof products>
export type NewsRow = InferSelectModel<typeof news>
export type CaseRow = InferSelectModel<typeof cases>
export type FaqRow = InferSelectModel<typeof faqs>
export type CommentRow = InferSelectModel<typeof comments>
