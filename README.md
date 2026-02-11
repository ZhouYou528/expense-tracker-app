# Expense Tracker

支出追踪与资产统计 Web App（Next.js + PostgreSQL + Google 登录 + Gemini AI）。

## 数据库（免费 PostgreSQL）

使用 **免费 PostgreSQL**，在以下任选一家创建项目并获取连接串，写入 `.env` 的 `DATABASE_URL`：

- **[Neon](https://neon.tech)** — 免费 tier，适合 serverless
- **[Supabase](https://supabase.com)** — 免费 tier，带控制台
- **[Vercel Postgres](https://vercel.com/storage/postgres)** — 与 Vercel 部署同账号

```bash
cp .env.example .env
# 编辑 .env，填入 DATABASE_URL 及其他变量
```

然后执行：

```bash
npm install
cp .env.example .env
# 编辑 .env：填入 DATABASE_URL、GOOGLE_CLIENT_ID、GOOGLE_CLIENT_SECRET、NEXTAUTH_SECRET、NEXTAUTH_URL
npm run db:push
npm run db:seed
npm run dev
```

在 [Google Cloud Console](https://console.cloud.google.com/) 创建 OAuth 2.0 客户端 ID（Web 应用），授权重定向 URI 填：`http://localhost:3000/api/auth/callback/google`（本地）或你的生产域名。

## 环境变量

见 `.env.example`。需配置：`DATABASE_URL`、NextAuth（Google OAuth）、`GEMINI_API_KEY`（可选，用于 AI 建议）。
