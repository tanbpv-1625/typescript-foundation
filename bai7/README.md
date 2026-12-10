# Bài 7 — Config and Tooling

## Cách chạy

```
npm install && npm run check && npm start && npm run build
```

## Kết quả

- Trước khi bật strict: `npm run check` không in dòng lỗi nào.
- Sau khi bật strict: `TS7006: Parameter 'status' implicitly has an 'any' type` và `TS18048: 'category' is possibly 'undefined'`.
- Bài 2: với lỗi kiểu cố ý, `npm start` vẫn chạy còn `npm run check` báo TS2322; đã thêm lệnh `build`.
- Bài 3: bật `noUncheckedIndexedAccess` lộ ra `TS2532: Object is possibly 'undefined'`; đã sửa bằng xử lý mảng rỗng.
- Chi tiết từng bước: [NOTES.md](NOTES.md).

## Ảnh kết quả chạy

![Kết quả chạy bài 7](../screenshots/bai7-ket-qua.png)
