# Bài 6 — Typesafe modeling

## Cách chạy

```
npm install && npm run check && npm start && npm run emit
```

## Kết quả

- `npm run check` chạy sạch.
- Bài 2: enum chuỗi ba thành viên sinh 6 dòng JavaScript, union literal sinh 0 dòng; `NumEnum[1]` in `Medium`, enum chuỗi tra ngược trả `undefined`.
- Bài 1: status `available`; tin p5 cho `Sach` và `Chi`; DTO có đúng 6 trường; thêm `id` báo TS2353.
- Bài 3: thiếu nhánh `cancelled` báo `TS2322: Type 'CancelledOrder' is not assignable to type 'never'`.
- Bài 4: truyền `UserId` vào `findPost` báo `TS2345: Argument of type 'UserId' is not assignable to parameter of type 'PostId'`.

## Ảnh kết quả chạy

![Kết quả chạy bài 6](../screenshots/bai6-ket-qua.png)
