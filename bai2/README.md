# Bài 2 — Type system

## Cách chạy

```
npm install && npm run check && npm start
```

## Kết quả

- `npm run check` chạy sạch; `npm start` in `tìm thấy: Sach Clean Code`, `không tìm thấy: p99`, `150.000 VND`, `thỏa thuận`.
- Bài 1(f): gán `status: 'done'` báo `TS2322: Type '"done"' is not assignable to type 'PostStatus'`; gán lại `id` báo TS2540.
- Bài 3: xóa `@ts-expect-error` lộ ra TS2741 (thiếu trường `price`) và TS2540 (thuộc tính readonly).
- Bài 4: xóa `@ts-expect-error` báo `TS2322: Type '"onsold"' is not assignable to type '"onSold"'`.

## Ảnh kết quả chạy

![Kết quả chạy bài 2](../screenshots/bai2-ket-qua.png)
