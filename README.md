# Flashcards PWA

## Tính năng
- Thêm thẻ (mặt trước/mặt sau), lật thẻ để xem đáp án, xóa thẻ.
- Dữ liệu lưu IndexedDB (không cần mạng).
- PWA đầy đủ: Manifest + Service Worker + nút Cài đặt.
- Offline-first: precache assets, hoạt động khi mất mạng.

## Cấu trúc
```
public/
  index.html
  offline.html
  app.webmanifest
  sw.js
  css/styles.css
  js/app.js
  js/db.js
  icons/icon-192.png
  icons/icon-512.png
```
