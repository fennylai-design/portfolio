# 作品集網站・網站專屬規範（design-principles.md）

> 用途：這個網站動 UI 之前先讀。改完用文末「健檢清單」逐項對照。
> 最後更新：2026-12-03（共用的設計基礎與元件搬到品牌資料夾，這份只留網站專屬的部分）

## 先讀哪裡

| 要找什麼 | 在哪 |
|----------|------|
| 色彩、字級、間距（rem）、圓角、陰影 | `200_Reference/brand/brand-design-guide.md` |
| 共用元件（Section、Button、GlassCard……）的用法 | `200_Reference/brand/web-components.md` |
| 長相 | `npm run dev` → `/portfolio/lab/components/` |
| 設計設定值（程式） | `src/styles/global.css` 的 `@theme` 和 `:root` |
| 技術架構、字型子集化、發布 | `docs/spec.md` |

**原則：寧可少一套、全站一致，也不要每個區塊各自發明。** 共用元件有的就用，不夠用就改元件（同步改品牌資料夾的文件和展示頁）。

---

## 1. 這個網站的頁面節奏

| 順序 | 區塊 | 底色 | 主要元件 |
|------|------|------|----------|
| 1 | 首屏 Hero | base＋網格＋四角光暈 | 首屏流程圖、`hl-marker` |
| 2 | 關於我 About | base／surface | `SectionHeader` |
| 3 | 服務方案 Services | night-2＋網格 | `GlassCard tone="dark"`、`ServiceArt` |
| 4 | 合作流程 Process | night | `GlassCard tone="dark"`（卡片依序浮現動畫） |
| 5 | 示意案例 Cases | base | 案例卡、案例詳情跳窗 |
| 6 | 客戶怎麼說 Testimonials | surface | 文字排版＋捲動進場 |
| 7 | 下一步 Contact | brand＋網格 | `StepList`、`Button variant="inverse"`、頁尾版權 |

導覽列懸浮在上方，捲到深色區段（`.on-dark`）會自動切成深色玻璃。

## 2. 網站專屬元件

這些只屬於作品集網站，不進品牌資料夾。各有自己的調整頁（`/portfolio/lab/…`，只在 localhost 出現）。

| 元件 | 位置 | 調整頁 | 說明 |
|------|------|--------|------|
| 首屏流程圖 | `components/hero-flow/` | `lab/hero-flow`、`lab/hero-cards` | 桌機寬幅＋手機直式兩版；卡片用 `.glass--light`，內部小零件用迷你介面刻度 |
| 首屏光暈 | `content/hero-glows.ts` | `lab/hero-glows` | 位置、大小、透明度在設定檔調 |
| 服務插圖 | `sections/ServiceArt.astro` | — | 線條流程圖 |
| 案例卡與封面 | `sections/Cases.astro`、`sections/thumbs/` | `lab/case-thumbs` | |
| 案例詳情跳窗 | `sections/CaseDetail.astro` | — | 段落小標用 `.cd-h` |
| 案例內頁圖 | `sections/case-shots/`、`styles/solo-shot.css`、`styles/interior-shot.css` | `lab/interior-shots`、`lab/law-shots` | 縮小的假介面，見第 3 節 |
| 導覽列 | `sections/Nav.astro` | — | 圓角 `rounded-nav`、毛玻璃 `.nav-glass` |

## 3. 迷你介面（案例圖、首屏流程卡）

案例內頁圖、封面、首屏流程卡是「縮小的假 app 畫面」，字只有 11–13px，一般刻度太大，所以有自己的規則：

- **間距只用迷你刻度** `var(--mini-1)`～`var(--mini-7)`（0.125／0.25／0.375／0.5／0.75／1／1.25rem）。Tailwind 寫數字時只能用 `0.5／1／1.5／2／3／4／5`。
- **字級**：11／12／13／15px 四階，寫在各自的 CSS。
- **小零件共用**：白底小卡、灰底「以前」卡、AI 深色卡（Claude／Codex 頭像）、人物白卡、虛線箭頭，統一放在 `solo-shot.css`（`.so-*`）和 `interior-shot.css`（`.ix-*`），新案例圖先找這兩份裡現成的，不要每張圖各寫一套。
- 圓角：小卡 `var(--mini-radius-sm)`（1rem）、大卡 `var(--mini-radius-lg)`（1.25rem）；Tailwind 寫 `rounded-(--mini-radius-sm)`。

## 4. 網站專屬的技術注意

- **字型子集化**：網站只打包用到的字。加字、改文案後要重做子集，首屏文案改了還要重做首屏小字型（步驟在 `docs/spec.md` 第 8 節）。
- **路徑帶 `/portfolio`**：圖片用 `asset()`；CSS 裡的字型路徑寫死 `/portfolio/fonts/…`，換網域拿掉 base 時要一起改。
- **`text-base` 不能當字級用**（會把字變成底色），16px 寫 `text-[16px]`。
- **Scroll Snap**：`Section` 內建 `snap-start`；比畫面高的區塊靠 proximity 模式還是捲得完。
- **動態**：全部用 CSS transition＋IntersectionObserver，不裝 GSAP；一律包 `prefers-reduced-motion: no-preference`。

---

## 健檢清單（改完 UI 逐項對照）

**用元件**
- [ ] 區塊用 `Section`、標題用 `SectionHeader`、按鈕用 `Button`、玻璃卡用 `GlassCard`，沒有手刻
- [ ] 一個畫面最多一顆 primary；品牌粉區用 inverse

**間距**
- [ ] 一般區塊的間距只用刻度 1／2／3／4／6／8／12／20／28 或用途名稱（`mt-header`、`gap-grid`、`p-card`）
- [ ] 沒有 `mt-5`、`gap-2.5`、`py-10` 這種刻度外的數字；CSS 裡沒有 `0.45rem`、`10px` 這種值
- [ ] 案例圖、首屏流程卡只用迷你刻度

**字**
- [ ] 正文 `text-ink/80`；muted 只用在日期、標籤、圖說
- [ ] 繁中內文 18px；字級取自字級階梯；同層級一致
- [ ] 長段落 ≤ 約 40 字寬

**質感**
- [ ] 圓角只用 card／btn／mark／frame／glass／nav／pill 七種
- [ ] 陰影只在玻璃卡、導覽列、反白按鈕，以及案例卡（`.lift-card`）、案例白膠囊、跳窗白框與關閉鈕
- [ ] 顏色用色名，不寫色碼（案例圖的假介面除外）

**收尾**
- [ ] 改了共用元件 → 展示頁、`web-components.md` 一起改
- [ ] 加了字 → 重做字型子集
- [ ] `npm run build` 通過
