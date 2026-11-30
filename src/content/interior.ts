// 室內設計版作品集：全頁文案
// 來源：100_Todo/doing/2026-11-16_產品_作品集規劃.md（文案在那邊定，再搬過來）
// draft: true = 還是草稿、等 Fenny 確認（清單見 docs/roadmap.md v2）

export const bookingUrl = "#contact"; // TODO: 換成真的 Cal.com 連結

export const site = {
	title: "Fenny｜小型團隊的 AI 客戶專案管理系統",
	description:
		"讓 AI 自動記錄專案進展，客戶也能隨時看到進度，不用一直追問，對你們更放心。",
	name: "Fenny",
	logo: "/logo.png" as string, // 例："/logo.svg"；空字串＝導覽列顯示 Logo 佔位
};

export const nav = [
	{ label: "我的服務", href: "#about" },
	{ label: "服務方案", href: "#services" }, // 含服務方案與合作流程
	{ label: "成功案例", href: "#cases" },
	{ label: "下一步怎麼做", href: "#contact" },
];

// ① 首屏：第 1 塊＋第 2 塊
export const hero = {
	// 11/24 Fenny 改：首屏改寫給小型專業服務團隊（原室內設計版：「讓每個案場進度都看得見，你不用再被追著問，業主也更放心。」）
	// 11/26 照 Cheng 回饋改白話、對象放寬（前一版：「一套讓中小型企業提升服務價值與成交率的數位工作流」）
	// 11/26 Fenny：原大標併進副標，大標改成講系統本身
	// 每一項一行（原本逗號處斷行、逗號拿掉）
	titleLines: ["一套讓 AI 幫團隊記錄專案進展", "客戶也能看到進度的專案管理系統"],
	// 每一列一行；hl: true 的片段進場時自動畫上淡粉螢光筆（依序劃過）；11/27 Fenny：劃線包到句尾標點
	leadLines: [
		[{ text: "我協助個人工作室與 5-15 人的小型團隊" }, { text: "導入 AI，", hl: true }],
		[{ text: "建立" }, { text: "客戶專案管理系統。", hl: true }],
		[{ text: "客戶不用一直追問，對你們" }, { text: "更放心。", hl: true }],
	] as { text: string; hl?: boolean }[][],
	// 11/26 從「關於我」搬上來：差異化（前台＋後台），放在流程圖上方當說明
	flowCaption: "", // 11/27 Fenny：拿掉（原句「不只做團隊內部的系統，也設計客戶看到的畫面」）；空字串＝不顯示
	// 副標（定位宣言）11/24 Fenny 決定首屏不放，先留著文字備用
	statement:
		"我跟室內設計公司合作，打造一套從接洽、設計、施工到驗收的客製化數位工作流程，讓客戶確認、工班資料、工程進度與款項不再散在 LINE 與各種檔案裡，業主也看得到進度。你能同時掌握多個案場，不被追著問進度，業主也放心。",
	secondary: "了解我的服務",
	image: "" as string, // 首屏右側主視覺，例："/hero.jpg"；空字串＝顯示佔位框
	imageAlt: "",
	draft: true,
};

// ② 關於我：第 3 塊
export const about = {
	// 11/26 版型改成「左大照片＋右大標、短介紹、底部數字列」（參考 Fenny 給的作品集截圖）
	// 內容沿用 11/26 條列版：待過的公司、熟悉的流程、服務過、模板實績
	// 11/26 區塊最上方加一行大字（參考截圖「I'M GUO — A PRODUCT DESIGNER WHO THINKS LIKE A FOUNDER.」），文字是草稿等 Fenny 定；hl 用品牌粉
	bigLines: [
		[{ text: "我是 Fenny，" }],
		[{ text: "一位" }, { text: "懂專案管理的", hl: true }, { text: " UI/UX 設計師" }],
	] as { text: string; hl?: boolean }[][],
	bigSub: "10+ 年 App、網頁與系統設計經驗，現在獨立接案，和個人工作室、小型團隊一起工作。",
	// 右側大標：11/26 Fenny 選
	headlineLines: ["用設計的方法，", "整理團隊的工作流程"],
	// 介紹段：每一列一段，accent: true 的片段用品牌粉色標出重點
	intro: [
		[{ text: "有 10 年 UI/UX 設計經驗，待過設計顧問公司、人資服務新創、語言教育團隊，熟悉接案與服務型公司的流程。" }],
		[{ text: "協助過婚禮顧問、影視製作、行銷接案團隊導入 Notion 客戶專案管理系統，", accent: true }, { text: "設計過 10+ 種產業的系統。" }],
	] as { text: string; accent?: boolean }[][],
	// 底部數字列
	stats: [
		{ num: "10+", label: "年 App、網頁、系統設計經驗" },
		// 11/26 Fenny 列的設計專案共 15 個：三商人壽官網、誠品線上改版、信義房屋網站改版、線上博弈網頁改版、遊戲公司內部管理系統、
		// 遠傳電信官網改版、中文線上教學平台後台、好賣家電商前後台、新創剩食 app、出缺勤系統、Worca（薪資計算、招募管理、出缺勤、員工資料管理、招募網站前台）
		// 出缺勤系統＝Worca 那個（11/26 Fenny 確認），設計專案實為 14 個；再加 Notion 導入 4 案（婚顧、影視、行銷、她勢行銷）＋ 2 個模板（團隊版、個人版）＝ 20
		{ num: "20+", label: "個完成專案" },
		{ num: "3+", label: "年專案管理經驗" },
		// 模板（3,500+ 下載、4.9 分）11/26 Fenny：先拿掉，另外找地方放
	],
	photo: "" as string, // 照片放 public/ 後填路徑，例："/about.jpg"；空字串＝佔位框
	photoAlt: "Fenny",
	photoPlaceholder: "照片",
	logoPlaceholder: "合作客戶 Logo",
};

// ③ 合作的好處：第 4 塊（11/25 Fenny：併進「關於我」，在那一區底部做成一張玻璃卡）
export const benefit = {
	// 11/25 改成置中大字聲明（大標不上色、痛點做成置中白色小卡、結論放大並 highlight 重點）
	titleLines: ["你需要的不只是一張進度表、", "一個 AI 製作的儀表板"],
	// 痛點逐條列（拆自原句：專案資料散在 LINE 與各種檔案裡，業主總是問進度、擔心施作成果，請款帳目對不上。）
	pains: ["專案資料散在 LINE 與各種檔案裡", "客戶總是追著問進度", "請款帳目對不上"],
	// 結論：每一列一行（桌機斷行），hl 為 true 的片段用品牌粉 highlight
	conclusion: [
		[{ text: "你需要" }, { text: "一套能有效導入的 AI x Notion 客戶專案管理系統", hl: true }, { text: "，" }],
		[{ text: "讓團隊能從諮詢提案到驗收結案，同時管理多個專案也能有條有理，" }],
		[{ text: "客戶覺得你們專業又讓人安心。" }],
	],
};

// ④ 服務方案：第 5 塊
export const services = {
	// image：卡片底部插圖，放 public/services/ 後填路徑（例如 "/services/diagnosis.png"），沒填就顯示待補框
	title: "AI x Notion 工作流導入方案",
	intro: "包含以下內容：",
	items: [
		{
			name: "專案營運診斷",
			sub: "AI 工作流程診斷",
			does: [
				"工作流程診斷問卷",
				"工作流程診斷線上會議",
				"找出最花時間的環節，評估可標準化與使用 AI、自動化改善之處",
			],
			gets: "診斷報告（問題清單與優先順序）、改善藍圖建議與規劃",
			art: "diagnosis",
		},
		{
			name: "AI x Notion 流程與系統建置",
			sub: "AI x Notion 系統規劃與建置",
			does: [
				"2 版使用版面規劃",
				"2 次資料庫／流程修改",
				"資料庫與自動化建置",
				"AI 系統建置規劃",
				"使用體驗／版面設計",
			],
			gets: "一套能運作的系統與操作畫面",
			art: "build",
		},
		{
			name: "團隊應用導入與教學",
			sub: "團隊導入服務",
			does: [
				"AI x Notion 使用教學",
				"客製化教材",
				"落地後的使用習慣追蹤",
				"交付後 2 個月的訊息諮詢",
			],
			gets: "團隊會用、願意用的系統",
			art: "adopt",
		},
	] as { name: string; sub: string; does: string[]; gets: string; image?: string; art?: "diagnosis" | "build" | "adopt" }[],
};

// ⑤ 接案流程：第 6 塊
export const process = {
	title: "合作流程",
	steps: [
		{ name: "60 分鐘諮詢", text: "聊聊你們碰到的問題、專案執行的現況、我可以怎麼幫助你們" },
		{ name: "現況診斷與導入規劃提案", text: "具體釐清工作流程，整理卡點，分辨出哪些可以交給 AI 與系統，並設立導入目標" },
		{ name: "設計與建置", text: "根據你的目標，設計與建置客戶專案管理系統以及導入 AI 流程" },
		{ name: "試用與調整", text: "團隊實際用一段時間，期間討論調整 1–2 輪" },
		{ name: "教學與交付", text: "教育訓練、操作手冊、後續支援" },
	] as { name: string; text: string; image?: string }[],
};

// ⑥ 案例：第 7 塊（內容最後補，先放草稿）
export const cases = {
	title: "成功案例",
	// 11/26 順序照跟目標客戶的相似度：婚顧 → 獵頭 → 影視
	// 11/27 獵頭、影視拿掉，改成 Fenny 自己的一人公司（AI Agent × Notion 串接示範）；現在兩張：婚顧 → 一人公司
	// 11/30 一人公司拿掉（Cheng 回饋：改放目標產業示意案例），換成室內設計示意案例；現在兩張：婚顧 → 室內設計。一人公司的元件 Solo*.astro 留著，要放回從 git 歷史撿
	// 11/26 改版：卡片正面只放 name（大標）＋成果條列（產業標籤拿掉，跳窗裡保留）；完整標題、困難、解決方案搬進「了解更多」跳窗，晚點再細調
	// 卡片底色 11/26 試過 B 淺彩、A 米灰，最後定白卡＋卡片浮起（Hover Lift）
	// 去識別化：不寫客戶名，只寫工作型態（9/1 原則；子時能不能公開還沒問）
	items: [
		{
			featured: true,
			industry: "婚禮顧問",
			name: "小型婚禮顧問團隊",
			title: "小型婚禮顧問團隊：客戶協作與專案管理，整合在同一個地方",
			problem:
				// 11/26 改用客戶原話（「需要重複貼上到很多地方」）
				"原本用 Google Sheet 和 Doc 管理，檔案四散，同一份資料「需要重複貼上到很多地方」，還有營運款項與廠商資料要管。每組新人都有許多要一起協作的環節，資料越來越多，現有工具已經撐不住。",
			solution: {
				intro:
					"我從實際工作流程、團隊協作方式與未來擴充需求一起思考，透過系統化的規劃，建立一套更清晰、更有效率的工作架構。讓原本分散在不同文件、訊息與表格的資料，能夠在同一個架構下被清楚地管理，團隊在執行與協作上也更加順暢，成為一套真正能陪伴團隊持續成長的系統。",
				points: [
					"首頁專案看板，一眼看到每組新人的進度",
					"廠商資料集中管理",
					"開新案時，一鍵建好整套專案文件",
					"給新人填寫的頁面與中英文檔案，客戶要交的東西也追蹤得到",
				],
			},
			// 2–3 小時是 Fenny 估的（原本每週開會對每天貼的進度），所以寫「約」
			outcomes: [
				// 11/27 Fenny 改：時間改「減少每週同步資料管理 1–3 小時」
				"進度直接在系統裡同步，減少每週同步資料管理 1–3 小時的時間",
				"一個按鈕就建好專案文件，省下每次開案來回複製的時間",
				"客戶協作和團隊內部管理，在同一個平台同步進行",
			],
			more: [] as string[], // 跳窗裡的補充說明，待補
			images: 3, // 跳窗裡的畫面張數（目前是佔位）
			thumb: "wedding", // 卡片縮圖＝封面：src/components/sections/thumbs/WeddingCover.astro
			// 11/27 跳窗改放四張前後對照圖（取代流程圖、串接點文字、畫面佔位；flow／joints 先留著不刪）
			// 說明把原本四個串接點的內容併進來；key 對到 Cases.astro 的 shotParts
			shots: [
				{ key: "wedding-process", title: "從諮詢到請款，一條固定流程", text: "諮詢表**自動帶進洽談紀錄**，報價用模板產出，簽約後**一鍵開案**；訂金、中期款、尾款跟著階段走，廠商在籌備時直接從資料庫挑。", conclusion: "每個階段要做的事，都在**同一個地方**接下去" },
				{ key: "wedding-collab", title: "新人只要看一頁", text: "團隊在內部的籌備進度表更新，新人要做的事**同步到新人頁**；不用再分享一份份檔案、一筆筆開權限。", conclusion: "團隊在內部改，新人頁同步更新，**不用再一個個追問**" },
				{ key: "wedding-board", title: "每組新人的進度，一眼看清", text: "以前每組新人的進度，要在好幾份 Excel 來回核對；現在追蹤籌備進度，婚期倒數、籌備進度、快到期的新人任務，都在**同一個看板**上，每組新人一眼看清。", conclusion: "好幾組新人同時籌備，也**不會漏掉誰**" },
				{ key: "wedding-ops", title: "營運數字和款項，打開就看得到", text: "以前收入、成本、款項各記一份；現在簽約數、收入、成本、廠商回佣**自動統計**，應收應付的款項狀態，打開就看得到。", conclusion: "不用對好幾份表，就知道**這個月的狀況**" },
			],
			// 11/27 內頁大標下的副標
			subtitle: "從資料分散各處，到整合一個客戶專案管理系統",
			// 內頁最上面的膠囊（取代產業名）；icon 等 Fenny 給 Notion 圖示，放 public/ 後填路徑
			detailTag: { text: "Notion 導入", icon: "/cases/notion.svg" },
			// 卡片正面的導入膠囊（11/27 取代「AI 可延伸」）
			cardTag: { text: "Notion 客戶專案管理系統導入", icon: "/cases/notion.svg" },
			// 卡片上的成果簡短版（完整版在 outcomes，內頁用）
			cardOutcomes: ["每週省下 1–3 小時同步資料", "一個按鈕建好專案文件", "客戶協作和內部管理在同一處"],
			// 11/27 內頁「過去 v.s. 現在」（Fenny 社群圖文的寫法）；**關鍵詞** 會變粗體底線
			pastNow: {
				past: { title: "資料散在 Sheet、Doc 和 LINE", text: "同一份資料「**需要重複貼上到很多地方**」，還有營運款項、廠商資料要管；每組新人要一起協作的環節越來越多，現有工具撐不住。" },
				now: { title: "一組新人，一個地方", text: "從諮詢到婚禮當天，資料只填一次，一路接到現場；**每個專案內容一目瞭然**。" },
			},
			// 11/27 卡片正面改照參考版型：原本／粗體結論／AI 可延伸／標籤（流程梳理見 100_Todo/doing/2026-11-16_產品_作品集規劃.md 三、D）
			before: "諮詢、報價、籌備資料散在 Sheet 和 Doc，同一份資料「需要重複貼上到很多地方」。",
			headline: "從諮詢到婚禮當天，新人資料只填一次，一路接到現場要印出來的那張紙。",
			// 這案沒有導入 AI，只能寫「可延伸」，不能寫成已導入
			ai: { title: "洽談完自動整理報價重點", text: "從洽談紀錄抓出新人需求，帶進報價單草稿。" },
			tags: ["洽談紀錄", "報價系統", "新人協作頁", "廠商管理"],
			// 跳窗的流程圖：一組新人走過的六個階段，上排新人看到的、下排團隊內部；joint＝對應下方「怎麼串起來」的編號
			flow: [
				{ stage: "諮詢", front: "諮詢表", back: "洽談紀錄", joint: 1 },
				{ stage: "報價簽約", front: "報價單", back: "報價單管理", joint: 2 },
				{ stage: "開案", front: "新人協作頁", back: "內部客戶專案管理", joint: 3 },
				{ stage: "籌備", front: "任務時程＋確認清單", back: "廠商、會議紀錄、營運帳務", joint: 4 },
				{ stage: "婚禮當天", front: "流程、桌次直接列印", back: "" },
				{ stage: "結案後", front: "照片紀錄（連結雲端）", back: "" },
			],
			// 帳款：新人帳款（要簽收）和內部營運帳完全分開，不要寫成同步
			joints: [
				{ title: "諮詢表 → 洽談紀錄", text: "新人填完諮詢表，資料直接接進洽談紀錄，開會前就準備好要確認的問題。" },
				{ title: "洽談紀錄 → 報價單", text: "洽談完直接到報價系統，用模板產出制式報價單，不用每次從頭做。" },
				{ title: "簽約 → 一鍵開案", text: "一個按鈕同時建好內部專案和新人協作頁，任務時程與整套確認清單一起帶出來。" },
				{ title: "內部資料 → 新人頁面", text: "廠商資料平常在內部管理，要推薦給新人時直接挑出來分享，不用另外整理一份。" },
			],
			modules: ["諮詢表單", "洽談紀錄", "報價系統", "專案看板", "新人協作頁", "廠商資料庫", "會議紀錄", "新人帳款簽收", "內部營運帳務"],
			// 摘自評價區婚顧那則
			quote: "在每一次的會議中，Fenny 都能很有條理地帶領我們梳理目前的狀況，不只是協助釐清問題，更會從品牌與使用者體驗的角度，說明每個規劃背後的設計邏輯與思考方向。",
		},
		{
			// 11/30 室內設計示意案例（Cheng 11/30 回饋：針對目標產業準備示意案例）
			// 不是真實客戶：一律標「示意」、不寫數字、不寫客戶原話；AI 功能標「規劃」
			// 重點依共同痛點排行（100_Todo/doing/2026-11-30_產品_室內設計痛點研究.md 第十一節），文案規劃在同資料夾「室內設計示意案例文案」
			industry: "室內設計",
			name: "室內設計公司",
			// 11/30 梳理：五個難題 ↔ 五段改善 ↔ 五個預期效果，編號一一對應（第二輪：依有序訪談補金流控管、業主文件、跨專案、工班協作）
			title: "室內設計公司：會議紀錄、案件金流、業主文件與工班協作，都在同一個地方",
			subtitle: "讓會議討論留下紀錄、款項跟著進度走、業主一個網址看全案，多個專案與工班協作也不混亂。",
			problem:
				"討論與決策散在 LINE、會議和各種雲端文件；案件款項與廠商請款另外記，請款要靠人提醒；業主想知道進度只能一直問；多個專案同時跑，材料與工班各案各自安排；交代工班與外部設計師的事靠 LINE 和口頭，事後難釐清。",
			solution: {
				intro:
					"以一個專案為單位，用 Notion 把會議紀錄、案件金流、業主文件、多專案總覽和工班協作整理在同一個地方，再讓 AI 整理會議紀錄、進度說明與每週摘要，設計師審核確認後才生效。",
				points: [
					"每次會議自動整理成紀錄與決定事項，重要訊息集中到專案",
					"業主款項與廠商請款綁在階段節點，完成時提醒請款",
					"業主一個網址看全案文件、進度、金流與工地日誌",
					"多個專案並排，跨案看材料與工班安排",
					"給工班與外部設計師的協作頁，交代過的事都有紀錄",
				],
			},
			// 11/30 Fenny：「解決方案」那段拿掉，成果與人確認的部分已併進上面五段（outcomes 保留給資料完整，不顯示）
			hideOutcomes: true,
			outcomes: [
				"談過的、決定的都有紀錄，需要時查得到",
				"該收、該付一目瞭然，不用靠人提醒",
				"業主不用一直追問，對團隊更放心",
				"多個專案同時進行，也知道這週先處理哪個",
				"交代過的事有據可查，變更不再漏掉",
			],
			more: [] as string[],
			images: 0,
			thumb: "interior", // 封面圖還沒做（Cases.astro 未註冊前顯示佔位框）
			// 四張前後對照圖還沒做（key 還沒註冊到 CaseDetail.astro 的 shotParts，先只顯示文字）
			// 11/30 改成「情境 → Notion → AI → 結果」四行（Fenny 確認）；情境取自設計公司訪談與研究
			// LINE 不能寫成自動讀取（個人聊天、一般群組讀不到）：會議用 Notion AI 會議記錄，LINE 重要訊息由設計師手動分享
			shots: [
				{ key: "interior-meeting", title: "讓每一次會議討論留下紀錄", text: "", steps: {
					scenario: "在 LINE 上的討論、會議中確認的事項，幾週後，大家都不記得當初怎麼說。",
					notion: "每個專案一份**討論紀錄**，每一項記下調整內容、原因、日期與狀態；LINE 上的重要訊息，也能**快速新增**到專案的紀錄裡。",
					ai: "開會時用 AI 會議記錄，會後自動整理**摘要與決定事項**，設計師核對確認後才算數。",
					result: "要查當初怎麼說，**打開專案頁就找得到**。",
				} },
				{ key: "interior-money", title: "款項跟著進度走", text: "", steps: {
					scenario: "工程階段完成了，行政不知道，請款要等有人想起來才提醒。",
					notion: "每個階段**綁著對應的款項**；設計師把階段勾完成，系統就通知行政、產生該期請款單，款項狀態再由行政核對。",
					result: "該收、該付一目瞭然，**不用再靠人提醒**。",
				} },
				{ key: "interior-portal", title: "讓業主看得見進展更安心", text: "", steps: {
					scenario: "業主想知道進度，只能一直在 LINE 上問。",
					notion: "每位業主一個**專屬頁**：目前階段、工地日誌照片、已確認的決定、款項與文件；只看得到自己的專案。",
					ai: "每週從工地日誌與會議紀錄，草擬一段**本週進度**，設計師看過再發布。",
					result: "業主不用一直追問，**對團隊更放心**；結案後頁面還在，日後維修也查得到型號。",
				} },
				{ key: "interior-overview", title: "同時進行多個專案也不混亂", text: "", steps: {
					scenario: "同時進行好幾個專案，不知道這週該先處理哪個。",
					notion: "所有專案在**同一個總覽頁**，過期的工程項目、延遲天數、追加工程與該收款的都標出來；材料與工班放在共用資料庫，跨案看得到誰哪天在哪。",
					ai: "每週一產出摘要：本週到期的事、卡住的案子、待收款。",
					result: "一個頁面，就知道**這週先做什麼**。",
				} },
				{ key: "interior-crew", title: "和工班、外部設計師協作有紀錄", text: "", steps: {
					scenario: "現場有變更時，只有部分工班知道，等做完才發現對不上。",
					notion: "每個專案給工班一個**協作頁**：現場資訊、最新圖面、注意事項，變更時標上日期與相關工種；師傅不用裝 Notion，手機打開連結就看得到。",
					result: "交代過什麼都有紀錄，**變更時每個相關工種都看得到**。",
				} },
			],
			detailTag: { text: "示意案例・AI x Notion 規劃", icon: "/cases/notion.svg" },
			cardTag: { text: "示意案例・AI x Notion 規劃", icon: "/cases/notion.svg" },
			cardOutcomes: ["會議討論與工班交代，都有紀錄可查", "業主一個網址看全案文件、金流與工地日誌", "多個專案與款項，在一個地方掌握"],
			// 11/30 Fenny：「專案管理中碰到的難題」拿掉（情境已寫在每段改善裡）
			shotsTitle: "Notion 與 AI 怎麼幫上忙",
			before: "討論散在 LINE 和會議裡，款項另外記，交代工班的事事後難釐清。",
			headline: "會議紀錄、案件金流、業主文件與工班協作，都在同一個地方。",
			ai: { title: "規劃：AI 整理，設計師確認", text: "從 LINE 與會議抽出需求與決定，標出沒人負責的項目，設計師核對後才發布到客戶頁。" },
			tags: ["會議紀錄", "案件金流", "業主專屬頁", "多專案總覽", "工班協作"],
			flow: [
				{ stage: "詢問", front: "需求表", back: "案件卡" },
				{ stage: "洽談報價", front: "報價單", back: "洽談紀錄、報價模板", joint: 1 },
				{ stage: "開案", front: "客戶專屬頁", back: "內部專案、需求與決定清單", joint: 2 },
				{ stage: "設計", front: "階段文件與會議資料", back: "階段交付物管理", joint: 3 },
				{ stage: "施工", front: "進度、工地日誌、該期款項", back: "任務、工班協作頁、廠商請款", joint: 4 },
				{ stage: "驗收結案", front: "全案文件永久保留", back: "結案歸檔" },
			],
			joints: [
				{ title: "洽談 → 清單", text: "洽談紀錄整理成需求與建議，開案時帶進清單（AI 整理為規劃功能）。" },
				{ title: "開案 → 客戶專屬頁", text: "一鍵建好內部專案與客戶專屬頁，清單同步，只顯示設計師確認過的內容。" },
				{ title: "設計階段 → 階段文件", text: "每個階段的文件與會議資料掛在階段下，客戶頁看得到，AI 檢查還缺什麼。" },
				{ title: "施工 → 工班、金流與業主頁", text: "現場資訊同步給相關工班；節點完成時提醒請款；工地日誌與進度同步到業主頁。" },
			],
			modules: ["報價模板", "會議紀錄與決定清單", "業主專屬頁", "階段文件", "工地日誌", "案件金流與廠商請款", "多專案總覽", "工班協作頁", "廠商與工班資料庫"],
			tools: ["AI", "Notion"],
			flowFrontLabel: "客戶看到的",
			// 11/30 Fenny：分階段導入先拿掉（之後要放回，第二階段標題改「AI 導入」）
			fit: {
				good: [
					"同時跑多個專案的室內設計公司（約 2–15 人）",
					"文件與決策散在 LINE、Excel、表單和各種雲端文件",
					"想讓專案管理更完善、讓客戶安心信任，但不想增加行政負擔",
					"專案管理已經用了一段時間，覺得系統越來越亂、想重新整理的團隊",
				],
				// 11/30 Fenny：限制與前提先拿掉
			},
		},
	] as CaseItem[],
};

export type CaseItem = {
	featured?: boolean;
	draft?: boolean;
	industry: string;
	name: string;
	title: string;
	problem: string;
	solution: { intro: string; points: string[] };
	outcomes: string[];
	more: string[];
	images: number;
	before: string; // 卡片「原本」
	headline: string; // 卡片粗體結論
	ai: { title: string; text: string }; // 「AI 可延伸」：還沒導入、可以接上的
	tags: string[];
	thumb?: string; // 卡片縮圖元件代號，對到 Cases.astro 的 thumbs
	shots?: { key: string; title: string; text: string; conclusion?: string; steps?: { scenario: string; notion: string; ai?: string; result: string } }[]; // steps：情境 → Notion → AI → 結果（有就取代 text） // 內頁的前後對照圖＋說明＋圖下結論句
	subtitle?: string; // 內頁大標下的副標
	detailTag?: { text: string; icon?: string; ai?: boolean }; // ai：膠囊前面加 Claude、Codex 頭像 // 內頁最上面的膠囊
	cardTag?: { text: string; icon?: string; ai?: boolean }; // 卡片正面的導入膠囊
	cardOutcomes?: string[]; // 卡片上的成果簡短版
	pastNow?: { past: { title: string; text: string }; now: { title: string; text: string } }; // 內頁「過去 v.s. 現在」
	flow?: { stage: string; front: string; back: string; joint?: number }[];
	joints?: { title: string; text: string }[];
	modules?: string[];
	tools?: string[]; // 內頁「串接工具」
	flowFrontLabel?: string; // 流程圖上排標籤，預設「新人看到的」（婚顧）
	quote?: string;
	pains?: string[]; // 示意案例用：專案管理中碰到的難題（取代過去 v.s. 現在）
	shotsTitle?: string; // 「如何串起工作流程」標題，預設沿用
	hideOutcomes?: boolean; // 不顯示「導入後的改變」段（室內設計示意案例：已併進上面各段）
	outcomesTitle?: string; // 「導入後的改變」標題，示意案例改「預期效果」
	phases?: { title: string; text: string }[]; // 分階段導入
	humanCheck?: string[]; // 人工確認：和 outcomes 同順序，合併顯示在預期效果裡
	fit?: { good: string[]; limits?: string[] }; // 適用條件與限制
};

// 客戶對我的評價（11/24 新增區塊，放在「下一步」上面）
// 只放真的評價，不放佔位假名（Tania、小嵐、小安那種）；還沒有之前，畫面顯示待補框
export const testimonials = {
	title: "合作過的客戶怎麼說",
	// 順序＝版面位置：第 1 則左邊大卡、第 2 則右上、第 3 則右下（11/25 Fenny：一人創業放右下）。quote 是段落陣列；原文照登，只補中英數之間的空格（11/27 Fenny：行銷接案那則拿掉「重點！還客製化了 2 個版本…」）。who 寫工作型態
	items: [
		{
			quote: [
				"在每一次的會議中，Fenny 都能很有條理地帶領我們梳理目前的狀況，不只是協助釐清問題，更會從品牌與使用者體驗的角度，說明每個規劃背後的設計邏輯與思考方向。",
				"過程中不會讓人感到資訊過載或混亂，而是能一步一步理解每個決策的原因，也更知道接下來該如何推進。",
				"對我們來說，最有感的是每次開完會後，都會對整體調整的方向更加明確，也更有信心知道正在朝著正確的方向前進。",
				"這種兼具專業度、邏輯性與溝通能力的引導方式，真的讓人感到非常安心。",
			],
			who: "婚禮顧問團隊",
		},
		{
			quote: [
				"Fenny 首先會很詳細的理解我工作流釐清我的期待以及相關喜好習慣等 理解我的需求後進行客製！ 完全解決我多項專案管理的系統問題。",
			],
			who: "行銷接案",
		},
		{
			quote: ["很喜歡！完全不一樣的切入角度～～～", "當下真的有種哇原來可以這樣用，好厲害！"],
			who: "一人創業工作者",
		},
	] as { quote: string[]; who: string }[],
	placeholders: 3,
};

// ⑦ 下一步：第 8 塊
export const contact = {
	title: "讓我們來聊聊如何幫助到你的團隊",
	// 11/24 照 Fenny 給的參考版型：標題 → 色帶（左「下一步」、右三步驟）→ 預約；文字用自己的話寫
	stepsLabel: "下一步",
	steps: [
		{ name: "Step 1", text: "跟我預約線上會議，讓我用一小時的時間了解你的需求" },
		{ name: "Step 2", text: "根據訪談結果，整理出診斷方向，並提供報價與方案" },
		{ name: "Step 3", text: "確認方案後簽約，開始合作" },
	],
	ctaLabel: "",
	button: "立即預約諮詢",
	draft: true,
};

export const footer = {
	copyright: "© 2026 Fenny",
	links: [] as { label: string; href: string }[], // TODO: Email／Threads 等 Fenny 確認要放哪些
};
