// ---------------------------------------------------------------------------
// formatter.d.ts — Bài 4 (a): khai báo kiểu cho module JavaScript thuần formatter.js
// File này chỉ mô tả hình dạng, không chứa phần thân hàm.
// ---------------------------------------------------------------------------

export function formatMoney(amount: number): string;

// maxLength là tham số tùy chọn (formatter.js mặc định là 20)
export function truncate(text: string, maxLength?: number): string;

// Khai kiểu literal thay vì string
export const CURRENCY: 'VND';
