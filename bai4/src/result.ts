// ---------------------------------------------------------------------------
// result.ts — Bài 3 (nâng cao): kiểu kết quả thay cho ngoại lệ
// ---------------------------------------------------------------------------
import { getPost } from './source.js';
import { orders } from './data.js';
import type { Order } from './types.js';

// (a) Union hai nhánh, phân biệt bằng trường ok
export type Result<T, E = string> =
  | { ok: true; value: T }
  | { ok: false; error: E };

export type PlaceOrderError = 'QT1' | 'QT2' | 'POST_NOT_FOUND';

// Dữ liệu mẫu đã có o1..o6 nên đơn kế tiếp là o7
let nextOrderNumber = orders.length + 1;

// (b) Mọi tình huống lỗi nghiệp vụ đều nằm trong kiểu trả về, không ném ngoại lệ
export async function placeOrderSafe(
  postId: string,
  buyerId: string,
): Promise<Result<Order, PlaceOrderError>> {
  const post = await getPost(postId);
  if (!post) return { ok: false, error: 'POST_NOT_FOUND' };
  if (post.sellerId === buyerId) return { ok: false, error: 'QT1' };
  if (post.status !== 'available') return { ok: false, error: 'QT2' };

  return {
    ok: true,
    value: {
      id: `o${nextOrderNumber++}`,
      postId,
      buyerId,
      amount: post.price,
      status: 'pending',
    },
  };
}

// (c) Thu hẹp bằng if (result.ok)
export function describe(result: Result<Order, PlaceOrderError>): string {
  // Đọc result.value ở đây (trước khi kiểm result.ok) sẽ báo lỗi biên dịch
  //   TS2339: Property 'value' does not exist on type 'Result<Order, PlaceOrderError>'.
  if (result.ok) {
    return `đơn ${result.value.id}, số tiền ${result.value.amount}`;
  }
  return result.error;
}
