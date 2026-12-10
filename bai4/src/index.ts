// ---------------------------------------------------------------------------
// index.ts — Bài 4 "Async typing và modules". Chạy bằng: npm start
// ---------------------------------------------------------------------------
import { posts, orders } from './data.js';
import { listPosts, getPost, createOrder } from './source.js';
import { placeOrderSafe, describe } from './result.js';
import { formatMoney, truncate, CURRENCY } from './legacy/formatter.js';
// Bài 2 (d): phần chỉ là kiểu dùng import type — bị xóa hẳn khi biên dịch
import type { Post, Order } from './types.js';

const postList: Post[] = posts;
const orderList: Order[] = orders;

console.log('Nạp dữ liệu thành công.');
console.log(`posts  : ${postList.length}`);
console.log(`orders : ${orderList.length}`);

// ===== Bài 1: tầng truy xuất dữ liệu bất đồng bộ =====
console.log('');
console.log('--- Bài 1: listPosts, getPost, createOrder ---');

const allPosts = await listPosts();
console.log('số tin :', allPosts.length);

const p5 = await getPost('p5');
console.log('tin p5 :', p5?.title);

// Bài 1 (e): thêm tạm dòng dưới (quên await) sẽ báo
//   TS2740: Type 'Promise<Post | undefined>' is missing the following properties from type 'Post': ...
// const post: Post = getPost('p5');

const cases: [string, string][] = [
  ['p2', 'u1'], // người mua chính là người bán -> QT1
  ['p4', 'u6'], // tin đang reserved            -> QT2
  ['p5', 'u2'], // hợp lệ                       -> đơn o7
];

for (const [postId, buyerId] of cases) {
  try {
    const order: Order = await createOrder(postId, buyerId);
    console.log(`createOrder('${postId}', '${buyerId}') ->`, order);
  } catch (error) {
    // error trong catch có kiểu unknown nên phải thu hẹp trước khi đọc message
    const message = error instanceof Error ? error.message : String(error);
    console.log(`createOrder('${postId}', '${buyerId}') -> lỗi: ${message}`);
  }
}

// ===== Bài 2: module và gói kiểu @types =====
console.log('');
console.log('--- Bài 2: Promise.all ---');

// (e) chạy song song; kiểu kết quả được suy ra là [Post[], Post | undefined]
const result = await Promise.all([listPosts(), getPost('p7')]);
console.log('số tin        :', result[0].length);
console.log('tiêu đề tin p7:', result[1]?.title);

// ===== Bài 3 (nâng cao): kiểu kết quả thay cho ngoại lệ =====
console.log('');
console.log('--- Bài 3: placeOrderSafe (không dùng try/catch) ---');

const safeCases: [string, string][] = [
  ['p2', 'u1'],
  ['p4', 'u6'],
  ['p5', 'u2'],
  ['p99', 'u2'],
];

for (const [postId, buyerId] of safeCases) {
  const outcome = await placeOrderSafe(postId, buyerId);
  console.log(`placeOrderSafe('${postId}', '${buyerId}') -> ${describe(outcome)}`);
}

// ===== Bài 4 (nâng cao): declaration file và module augmentation =====
console.log('');
console.log('--- Bài 4: formatter.d.ts và environment.d.ts ---');

// (b) gọi module JavaScript thuần thông qua file khai báo kiểu formatter.d.ts
const shortTitle = truncate('Ban lam viec go thong', 12);
console.log('formatMoney(1200000):', formatMoney(1200000));
console.log('truncate(..., 12)   :', shortTitle, `(${shortTitle.length} ký tự)`);
console.log('CURRENCY            :', CURRENCY);

// (d) MARKETPLACE_ENV chỉ nhận 'dev' | 'prod' nhờ environment.d.ts
process.env.MARKETPLACE_ENV = 'dev';
console.log('MARKETPLACE_ENV     :', process.env.MARKETPLACE_ENV);

// Thêm tạm dòng dưới sẽ báo
//   TS2322: Type '"staging"' is not assignable to type '"dev" | "prod" | undefined'.
// process.env.MARKETPLACE_ENV = 'staging';
