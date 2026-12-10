# Bài 7 — Config and Tooling: ghi chú kết quả

## Bài 1 — Bật strict

| Bước | Lệnh | Kết quả |
|---|---|---|
| (a) trạng thái ban đầu | `npm run check` | Không in dòng lỗi nào dù `src/stats.ts` có ba sai sót |
| (b) thêm `"strict": true` | `npm run check` | `src/stats.ts(13,32): error TS7006: Parameter 'status' implicitly has an 'any' type.` và `src/stats.ts(20,10): error TS18048: 'category' is possibly 'undefined'.` |
| (e) sau khi sửa | `npm run check`, `npm start` | check im lặng; start vẫn in `tin available : 5` và `tên danh mục c2 : Do dien tu` |

Cách sửa: khai kiểu tham số `status: PostStatus`; thêm nhánh `if (!category) return 'không rõ'`.

## Bài 2 — Ba lệnh npm

- Tạo lỗi kiểu cố ý `const label: string = 123;` trong `src/stats.ts`:
  - `npm start` (tsx) vẫn chạy và in kết quả bình thường — tsx chỉ xóa kiểu rồi chạy, không kiểm kiểu.
  - `npm run check` báo `error TS2322: Type 'number' is not assignable to type 'string'.`
- Lệnh `build` đã thêm: `tsc --noEmit false --outDir dist` (ghi đè `noEmit` của tsconfig).
  File `dist/stats.js` không còn dòng khai kiểu nào: mất `import type`, mất chú thích kiểu của tham số và kiểu trả về.
- `npx tsc --showConfig` in 35 dòng so với 11 dòng tự viết: có thêm các trường mặc định như
  `esModuleInterop`, `resolveJsonModule`, `moduleDetection`, và `strict` được bung thành các cờ con
  (`noImplicitAny`, `strictNullChecks`, `strictFunctionTypes`, `strictBindCallApply`,
  `strictPropertyInitialization`, `noImplicitThis`, `alwaysStrict`, `useUnknownInCatchVariables`, ...).

## Bài 3 — noUncheckedIndexedAccess (nâng cao)

- Thêm `"noUncheckedIndexedAccess": true` → xuất hiện đúng một lỗi
  `src/stats.ts(27,10): error TS2532: Object is possibly 'undefined'.` tại dòng đọc `sorted[0].title`.
- Sửa: lấy `const first = sorted[0]`, nếu không có thì trả `'không có tin'`.
- (c) Vì sao cờ này không gộp sẵn vào `strict`: nó đổi kiểu của MỌI phép truy cập theo chỉ số
  (`arr[i]`, `record[key]`) thành `T | undefined`, kể cả những chỗ chắc chắn an toàn như vòng lặp
  `for (let i = 0; i < arr.length; i++)`, nên sinh rất nhiều cảnh báo thừa và buộc phải viết thêm
  kiểm tra. Nếu đưa vào `strict`, hàng loạt dự án đang bật `strict` sẽ vỡ khi nâng phiên bản
  TypeScript, vì vậy nhóm TypeScript để nó là cờ tự chọn bật.

## extends và project references

- `extends` cho phép nhiều `tsconfig.json` kế thừa chung một file cấu hình gốc (ví dụ
  `tsconfig.base.json`), mỗi gói chỉ ghi phần khác biệt nên các cờ nghiêm ngặt luôn đồng nhất.
- Project references (`references` + `composite: true`, chạy bằng `tsc --build`) chia dự án lớn
  thành nhiều dự án con có ranh giới rõ, biên dịch tăng dần: chỉ dựng lại phần thay đổi và những
  phần phụ thuộc vào nó.
