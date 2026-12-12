// 背景分頁的計時器會被瀏覽器降速（最慢每分鐘一次），Worker 則不受影響
setInterval(() => postMessage(null), 250);
