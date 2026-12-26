# Leica Q3 Series — 3D 互動鑑賞網站

🌐 **線上網站（Live Demo）**：https://ok556999.github.io/lecia_cam_list/

---

## 網站簡介

本專案是一個以 **Vite + Three.js + GSAP** 打造的 **Leica Q3 系列相機 3D 互動介紹網站**。整體視覺以德國威茲勒（Wetzlar）暗房極簡工藝美學為核心，將高精度程式化 3D 模型、棚燈光影反射、滾動敘事運鏡（Scrollytelling）與實機六視角棚拍照片結合，讓瀏覽者能在瀏覽器中近距離感受每一款 Leica Q3 的設計細節與光學魅力。

---

## 收錄機種（共 7 款 Leica Q3 系列）

透過網頁**右上角「選擇相機」選單**即可即時切換以下 7 款機種（同步切換 3D 模型、材質塗裝、規格表與六視角實拍原圖）：

1. **Leica Q3 43** — 灰色寬菱格覆皮、紅點標誌、APO-Summicron 43mm f/2 ASPH.、琥珀黃 `43` 刻度
2. **Leica Q3** — 黑色寬菱格覆皮、紅點標誌、Summilux 28mm f/1.7 ASPH.、琥珀黃 `28` 刻度
3. **Leica Q3 Monochrome** — 60MP 純粹黑白感光元件、無紅點霧黑機身、黑色荔枝紋覆皮與 `MONOCHROM` 陰刻
4. **Leica Q3 Metal Gray** — 金屬槍灰陽極機身、黑色菱格覆皮、28mm 霧黑鏡頭搭配紅色 `28` 刻度
5. **Leica Q3 43 Formula 1 Edition** — 黑色微絨布飾皮、碳纖維前握把與機背飾條、紅色碳纖快門鈕與 `F1®` 標誌
6. **Leica Q3 43 Monochrom** — 60MP 黑白全片幅結合 43mm f/2 APO 光學、無紅點荔枝紋低調塗裝
7. **Leica Q3 43 Monochrom Daniel Arsham Edition** — 藝術家聯名石灰色雕塑機身、同色調 Leica 圓標與拉絲銀色 43mm APO 鏡頭

---

## 核心功能亮點

- **高精度 3D 程式化模型**：依 6 視角正交實機棚拍照比例打造，包含 96 段車削鏡筒、110 齒 3D 壓花對焦環與光圈環、多層鍍膜鏡片、可開合 9 葉片光圈、可翻轉 3 吋觸控螢幕與德國棚拍軟箱反射環境。
- **滾動敘事運鏡（Scrollytelling）**：頁面滾動流暢帶動 3D 鏡頭特寫光學、60MP 三倍解析度（60MP / 36MP / 18MP 互動切換）與機背翻轉螢幕動畫。
- **360° 互動檢視台**：支援滑鼠自由旋轉縮放、六視角一鍵定位（正面／背面／頂部／底部／左側／右側）、即時控制光圈葉片開合、翻轉 LCD 螢幕角度與三種棚燈風格（暗房聚光／藝廊柔光／輪廓邊光）。
- **實機六視角棚拍燈箱**：隨時開啟對照每款相機的 6 張高解析度棚拍實機照片。
- **可擴充多機種架構**：採用資料與模型解耦設計（`Camera Registry` + `Model Factory` + Hash 路由），方便日後持續新增更多 Leica 相機。

---

## 技術架構與本地執行

- **核心技術**：Vite · TypeScript · Three.js · GSAP (`ScrollTrigger`)
- **自動部署**：GitHub Actions → GitHub Pages（`.github/workflows/deploy.yml`）

```bash
# 安裝相依套件
npm install

# 啟動本地開發伺服器
npm run dev

# 正式打包（產出 dist/）
npm run build
```
