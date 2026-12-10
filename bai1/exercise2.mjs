// Bài 2 (d) — gọi placeOrder với ba trường hợp bằng await trong try/catch
import { placeOrder } from './placeOrder.mjs';

const cases = [
  ['p2', 'u1'], // người mua chính là người bán  -> QT1
  ['p4', 'u6'], // tin đang reserved             -> QT2
  ['p5', 'u2'], // hợp lệ                        -> đơn o7
];

for (const [index, [postId, buyerId]] of cases.entries()) {
  try {
    const order = await placeOrder(postId, buyerId);
    console.log(`Trường hợp ${index + 1} ('${postId}', '${buyerId}') -> đơn mới:`, order);
  } catch (error) {
    console.log(`Trường hợp ${index + 1} ('${postId}', '${buyerId}') -> lỗi:`, error.message);
  }
}
