# 青山｜個人行銷作品集

Next.js 14（App Router）＋ TypeScript ＋ Tailwind CSS ＋ Prisma ＋ PostgreSQL ＋ iron-session。

## 頁面
| 路徑 | 說明 |
|---|---|
| `/` `/about` `/work` `/capabilities` `/contact` `/privacy` | 公開頁面 |
| `/login` | 管理員登入 |
| `/admin/*` | 後台（未登入一律導向 `/login`） |
| `/api/public/{site,works,capabilities}` | 公開讀取 API |
| `/api/contact` | 聯絡表單 |
| `/api/admin/*` | 受保護 API |

## 本機啟動
需要 Node.js 20 或 22、PostgreSQL 14 以上。

```bash
# 沒有本機 PostgreSQL 時，可用 Docker：
docker run --name qingshan-db -e POSTGRES_PASSWORD=postgres -e POSTGRES_DB=qingshan -p 5432:5432 -d postgres:16

npm install
cp .env.example .env        # 填入下方環境變數
npx prisma generate
npx prisma migrate deploy
npm run db:seed             # 寫入初始內容與第一位管理員
npm run dev                 # http://localhost:3000
```

正式模式：`npm run build && npm start`。
正式模式的登入 Cookie 只能透過 HTTPS 傳送（多數瀏覽器對 `localhost` 例外；若本機無法登入，請改用 `npm run dev`）。

## 環境變數
| 名稱 | 說明 |
|---|---|
| `DATABASE_URL` | PostgreSQL 連線字串 |
| `SESSION_SECRET` | 至少 32 字元。產生：`node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"` |
| `ADMIN_EMAIL` | 第一位管理員 Email |
| `ADMIN_PASSWORD` | 第一位管理員密碼，10 字元以上 |
| `NEXT_PUBLIC_SITE_URL` | 網站網址，結尾不加 `/`（用於 sitemap、Open Graph；修改後需重新部署） |

`ADMIN_*` 只在「資料庫沒有任何管理員」時生效。之後改密碼請到後台「帳號」。

## 資料庫 migration
- 套用：`npx prisma migrate deploy`
- 修改 `prisma/schema.prisma` 後：`npm run db:migrate -- --name 說明`，並把 `prisma/migrations` 一起提交。

## `npm start` 做了什麼
1. 執行 `prisma/bootstrap.ts`：資料庫第一次啟動時寫入初始內容、建立管理員。已有內容就不覆蓋。
2. 執行 `next start`。

## 推送到 GitHub
先在 GitHub 建立一個空的 repository（不要勾選 README），然後：

```bash
git init
git add .
git commit -m "Initial portfolio site"
git branch -M main
git remote add origin https://github.com/<你的帳號>/qingshan-portfolio.git
git push -u origin main
```
`.env` 已列在 `.gitignore`，不要把密碼提交上去。

## 部署到 Render

### 方法 A：Blueprint（建議）
1. Render Dashboard → **New +** → **Blueprint** → 選擇你的 repo（會讀取 `render.yaml`）。
2. 填入 `ADMIN_EMAIL`、`ADMIN_PASSWORD`、`NEXT_PUBLIC_SITE_URL`（例如 `https://qingshan-portfolio.onrender.com`）。
3. 部署完成後，確認實際網址。若與填寫的不同，修改 `NEXT_PUBLIC_SITE_URL` 後重新部署。

### 方法 B：手動建立
1. **New + → PostgreSQL**：名稱 `qingshan-db`，Region 選 Singapore，建立後等狀態變為 Available。
2. 在資料庫頁面的 Connections 複製 **Internal Database URL**。
3. **New + → Web Service**：選 repo，Runtime 為 Node，**Region 必須與資料庫相同**。
   - Build Command：`npm install && npx prisma generate && npx prisma migrate deploy && npm run build`
   - Start Command：`npm start`
   - Health Check Path：`/api/health`
4. Environment 加入五個環境變數，`DATABASE_URL` 貼上 Internal Database URL。
5. 部署後到 `/login` 登入。

### 建置時出現「Can't reach database server」(P1001)
先確認兩者在同一區域。若仍發生，代表建置階段連不到內部網路，請改為：
- Build Command：`npm install && npx prisma generate && npm run build`
- Start Command：`npx prisma migrate deploy && npm start`

## 上線後必做（後台儀表板會提醒）
- 填寫履歷 PDF 網址（未填時不顯示下載按鈕）
- 填寫「為什麼是這家公司」（未填時不顯示區塊）
- 更新聯絡資訊
- 補上作品圖片與外部連結
- 登入後到「帳號」確認密碼夠強

## 注意事項
- **免費 Web Service 會休眠**：15 分鐘沒有流量就停止，下次開啟約需 1 分鐘。投履歷前先打開一次，或升級付費方案。
- **免費 PostgreSQL 30 天到期**：到期後有 14 天可升級，之後資料庫與資料會被刪除。長期使用請升級，或改用其他 PostgreSQL 服務（更換 `DATABASE_URL`）。
- 限制以 Render 官方說明為準：https://render.com/docs/free
- **圖片與 PDF 不要存在 Render 本機**：檔案系統不持久。請使用圖床、雲端儲存等外部網址；圖片網址必須直接指向圖片本身（一般雲端硬碟的分享頁面無法當圖片顯示）。履歷可用公開分享連結。
- **忘記密碼**：在自己的電腦把 `.env` 的 `DATABASE_URL` 設為 Render 的 External Database URL，設定 `ADMIN_EMAIL`、`ADMIN_PASSWORD`，執行 `npm run admin:reset`。
- 登入與表單的次數限制存在記憶體中，適用單一執行個體，重啟後歸零。
- 登出會清除瀏覽器 Cookie；若懷疑帳號遭盜用，請改密碼，舊的登入狀態會全部失效。

## 安全性：Next.js 14
本專案依需求使用 Next.js 14（14.2.35）。`npm audit` 仍會回報 Next 14 的已知漏洞，修補版本在更新的主版本。
目前的緩解：關閉圖片最佳化端點（`images.unoptimized`）、未使用 Server Actions 與 rewrites、後台 API 在 middleware 之外再次驗證登入。
這些措施**無法消除所有風險**（例如部分阻斷服務類問題），建議上線後安排升級到仍受支援的版本。
