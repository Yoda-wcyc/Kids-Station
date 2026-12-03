# 切換日清單（GitHub Pages → kids.yodaresearch.com）

> 2026-12-03 寫。背景：kids-member `docs/PHOTO_GRADING_SPEC.md` §12；定案：新網址 `kids.yodaresearch.com`、新舊站並行 60 天、舊站轉址殼留一年、Vercel 用 Yoda Research Pro 團隊。
> 本清單只列「切換那天起」要做的事；**現在（並行準備期）都還沒做**，舊站照常運作。

## 現況（12-03 已就緒）

```
舊站  https://yoda-wcyc.github.io/Kids-Station/   ← GitHub Pages，照常運作（push main 約 1 分鐘更新）
新站  https://kids-station-eight.vercel.app/      ← Vercel 專案 kids-station（Yoda Research 團隊），手動部署（README「部署」第 4 步）
       └ 切換日綁 kids.yodaresearch.com
後端  kids-member（ecpay-create CORS）、kids-sync（同步 CORS）：舊站＋kids-station-eight.vercel.app＋kids.yodaresearch.com 都已放行
       GAS：沒有 origin 檢查（不用改程式）；寄信裡的網址看 Script Properties LOGIN_URL／ACCOUNT_URL
同一份檔兩邊都能跑：站內網址一律相對路徑或依 location 算（分享、同步連結 #sync=、天平分享、Scratch 下載鈕）
```

## 切換日前要先做好（還沒做）

- [x] 舊站「我們搬家了」橫幅＋[一鍵搬家] 按鈕：`migrate/banner.js`（12-03 寫好，**預設關**；開法見第 5 步）。
- [x] 轉址殼產生器：`migrate/gen-shells.js`（12-03 寫好，60 天後才用；用法見第 7 步）。
- 測試：`node test/cutover.test.js`（mapUrl、產生器每一頁、殼的轉址／不轉條件、橫幅預設關）、`node test/cutover-browser.js`（橫幅模擬切換日：iPad 直放／橫放、不蓋按鈕、≥44px、新網址不出現、之後再說）。
- [ ] 新站用最新 commit 再部署一次（`git archive HEAD` 匯出後 `vercel deploy --prod`，見 README「部署」第 4 步），確認新站＝舊站同一版。

## 切換日（依序）

### 1. 家長加 DNS（Cloudflare，yodaresearch.com 的 DNS 在 Cloudflare）

Cloudflare → yodaresearch.com → DNS → Records → Add record：

| 欄位 | 值 |
|---|---|
| Type | `CNAME` |
| Name | `kids` |
| Target | `cname.vercel-dns.com`（第 2 步 Vercel 畫面若顯示專案專用的值，例如 `xxxx.vercel-dns-0xx.com`，以 Vercel 顯示的為準） |
| Proxy status | **DNS only（灰色雲）**——開橘色雲 Vercel 簽不了 SSL 憑證 |
| TTL | Auto |

如果 Vercel 要求驗證網域擁有權，會另外顯示一筆 `TXT`（Name `_vercel`、Value `vc-domain-verify=…`），照抄加上即可。

檢查：`Resolve-DnsName kids.yodaresearch.com` 看到 CNAME 指向 vercel-dns。

### 2. Vercel 綁網域

Vercel → Yoda Research 團隊 → 專案 **kids-station** → Settings → Domains → 輸入 `kids.yodaresearch.com` → Add（選「Connect to an environment: Production」）。
等狀態變成 Valid Configuration、SSL 憑證簽好（通常幾分鐘）。
（等效指令：`vercel domains add kids.yodaresearch.com kids-station --scope yoda-research`）

檢查：打開 https://kids.yodaresearch.com/ 、 https://kids.yodaresearch.com/grading/ 、 https://kids.yodaresearch.com/migrate/in.html 都能開。

### 3. 改 kids-member 的 `ECPAY_CLIENT_BACK_URL`

Vercel → 專案 **kids-member** → Settings → Environment Variables → `ECPAY_CLIENT_BACK_URL`（Production）改成

```
https://kids.yodaresearch.com/account.html
```

→ Redeploy（或在 `_deploy\kids-member\web` 跑 `vercel deploy --prod`）→ `https://kids-member.vercel.app/api/health?deep=1` 要 `ok:true`。
加購點數單的回程（`grading/?paid=1`）由同一個 env 推出來，不用另外改。舊站送出的年費單付完也會回新站帳號頁（同一個帳號，登入一次就好）。
補充：自 2026-12-04（kids-member c5067d8）起，從新站（`ALLOWED_ORIGINS` 白名單內、非舊站）送出的點數加購單，付完會依 Origin 回到該站的 `/grading/?paid=1`；只有舊站或來源不明的單，才照這個 env 推。年費單不受影響。

### 4. 改 GAS Script Properties（寄信裡的連結）

kids GAS（scriptId `12o648…`）→ 專案設定 → Script Properties：

| Property | 值 |
|---|---|
| `LOGIN_URL` | `https://kids.yodaresearch.com/login.html` |
| `ACCOUNT_URL` | `https://kids.yodaresearch.com/account.html` |

Code.gs 已支援覆蓋，程式不用改、不用重新部署。

### 5. 舊站開「我們搬家了」橫幅

把「切換日前要先做好」的橫幅上線（舊站 push main）。舊站頁面**照常可用**，只是頂端多一條橫幅＋[一鍵搬家]。
（轉址殼這時還**不**啟用——並行期 60 天舊站要能用、家長要在舊網址按一鍵搬家。）

- 開關：正本 `migrate\banner.js` 第 8 行 `const ON = false;` 改成 `const ON = true;` → `python deploy_copy.py` → 部署夾 commit＋push（新站也照 README 第 4 步重部署，兩邊同一版；新站不會顯示）。關掉＝改回 false 再部署。
- 只在舊網址 `yoda-wcyc.github.io/Kids-Station/` 出現；新網址、iframe 裡都不出現。家長按「之後再說」→ 那台 3 天不出現（localStorage `kids_move_later`）。
- 載入的頁（`</body>` 前一行 `<script src="…/migrate/banner.js"></script>`）：`index.html`（主畫面 App 開的頁）、`account.html`、`mistakes.html`、`ailab/`、`comics/`、`english-reading/`、`finance/`、`gept/`、`grading/` 的 `index.html`。數學、社會、自然、英文都在 `index.html` 裡；國語頁、遊戲頁沒載。要加頁就加同一行（路徑照層數）。
- 按「一鍵搬家」→ 舊網址 `migrate/out.html`（沒登入先帶去登入）→ 打包上傳 → 去新網址 `migrate/in.html`。打包上傳或下載搬家檔成功時 out.html 會記 `kids_moved`（第 7 步的殼看這個）。

### 6. 通知家長用搬家頁

給家長的步驟（iPad 為主）：

1. 在**舊的**主畫面圖示（或舊網址）打開學習站 → 按橫幅的 [一鍵搬家]（舊網址 `migrate/out.html`），登入 → 「📦 打包上傳」。
2. 按「去新網址」→ 新網址 `migrate/in.html` 登入同一個帳號 → 自動取回（30 分鐘內有效）。
3. 在新網址重新「加入主畫面」，刪掉舊圖示。家長密碼在新網址要重設一次。
4. 上傳失敗（資料太大、後端忙）：舊網址按「💾 下載搬家檔」→ 新網址按「📂 讀入搬家檔」。

有同步的紀錄（作答、學會、錯題、進度）新網址登入後自動拉回，不用搬。

### 7. 60 天後：舊站換成轉址殼（殼留一年），一年後關掉 GitHub Pages

- 第 60 天：用產生器把舊站每頁換成 `migrate/redirect-shell.html`（`migrate/out.html` 保留），push main。之後舊網址任何頁都自動轉到新網址同一頁（保留 `?query`、`#s/math`、`#sync=`）。
  ```powershell
  cd "G:\Yoda x Claude\小朋友學習站"; node migrate/gen-shells.js     # 讀部署夾 git ls-files 的 .html → 寫到 G:\Yoda x Claude\_deploy\Kids-Station-shells\（不碰部署夾）
  robocopy "G:\Yoda x Claude\_deploy\Kids-Station-shells" "G:\Yoda x Claude\_deploy\Kids-Station" /E   # 只蓋 .html；js/css/資料留著（out.html 要用）
  cd "G:\Yoda x Claude\_deploy\Kids-Station"; git add -- "*.html"; git commit -m "🚚 舊站換轉址殼"; git push
  ```
  殼的行為：舊網址 → `location.replace` 到新網址同一頁；沒有 JavaScript → meta refresh＋連結到新網址同一頁（不含 query、hash）；這台還有沒搬的資料（`migrate.js` 收得到要搬的 key、沒有 `kids_moved`）→ 不自動轉，顯示 [📦 一鍵搬家]＋[不搬，直接去新網址]；`?stay=1`、不在舊網址 → 不轉。
  **注意**：換殼之後，部署夾 HEAD 是殼——新站不能再從這個 HEAD 匯出部署（殼在新網址不轉，但整站會只剩殼）；也不要再跑 `deploy_copy.py` 蓋回舊站。換殼前要先決定新站之後從哪裡部署（另開 repo 或分支）。
- 同時（或之後）把 `https://yoda-wcyc.github.io` 從 kids-member `web/lib/config.js` 的 `ALLOWED_ORIGINS` 和 kids-sync `api/sync.js` 的 `ORIGINS` 拿掉（殼不打 API；也順便解掉跟 Yoda hub 同網域的風險），各自重新部署。
- 第 60 天＋一年：GitHub repo Settings → Pages → 關閉。

## 回滾

| 步驟 | 怎麼退 |
|---|---|
| 1、2 DNS／綁網域 | Vercel kids-station → Domains → Remove `kids.yodaresearch.com`；Cloudflare 刪 `kids` 那筆 CNAME。舊站在 60 天內本來就照常運作，家長回舊網址即可 |
| 3 `ECPAY_CLIENT_BACK_URL` | 改回 `https://yoda-wcyc.github.io/Kids-Station/account.html`（或刪掉這個 env，程式預設就是舊網址）→ Redeploy kids-member |
| 4 GAS Script Properties | 刪掉 `LOGIN_URL`、`ACCOUNT_URL`（不設＝用程式裡的舊網址） |
| 5 橫幅 | 在部署夾 `git revert` 那個 commit → push main |
| 7 轉址殼 | 在部署夾 `git revert` 換殼的 commit → push main（一分鐘內舊站恢復） |
| 新站某次部署壞掉 | Vercel kids-station → Deployments → 前一版 → Promote to Production（或 `vercel rollback --scope yoda-research`） |
| 後端 CORS | 新舊網址同時放行不影響舊站，不用退；真要退：kids-member `git revert 7d7ba0d` 後 `vercel deploy --prod`；kids-sync 把 `ORIGINS` 改回只有 `https://yoda-wcyc.github.io` 後 `vercel deploy --prod` |

搬家包不會刪舊網址的資料：任何一步退回去，家長在舊網址的東西都還在。
