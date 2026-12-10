// ---------------------------------------------------------------------------
// index.ts — Bài 6 "Type-safe modeling". Chạy bằng: npm start
// Lưu ý: với cấu hình NodeNext, đường dẫn import phải ghi đuôi ".js" dù file
// nguồn là ".ts".
// ---------------------------------------------------------------------------
import { posts, orders } from './data.js';
import type { Post, Order } from './types.js';
import {
  createPost,
  toResponseDto,
  StatusEnum,
  NumEnum,
  enumValue,
  unionValue,
  toPostId,
  toUserId,
  findPost,
} from './model.js';
import type { CreatePostDto } from './model.js';
import { confirm, complete, cancel, describe } from './order.js';
import type { PendingOrder, CompletedOrder } from './order.js';

const postList: Post[] = posts;
const orderList: Order[] = orders;

console.log('Nạp dữ liệu thành công.');
console.log(`posts  : ${postList.length}`);
console.log(`orders : ${orderList.length}`);

// ===== Bài 1: tách kiểu vào và kiểu ra =====
console.log('');
console.log('--- Bài 1: CreatePostDto và PostResponseDto ---');

const dto: CreatePostDto = { title: 'Ban phim co', price: 650000, sellerId: 'u2', categoryId: 'c2' };
const created = createPost(dto, 'p11');
console.log('tin mới        :', created.id, '| status =', created.status);

// Thêm id vào đối tượng truyền cho createPost bị chặn ngay lúc biên dịch:
// @ts-expect-error TS2353: 'id' không tồn tại trong CreatePostDto
createPost({ id: 'p12', title: 'Thu', price: 1000, sellerId: 'u1', categoryId: 'c1' }, 'p12');

const response = toResponseDto(postList[4]);
console.log('DTO của p5     :', response);
console.log('categoryName   :', response.categoryName);
console.log('sellerName     :', response.sellerName);
console.log('số trường DTO  :', Object.keys(response).length);

// ===== Bài 2: enum và union literal =====
console.log('');
console.log('--- Bài 2: enum và union literal ---');
console.log('biến kiểu enum   :', enumValue);
console.log('biến kiểu union  :', unionValue);
console.log('NumEnum[1]       :', NumEnum[1]);
console.log("StatusEnum['available'] (tra ngược):", (StatusEnum as Record<string, string>)['available']);

// ===== Bài 3 (nâng cao): vòng đời đơn mua =====
console.log('');
console.log('--- Bài 3: vòng đời đơn mua ---');

const pending: PendingOrder = { id: 'o7', postId: 'p5', buyerId: 'u2', amount: 150000, status: 'pending' };
const confirmed = confirm(pending, '2026-01-10T09:00');
const completed: CompletedOrder = complete(confirmed, '2026-01-12T15:30');
const cancelled = cancel(pending, 'người mua đổi ý');

console.log(describe(pending));
console.log(describe(confirmed));
console.log(describe(completed));
console.log(describe(cancelled));

// Đơn đã hoàn tất không thể đưa vào confirm:
// @ts-expect-error TS2345: 'CompletedOrder' không gán được cho tham số kiểu 'PendingOrder'
confirm(completed, '2026-01-13T08:00');

// ===== Bài 4 (nâng cao): branded type =====
console.log('');
console.log('--- Bài 4: branded type ---');

const postId = toPostId('p7');
const userId = toUserId('u4');
console.log('findPost(toPostId(p7)):', findPost(postId)?.title);

// @ts-expect-error TS2345: 'UserId' không gán được cho tham số kiểu 'PostId'
findPost(userId);

// @ts-expect-error TS2345: chuỗi thường không phải là PostId
findPost('p7');

// (d) lúc chạy PostId vẫn chỉ là một chuỗi thường
console.log('postId.length :', postId.length);
console.log('nối chuỗi     :', 'Mã tin: ' + postId);
