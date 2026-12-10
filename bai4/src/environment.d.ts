// ---------------------------------------------------------------------------
// environment.d.ts — Bài 4 (c): module augmentation cho NodeJS.ProcessEnv
// ---------------------------------------------------------------------------

// Dòng export {} biến file này thành module, nhờ đó khối declare global mới
// là phần MỞ RỘNG kiểu toàn cục. Bỏ dòng này đi thì file thành script: khối
// declare global không còn hợp lệ ở dạng mở rộng và phần khai báo lặng lẽ mất
// tác dụng (dòng gán 'staging' hết bị báo lỗi).
export {};

declare global {
  namespace NodeJS {
    interface ProcessEnv {
      MARKETPLACE_ENV?: 'dev' | 'prod';
    }
  }
}
