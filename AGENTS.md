# MoRSwitch — 项目上下文与开发约定

## 项目定位与商业目标
- **2 号蓝海站**（与姐妹站 `../tokenmargin` 双向互链）：针对 **2026 年底 Lemon Squeezy 关停支付处理迁移潮** 与全球出海 SaaS 支付选型的高商业意图 **Merchant of Record (MoR) 费率与税务计算站**。
- **核心价值**：揭露各平台隐藏的国际卡加收（+1.5%）、订阅加收（+0.5%–1.2%）、固定单笔费（\$0.30–\$0.50）以及 Stripe DIY 税务责任陷阱（如 EU €0 / UK £0 B2C VAT 起征点），通过国际买家占比滑块实时排名 9 家平台到手净利与年省金额。
- **变现位**（全部集中在 `config/monetization.json`）：
  1. 高价值金融/MoR 联盟推荐（Creem / Paddle / Wise / Airwallex）
  2. \$29 迁移生存包（`Global SaaS Payment Migration & Tax Survival Kit`）
  3. B2B 顶部赞助位（`sponsorSlot`）与税费变动周报邮箱订阅（`newsletter`）

## 目录与关键文件
- `config/monetization.json`：域名、Affiliate、\$29 迁移包链接、赞助位、姐妹站与订阅配置
- `config/providers.json`：9 家平台真实 2026 费率模型（Creem、Paddle、Polar.sh Pro/Starter、Dodo Payments、Stripe Global、FastSpring、Gumroad、Lemon Squeezy Sunset 基准）
- `config/price-points.json`：12 个高频客单价（\$9/mo 到 \$299/mo 及一次性数字商品）
- `config/markets.json`：8 大出海税务/收款市场专题（US、EU、UK、China Indie、India/SEA、Canada、Australia、Japan）
- `scripts/assets-template.mjs` & `scripts/build-pseo.mjs`：生成 `dist/` 下 59 个静态页面（首页、`/migrate-from-lemon-squeezy/`、9 平台页、28 对比页、12 客单价页、8 市场税务页）+ `sitemap.xml` / `robots.txt` / `llms.txt`
- `scripts/generate-distribution.mjs`：生成针对 Lemon Squeezy 迁移潮的 `distribution/launch-pack.md`
- `scripts/verify-site.mjs`：全站 0 死链、JSON-LD 与 Sitemap 质检
- `.github/workflows/deploy.yml`：CI/CD 自动构建部署

## 常用命令
- `npm run pipeline`：执行 `build -> distribute`
- `npm run verify`：全站完整性与死链质检
- `npm run preview`：启动本地预览 `http://127.0.0.1:4174`

## 当前状态与待办
- 本地已跑通并通过质检（59 页 / 1,138 内链 0 死链）。
- 待用户提供真实域名、收款/联盟链接后更新 `config/monetization.json`，重跑 `npm run pipeline && npm run verify`，推 GitHub 接 Cloudflare Pages 上线。
