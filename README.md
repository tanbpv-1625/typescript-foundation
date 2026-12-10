# TypeScript - Nền tảng Định kiểu Tĩnh

Bài tập thực hành học phần TypeScript (chương trình đào tạo tech stack Node.js), gồm cả phần
Cơ bản và Nâng cao của 7 bài.

| Thư mục | Bài học | Cách chạy |
|---|---|---|
| [`bai1/`](bai1) | JS core | `node exercise1.mjs` … `node exercise4.mjs` |
| [`bai2/`](bai2) | Type system | `npm install && npm run check && npm start` |
| [`bai3/`](bai3) | Generics | `npm install && npm run check && npm start` |
| [`bai4/`](bai4) | Async typing and Modules | `npm install && npm run check && npm start` |
| [`bai5/`](bai5) | Decorators | `npm install && npm run check && npm start` |
| [`bai6/`](bai6) | Typesafe modeling | `npm install && npm run check && npm start && npm run emit` |
| [`bai7/`](bai7) | Config and Tooling | `npm install && npm run check && npm start && npm run build` |

Yêu cầu: Node.js 22 trở lên. Ảnh kết quả chạy của từng bài nằm trong [`screenshots/`](screenshots).

## Ghi chú nhanh theo từng bài

- **bai1** — `exercise1.mjs` (thống kê tin đang bán), `placeOrder.mjs` + `exercise2.mjs` (closure sinh mã đơn,
  `async function placeOrder`), `exercise3.mjs` / `exercise3c.mjs` (thứ tự microtask), `exercise4.mjs` (`this` và prototype).
- **bai2** — `src/types.ts` (5 thực thể, union literal, mapped type, conditional type, template literal type),
  `src/index.ts` (thu hẹp kiểu bằng `typeof`, `in`, trường phân biệt).
- **bai3** — `src/generic.ts` (`findById`, `pluck`, `ApiResponse`, `Page`, `paginate`, `ParamsOf`, `ReturnOf`, `parseJson`),
  `src/repository.ts` (`Repository<T>`, `PostRepository`).
- **bai4** — `src/source.ts` (tầng truy xuất bất đồng bộ), `src/result.ts` (`Result<T, E>`),
  `src/legacy/formatter.d.ts`, `src/environment.d.ts`.
- **bai5** — `src/decorator.ts` (`LogCall`, `Service`, `Required`, `validate`), `src/service.ts`.
- **bai6** — `src/model.ts` (DTO, enum so với union literal, branded type), `src/order.ts` (vòng đời đơn mua).
- **bai7** — `tsconfig.json` đã bật `strict` và `noUncheckedIndexedAccess`, `src/stats.ts` đã sửa; chi tiết trong `bai7/NOTES.md`.
