// ---------------------------------------------------------------------------
// generic.ts — các thao tác dùng chung cho mọi thực thể, viết một lần bằng generic
// ---------------------------------------------------------------------------
import type { Order } from './types.js';

// ===== Bài 1 =====

// (a) Tìm theo id: T bị ràng buộc phải có trường id kiểu string
export function findById<T extends { id: string }>(list: T[], id: string): T | undefined {
  return list.find((item) => item.id === id);
}

// (b) Lấy một cột giá trị: K chỉ nhận các khóa thật sự có trong T
export function pluck<T, K extends keyof T>(list: T[], key: K): T[K][] {
  return list.map((item) => item[key]);
}

// (c) Kiểu phản hồi API, mặc định không có dữ liệu
export interface ApiResponse<T = null> {
  ok: boolean;
  data: T;
}

// ===== Bài 2 =====

// (a) Một trang kết quả
export interface Page<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
}

// (b) Cắt mảng theo trang (page tính từ 1)
export function paginate<T>(list: T[], page: number, pageSize: number): Page<T> {
  const start = (page - 1) * pageSize;
  return {
    items: list.slice(start, start + pageSize),
    total: list.length,
    page,
    pageSize,
  };
}

// ===== Bài 4 (nâng cao) =====

// (a) Trích kiểu tham số và kiểu trả về của một hàm bằng infer
export type ParamsOf<F> = F extends (...args: infer P) => unknown ? P : never;
export type ReturnOf<F> = F extends (...args: never[]) => infer R ? R : never;

// (b) Tạo một đơn mới ở trạng thái pending
export function createOrder(postId: string, buyerId: string, amount: number): Order {
  return { id: 'o7', postId, buyerId, amount, status: 'pending' };
}

// (c) T không xuất hiện ở tham số nào nên trình biên dịch không có gì để suy luận:
// không chỉ định kiểu thì T rơi về unknown.
export function parseJson<T>(json: string): T {
  return JSON.parse(json) as T;
}
