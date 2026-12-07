琉璃之弈 Studio V7.1 手機相容版
================================
純前端：直接開啟 index.html（模型與概念圖均內嵌）。Mac/Windows 安裝腳本只安裝並開啟前端，不強制啟動後端。iPhone 的「檔案」預覽可能不執行 HTML JavaScript，請以真正網站網址在 Safari 開啟。

手機建議：將 index.html、manifest.webmanifest、sw.js、icon-192.png、icon-512.png 上傳至同一 HTTPS 靜態網站目錄，例如 GitHub Pages。Safari 分享 → 加入主畫面。首次開啟需連網，待顯示離線快取就緒再離線。PWA 資料與原本 file://、其他網域的資料隔離；請用 JSON 匯入/匯出遷移。內建十個 GLB 不需另傳檔案。自訂 GLB 需獨立備份（JSON 僅保存引用）。

手機與電腦同 Wi-Fi：在電腦雙擊 Start-LAN-Mac.command 或 Start-LAN-Windows.cmd（需要 Python 3.9+）。終端會顯示手機網址及隨機授權碼。完整網址在 Safari 開啟即可自動帶入授權碼。若未帶入，可在後端區手動輸入再點連接。需同網段，若防火牆阻擋僅允許可信任私人網路。HTTP Wi-Fi 並非加密連線，不能使用 Service Worker 離線快取；不要公開轉發 8767。若 IP 自動偵測錯誤，可執行 python3 server.py --lan-ip 192.168.x.x（改為電腦實際區域 IP）。關閉終端即停止後端；已載入的網頁可繼續本機功能，但重開 LAN 網址需服務在線。不同來源的收藏不會自動合併；可手動使用 SQLite 歷史快照同步。

3D：預設自動畫質，手機目標 30 FPS，電腦 60 FPS，依 JS 渲染耗時調整像素比例（不是保證實際 FPS）。WebGL2 不可用或 context lost 自動降級為 2D 棋盤，保留雙人走棋、悔棋、收藏配色及輪播；2D 不顯示實際模型、折射或動態光學。可手動切換 2D；若 GPU 已失效，切回 3D 會重載，未保存資料與棋局可能重置。

選用本機後端：Start-Server-Mac.command / Start-Server-Windows.cmd。預設僅 127.0.0.1:8767，與 V7 共用 ~/.crystal-chess-studio-v7 資料目錄。LAN 模式需明確啟用，API 需每次啟動生成的授權碼。保留 V2~V7 舊 HTML。原 V7 程序化生成器不是生成式 AI；沒有新增網路多人對戰或全自動跨裝置同步。
