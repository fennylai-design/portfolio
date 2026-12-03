#!/usr/bin/env node
// 品牌規範對照（2026-12-03）：檢查程式裡的設計設定值、共用元件，有沒有寫進品牌文件，讓兩邊不會越差越遠。
//
// 檢查三件事：
//   1. src/styles/global.css 的 @theme（--color-*、--radius-*、--spacing-*）和 :root（--space-*、--mini-*）
//      → 每個名稱和值都要出現在 200_Reference/brand/brand-design-guide.md 的表格裡（色碼不分大小寫）
//   2. src/components/ui/*.astro 的每個元件 → 要寫在 200_Reference/brand/web-components.md
//   3. 同上 → 要被展示頁 src/pages/lab/components.astro import；每個 --radius-* 也要出現在展示頁的圓角那排
//
// 用法：
//   node scripts/check-brand-sync.mjs           平常用：只列警告，不擋建置（npm run build 會先跑這個）
//   node scripts/check-brand-sync.mjs --strict  驗收用：有任何問題就 exit 1
//
// 品牌資料夾在網站專案外面（../../200_Reference/brand/），GitHub Actions 部署時只有網站資料夾，找不到就警告後跳過。

import { readFileSync, readdirSync, existsSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const strict = process.argv.includes("--strict");
const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const brandDir = resolve(root, "../../200_Reference/brand");
const guidePath = join(brandDir, "brand-design-guide.md");
const componentsDocPath = join(brandDir, "web-components.md");
const cssPath = join(root, "src/styles/global.css");
const uiDir = join(root, "src/components/ui");
const labPath = join(root, "src/pages/lab/components.astro");

const problems = [];
const skipped = [];
const read = (p) => readFileSync(p, "utf8");
const rel = (p) => p.replace(resolve(root, "../..") + "/", "");

// ---------- 讀 global.css 的設定值 ----------

/** 取出 `selector { ... }` 第一個區塊的內容（只處理不巢狀的簡單區塊） */
function block(css, selector) {
	const start = css.search(new RegExp(`^${selector.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\s*\\{`, "m"));
	if (start < 0) return "";
	const open = css.indexOf("{", start);
	const close = css.indexOf("}", open);
	return css.slice(open + 1, close);
}

/** 讀出 --name: value; 清單（去掉註解） */
function vars(body, prefixes) {
	const clean = body.replace(/\/\*[\s\S]*?\*\//g, "");
	const out = [];
	for (const m of clean.matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)) {
		const [, name, value] = m;
		if (prefixes.some((p) => name.startsWith(p))) out.push({ name, value: value.trim() });
	}
	return out;
}

// ---------- 對照品牌文件 ----------

const escape = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** 文件裡可能的寫法：--color-brand、`brand`、bg-brand、rounded-btn、mt-header、`3xs`…… */
function shortName(name) {
	return name.replace(/^--(color|radius|spacing|space)-/, "");
}

/** 找出文件中提到這個名稱的表格列 */
function rowsMentioning(lines, name) {
	const short = shortName(name);
	const full = new RegExp(`${escape(name)}(?![\\w-])`);
	// 在反引號裡，當成 class 的尾巴出現：`brand`、`bg-brand`、`sm:p-card`、`text-ink/80`（不能是 card-sm 的前半）
	const inTick = new RegExp(`(^|[\\s:-])${escape(short)}(?![\\w-])`);
	return lines.filter((line) => {
		if (!line.trim().startsWith("|")) return false;
		if (full.test(line)) return true;
		const ticks = [...line.matchAll(/`([^`]+)`/g)].map((m) => m[1]);
		return ticks.some((t) => inTick.test(t));
	});
}

/** 值有沒有寫在這一列（色碼不分大小寫；rem 的表格常只寫數字；0px 寫成 0 也算） */
function rowHasValue(row, value) {
	const v = value.toLowerCase();
	const r = row.toLowerCase();
	if (r.includes(v)) return true;
	const num = v.match(/^(-?[\d.]+)(rem|px)?$/);
	if (num) {
		const n = num[1];
		const re = new RegExp(`(^|[^\\d.])${escape(n)}(?![\\d.])`);
		if (re.test(r)) return true;
	}
	return false;
}

function checkTokens() {
	if (!existsSync(guidePath)) {
		skipped.push(`找不到品牌文件 ${rel(guidePath)}，設計設定值的對照先跳過（部署環境只有網站資料夾時是正常的）`);
		return;
	}
	const guideLines = read(guidePath).split("\n");
	const css = read(cssPath);
	const tokens = [
		...vars(block(css, "@theme"), ["--color-", "--radius-", "--spacing-"]),
		...vars(block(css, ":root"), ["--space-", "--mini-"]),
	];
	if (tokens.length === 0) problems.push(`global.css 裡讀不到 @theme／:root 的設定值，腳本可能要更新`);
	for (const { name, value } of tokens) {
		const rows = rowsMentioning(guideLines, name);
		if (rows.length === 0) {
			problems.push(`\`${name}\` 程式是 ${value}，品牌文件沒寫到`);
		} else if (!rows.some((row) => rowHasValue(row, value))) {
			problems.push(`\`${name}\` 程式是 ${value}，品牌文件寫的值不一樣（見 brand-design-guide.md 提到它的那幾列）`);
		}
	}
	return tokens.length;
}

function checkComponents() {
	const names = readdirSync(uiDir)
		.filter((f) => f.endsWith(".astro"))
		.map((f) => f.replace(/\.astro$/, ""));
	if (existsSync(componentsDocPath)) {
		const doc = read(componentsDocPath);
		for (const n of names) {
			const re = new RegExp(`(^#+\\s*${escape(n)}\\b)|\`${escape(n)}\``, "m");
			if (!re.test(doc)) problems.push(`\`${n}\` 元件沒寫進 web-components.md`);
		}
	} else {
		skipped.push(`找不到 ${rel(componentsDocPath)}，元件文件的對照先跳過`);
	}
	if (existsSync(labPath)) {
		const lab = read(labPath);
		for (const n of names) {
			if (!new RegExp(`components/ui/${escape(n)}\\.astro`).test(lab)) {
				problems.push(`\`${n}\` 元件沒放進展示頁 src/pages/lab/components.astro`);
			}
		}
		// 每種圓角都要在展示頁「圓角」那排出現（radii 陣列寫 ["frame", "1rem", …]）
		const radii = vars(block(read(cssPath), "@theme"), ["--radius-"]);
		for (const { name, value } of radii) {
			const short = shortName(name);
			if (!new RegExp(`["']${escape(short)}["']`).test(lab)) {
				problems.push(`圓角 \`${name}\`（${value}）沒放進展示頁的圓角那排`);
			}
		}
	} else {
		problems.push(`找不到展示頁 src/pages/lab/components.astro`);
	}
	return names.length;
}

const tokenCount = checkTokens();
const compCount = checkComponents();

console.log("\n品牌規範對照（程式 ↔ 品牌文件）");
console.log(`  設計設定值 ${tokenCount ?? "—"} 個、共用元件 ${compCount} 個`);
for (const s of skipped) console.log(`  ⚠︎ ${s}`);
if (problems.length === 0) {
	console.log("  ✓ 程式和品牌文件一致\n");
} else {
	console.log(`  有 ${problems.length} 個地方對不上：`);
	for (const p of problems) console.log(`  - ${p}`);
	console.log(
		strict
			? "\n  （--strict：有問題就不通過）\n"
			: "\n  （只是提醒，不擋建置；改完程式記得同步改品牌文件，或反過來）\n",
	);
}
process.exit(strict && problems.length > 0 ? 1 : 0);
