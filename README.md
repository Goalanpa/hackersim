# Hacker Simulator

這是一個輕量級、無依賴的網頁版駭客打字模擬器。只要在鍵盤上隨便敲擊，畫面上就會自動輸出看起來極具電影風格的底層程式碼！

## ✨ 主要特色

- **一鍵成為駭客**：隨便按鍵盤，自動輸出真實的 Linux Kernel/C 語言程式碼片段。
- **多種終端機主題**：支援切換 Hacker (預設)、CMD、PowerShell 三種風格。
- **沉浸式視覺效果**：Hacker 主題自帶 CRT 螢幕掃描線與綠色螢光發光特效。
- **電影級互動彩蛋**：
  - 按下 `Enter`：顯示「**ACCESS GRANTED**」核准動畫。
  - 按下 `Esc`：顯示「**ACCESS DENIED**」拒絕與螢幕震動動畫。

## 🚀 快速開始

無需安裝任何套件或環境！

1. 下載或 Clone 本專案的原始碼。
2. 使用任何現代網頁瀏覽器（如 Chrome、Edge、Firefox、Safari）直接開啟 `index.html`。
3. 開始在鍵盤上瘋狂敲擊！

## 📁 檔案結構

- `index.html`: 主頁面結構與主題切換按鈕。
- `style.css`: 視覺樣式、多種終端機主題切換設定與 CSS 動畫效果。
- `script.js`: 核心邏輯、全域按鍵監聽事件與循序打字效果實作。

## 🛠️ 客製化指南

如果您想修改打字輸出的程式碼，可以直接編輯 `script.js` 檔案，尋找開頭處的 `codeText` 變數：

```javascript
const codeText = `
// System Bootstrap Initiated...
// Connecting to mainframe...
// ...將這裡改成您自己想要的程式碼內容...
`;
```
即可客製化您的專屬駭客輸出！
