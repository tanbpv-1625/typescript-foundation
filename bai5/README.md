# Bài 5 — Decorators

## Cách chạy

```
npm install && npm run check && npm start
```

## Kết quả

- `npm start` in `[log] gọi byStatus với 1 đối số` rồi `5`; `@Service` in `tin-dang`.
- Dòng log chỉ xuất hiện khi gọi phương thức vì decorator chỉ thay `descriptor.value` bằng hàm bọc lúc định nghĩa lớp; `console.log` nằm trong hàm bọc.
- Bài 3: trường bắt buộc `title`, `price`; bản ghi rỗng cho `title: rỗng`, `price: phải dương`; bản ghi đủ cho 0 lỗi.
- Bài 4: `npm start` in `Number`, `String`; `npx tsx src/index.ts` trả `undefined`.
- Tắt hai cờ decorator: TS1241 (+TS1270) cho decorator phương thức, TS1240 cho decorator thuộc tính; chỉ tắt `experimentalDecorators` thì TS5052.

## Ảnh kết quả chạy

![Kết quả chạy bài 5](../screenshots/bai5-ket-qua.png)
