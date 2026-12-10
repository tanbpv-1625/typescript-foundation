# Bài 4 — Async typing and Modules

## Cách chạy

```
npm install && npm run check && npm start
```

## Kết quả

- Bài 2(a): trước khi cài gói kiểu báo `TS2307: Cannot find module 'node:timers/promises' or its corresponding type declarations.`; sau khi cài `@types/node@22.20.3` thì `npm run check` sạch.
- Bài 1: in 10, `Sach Clean Code`, QT1, QT2, đơn o7 (150000, pending); thiếu `await` báo TS2740.
- Bài 3: bốn dòng QT1, QT2, đơn o7, POST_NOT_FOUND — không dùng try/catch.
- Bài 4: in `1.200.000 VND`, `Ban lam vie…`, `dev`; gán `'staging'` báo TS2322; bỏ `export {}` thì lỗi đó biến mất.

## Ảnh kết quả chạy

![Kết quả chạy bài 4](../screenshots/bai4-ket-qua.png)
