// Bài 2 — Hàm đặt mua bất đồng bộ
// (a) import dữ liệu
import { posts, orders } from './data.mjs';

// (b) Closure sinh mã đơn: mỗi lần gọi trả về mã kế tiếp dạng o7, o8, ...
export function createOrderIdGenerator(start) {
  let next = start;
  return () => `o${next++}`;
}

// Dữ liệu mẫu đã có o1..o6 nên mã kế tiếp bắt đầu từ o7.
const nextOrderId = createOrderIdGenerator(orders.length + 1);

// (c) Đặt mua một tin
export async function placeOrder(postId, buyerId) {
  const post = posts.find((p) => p.id === postId);
  if (!post) throw new Error('POST_NOT_FOUND');

  // QT1: người mua không được là người bán
  if (post.sellerId === buyerId) throw new Error('QT1');

  // QT2: chỉ đặt mua được tin đang ở trạng thái available
  if (post.status !== 'available') throw new Error('QT2');

  return {
    id: nextOrderId(),
    postId,
    buyerId,
    amount: post.price,
    status: 'pending',
  };
}
