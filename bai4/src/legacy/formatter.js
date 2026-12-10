// ---------------------------------------------------------------------------
// formatter.js
// Module JavaScript THUẦN, không có thông tin kiểu - mô phỏng một thư viện nội
// bộ cũ chưa được viết lại bằng TypeScript.
// Nhiệm vụ ở Bài 4: viết file khai báo kiểu formatter.d.ts bên cạnh file này.
// ---------------------------------------------------------------------------

export function formatMoney(amount) {
  return `${amount.toLocaleString('vi-VN')} VND`;
}

export function truncate(text, maxLength = 20) {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength - 1) + '…';
}

export const CURRENCY = 'VND';
