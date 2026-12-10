// ---------------------------------------------------------------------------
// source.ts — tầng truy xuất dữ liệu bất đồng bộ (Bài 1 + Bài 2)
// Dữ liệu vẫn nằm trong bộ nhớ; độ trễ được mô phỏng bằng setTimeout của
// node:timers/promises (bản trả về Promise, dùng được với await).
// ---------------------------------------------------------------------------
import { setTimeout as sleep } from 'node:timers/promises';
import { posts, orders } from './data.js';
import type { Post, Order } from './types.js';

const postList: Post[] = posts;
const DELAY_MS = 50;

// Dữ liệu mẫu đã có o1..o6 nên đơn kế tiếp là o7
let nextOrderNumber = orders.length + 1;

// (a) Lấy toàn bộ tin đăng
export async function listPosts(): Promise<Post[]> {
  await sleep(DELAY_MS);
  return [...postList];
}

// (b) Lấy một tin theo id; không có thì trả undefined
export async function getPost(id: string): Promise<Post | undefined> {
  await sleep(DELAY_MS);
  return postList.find((p) => p.id === id);
}

// (c) Tạo đơn mua; vi phạm quy tắc nghiệp vụ thì ném Error
export async function createOrder(postId: string, buyerId: string): Promise<Order> {
  const post = await getPost(postId);
  if (!post) throw new Error('POST_NOT_FOUND');

  // QT1: người mua không được là người bán
  if (post.sellerId === buyerId) throw new Error('QT1');

  // QT2: chỉ đặt mua được tin đang available
  if (post.status !== 'available') throw new Error('QT2');

  return {
    id: `o${nextOrderNumber++}`,
    postId,
    buyerId,
    amount: post.price,
    status: 'pending',
  };
}
