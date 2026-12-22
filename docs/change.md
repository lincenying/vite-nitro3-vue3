## 2026-12-22 15:14:36

### 补上文章和 FAQ 详情页的侧栏推荐请求

- 文章详情 `asyncData` 增加 `articleStore.getRecommend`
- FAQ 详情 `asyncData` 增加 `faqsStore.getRecommend`

**Commit:** fix: 补请求文章和 FAQ 详情页侧栏推荐

---

## 2026-12-22 14:53:32

### 将 Nitro storage 配置迁移为 kv

- `nitro.config.ts` 把已弃用的 `storage` 改为 `kv`
- `/api/fsdb` 改为从 `nitro/kv` 导入 `useKV`

**Commit:** fix: 将 Nitro storage 配置迁移为 kv

---

## 2026-12-22 14:45:04

### 用 overrides 替换已弃用的 peerDependencyRules

- 删除 `pnpm-workspace.yaml` 中的 `peerDependencyRules.ignoreMissing`
- 改为 `overrides` 的 `"sass:peer": "-"`，去掉依赖声明的 `sass` 对等依赖

**Commit:** chore: 用 overrides 替换已弃用的 peerDependencyRules

---

## 2026-12-02 16:13:00

### 优化评论查询、产品标签解析与文章接口

- 评论列表改为一次查出全部子评论，避免按父评论逐条查询
- 产品标签 JSON 解析失败时返回空数组；标签筛选转义 LIKE 通配符
- 文章推荐改为读取数据库，相关推荐下沉到 article service
- 文章新增/编辑对空请求体做校验，并统一用 success/fail 返回

**Commit:** refactor: 优化评论查询与文章、产品接口的健壮性

---

## 2026-12-02 16:02:40

### 替换已弃用的 defineNitroConfig

- `nitro.config.ts` 改为从 `nitro` 导入 `defineConfig`，替代已弃用的 `defineNitroConfig`

**Commit:** refactor: 使用 defineConfig 替代已弃用的 defineNitroConfig

---

## 2026-09-07 14:47:25

### 修复 Bun SQLite 驱动 TypeScript 类型缺失

- 新增 `server/db/drivers/sqlite.bun.d.ts`，为 `bun:sqlite` 提供模块声明
- 将 `sqlite.bun.ts` 重新纳入 `tsconfig.server.json` 类型检查范围

**Commit:** fix: 补充 bun:sqlite 模块类型声明

---

## 2026-09-07 14:40:38

### 修复开发环境 Drizzle 初始化 SQLite 失败

- db0 0.4.1 的 `getInstance()` 返回 Promise，与 Drizzle better-sqlite3 同步驱动不兼容
- 在 `#sqlite-drizzle` 驱动中新增 `getSqliteNativeClient()`，直接打开 `.data/db.sqlite3`
- `useSqlite3Drizzle()` 改为使用原生同步客户端，避免 `this.client.prepare is not a function`

**Commit:** fix: 修复 db0 异步 getInstance 导致 Drizzle 初始化失败

---

## 2026-09-07 14:32:14

### 移除 Nitro v3 已废弃的 prepare 脚本

- 删除 `package.json` 中 `prepare: nitro prepare`（Nitro v3 CLI 不再提供 `prepare` 命令）
- 清理 `tsconfig` 中已废弃的 `#imports` / `.nitro/types` 路径配置（v3 已移除 auto-imports）

**Commit:** fix: 移除 Nitro v3 不支持的 prepare 生命周期脚本

---

## 2026-08-05 22:36:00

### 按真实查询路径补齐 SQLite 索引

- `schema.ts`：`auth_users.name` 唯一索引；内容表 `(category_id, views)`；评论表 `(content_type, content_id, parent_id)` 与 `parent_id`
- `init.ts`：启动时 `CREATE INDEX IF NOT EXISTS`，表未迁移时安全跳过

**Commit:** perf: 为登录、相关推荐与评论查询补齐复合索引

---

## 2026-08-05 17:14:23

### 修复评论相关 TypeScript 类型错误

- `comment/post.post.ts`：对 `readBody` 可能返回 `undefined` 做空对象兜底
- `comment.service.ts`：将前端 `article` 映射为库内 `articles`，并补充 `articles` 别名

**Commit:** fix: 修复评论接口 body 与 contentType 的 TS 类型错误

---

## 2026-08-05 15:59:53

### 迁移真实 DB API，替换 home/news/cases/faqs/comment Mock

- 扩展 `server/db/schema.ts`：新增 categories / products / news / cases / faqs / comments 表定义，同步 users 表为迁移后结构
- 新增 content/product/news/case/faq/comment services，基于 Drizzle 读取已迁移数据
- 将 `/api/home|news|cases|faqs|comment` Mock 接口替换为真实数据库查询
- 新增 `utils/response.ts`，扩展 `pagination.ts` 的 `buildPageResult`
- 评论类型兼容前端 `cases`/`faqs` 与库内 `case`/`faq`；`/api/comment/post` 加入鉴权白名单
- 同步 `db/init.ts` users DDL 与 `sqlite3/user/add` 插入逻辑
- 删除 `create-mock-list-handler` / `mock-related-recom` 工具

**Commit:** feat: 将内容类 Mock API 替换为真实数据库接口

---

## 2026-07-09 11:42:45

### 修复 TypeScript 6 baseUrl 弃用报错

- 从 `tsconfig.app.json`、`tsconfig.server.json` 移除已弃用的 `baseUrl`（值为 `.` 时可直接删除，`paths` 仍相对配置文件目录解析）

**Commit:** fix: 移除 tsconfig 中已弃用的 baseUrl 配置

---

## 2026-07-08 13:58:00

### 修复开发环境 Nitro 503 不可用错误

- `fetch.ts` 在开发环境 SSR 阶段对 HTTP 503 自动重试（最多 5 次），缓解 Nitro Vite 环境启动竞态导致的 `Vite environment "nitro" is unavailable` 报错

**Commit:** fix: 开发环境 SSR 请求对 Nitro 503 自动重试

---

## 2026-06-17 10:42:02

### 修复 tsconfig.server.json TypeScript 6 rootDir 报错

- 在 `tsconfig.server.json` 中显式设置 `rootDir: "."`，满足 TS 6 对 `outDir` 与源文件目录的明确要求

**Commit:** fix: 修复 tsconfig.server.json 缺少 rootDir 的 TS 6 报错

---

## 2026-06-11 16:44:35

### 修复登录时 auth_users 表不存在

- 新增 `server/db/init.ts`：自动建表并在无用户时写入默认账号
- 新增 `server/plugins/db-init.ts`：服务启动时执行数据库初始化
- `loginUser` 增加兜底初始化，避免首次登录失败
- `/api/sqlite3/init` 改为调用统一的 `ensureSqlite3Database({ reset: true })`

**Commit:** fix: 修复登录时 auth_users 表未初始化报错

---

## 2026-06-11 16:26:47

### 修复 TypeScript 类型报错

- tsconfig 添加 `ignoreDeprecations: 6.0` 消除 baseUrl 弃用警告
- `fetch.ts` 使用 `VITE_APP_ENV` 替代不存在的 `import.meta.env.DEV`
- `createContentStore` 修复 reactive 泛型赋值、`getRecommend` 可选调用问题
- 服务端补充 h3 工具函数显式导入（`createError`、`getCookie`）
- `parsePageQuery` 接受 `Partial<ListPageType>` 参数
- `signAuthToken` 修正 JWT 载荷类型定义
- 移除 `cases.vue` 未使用的 `_useAsyncData` 调试代码

**Commit:** fix: 修复前后端 TypeScript 类型报错

---

## 2026-06-11 12:00:00

### 全面优化改造

**P0 Bug 修复**

- 修复 `use-product-store` 详情接口错误（`/home/detail`）
- 修复 `fetch.ts` 错误响应返回 `null` 的问题
- 移除 `App.vue` 开发环境隐藏整页、无效 keep-alive
- 修复 `sqlite/detail` 重复查询

**构建配置**

- 移除无效的 `terserOptions`，启用 Rollup 代码分割
- `vite-plugin-inspect` 仅开发环境启用

**安全加固**

- 实现 JWT + HttpOnly Cookie 鉴权体系
- 新增 `auth_users` 表与登录/登出/用户信息接口
- 保护 init/upload/写操作端点
- 生产环境返回真实 HTTP 状态码
- 请求日志脱敏；详情页 `v-html` 经 DOMPurify 消毒

**架构优化**

- 新增 `src/api/` 请求层与 `createContentStore` 工厂
- 后端 Service 分层（article/archive/user）
- Mock API 与分页逻辑去重
- 废弃 `server/api/sqlite/*` 旧栈
- 移除 alova、vue-query、elysia、mitt 冗余依赖

**组件与工具**

- 抽取 `ContentDetailSkeleton` / `ContentDetailContent` 组件
- 合并 `scrollToElement` 滚动工具
- 统一事件系统为 `useEventBus`

**其他**

- 新增 `drizzle.config.ts` 与 `db:push` 脚本
- 整理双 Nitro 配置
- 更新 README 文档

```
feat: 全栈模板全面优化与安全加固
```
