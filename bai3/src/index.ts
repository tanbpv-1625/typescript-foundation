// ---------------------------------------------------------------------------
// index.ts — Bài 3 "Generics". Chạy bằng: npm start
// Lưu ý: với cấu hình NodeNext, đường dẫn import phải ghi đuôi ".js" dù file
// nguồn là ".ts".
// ---------------------------------------------------------------------------
import { posts, orders } from './data.js';
import type { Post, Order } from './types.js';
import { findById, pluck, paginate, createOrder, parseJson } from './generic.js';
import type { ApiResponse, ParamsOf, ReturnOf } from './generic.js';
import { PostRepository } from './repository.js';

const postList: Post[] = posts;
const orderList: Order[] = orders;

console.log('Nạp dữ liệu thành công.');
console.log(`posts  : ${postList.length}`);
console.log(`orders : ${orderList.length}`);

// ===== Bài 1: hàm generic có ràng buộc =====
console.log('');
console.log('--- Bài 1: findById, pluck, ApiResponse ---');

// (d) cùng một hàm, T được suy ra là Post rồi Order
console.log('findById(posts, p5)  :', findById(postList, 'p5')?.title);
console.log('findById(orders, o4) :', findById(orderList, 'o4')?.status);

// (e) pluck trả về number[] và OrderStatus[]
const prices = pluck(postList, 'price');
const statuses = pluck(orderList, 'status');
console.log('số giá               :', prices.length);
console.log('giá đầu tiên         :', prices[0]);
console.log('số trạng thái khác nhau:', new Set(statuses).size);

// Thêm tạm dòng dưới sẽ báo
//   TS2345: Argument of type '"unknownKey"' is not assignable to parameter of type 'keyof Post'.
// pluck(postList, 'unknownKey');

// (f) ApiResponse<Post> và ApiResponse dùng kiểu mặc định (null)
const postResponse: ApiResponse<Post> = { ok: true, data: postList[0] };
const emptyResponse: ApiResponse = { ok: true, data: null };
console.log('ApiResponse<Post>    :', postResponse.data.title);
console.log('ApiResponse          :', emptyResponse.data);

// ===== Bài 2: interface generic cho phân trang =====
console.log('');
console.log('--- Bài 2: paginate ---');

// Không khai báo kiểu cho biến nhận kết quả: T vẫn được suy ra là Post
const page2 = paginate(postList, 2, 3);
const page4 = paginate(postList, 4, 3);
console.log('trang 2:', page2.items.map((p) => p.id).join(','), '| total =', page2.total);
console.log('trang 4:', page4.items.map((p) => p.id).join(','), '| còn', page4.items.length, 'phần tử');
console.log('tiêu đề đầu trang 2:', page2.items[0].title);

// ===== Bài 3 (nâng cao): lớp generic Repository =====
console.log('');
console.log('--- Bài 3: Repository ---');

const repo = new PostRepository(postList);
console.log('tổng số bản ghi :', repo.all().length);
console.log('tiêu đề p7      :', repo.byId('p7')?.title);
console.log('tin available   :', repo.byStatus('available').length);

repo.add({ id: 'p11', title: 'Ban phim co', price: 650000, status: 'available', sellerId: 'u2', categoryId: 'c2' });
console.log('sau khi thêm    :', repo.all().length, '/', repo.byStatus('available').length);

// Sửa mảng do all() trả về không làm đổi dữ liệu trong kho
const snapshot = repo.all();
snapshot.pop();
snapshot.pop();
console.log('sửa mảng từ all():', snapshot.length, '| trong kho vẫn là', repo.all().length);

// ===== Bài 4 (nâng cao): infer và giới hạn suy luận kiểu =====
console.log('');
console.log('--- Bài 4: infer ---');

// (b) ParamsOf<typeof createOrder> = [postId: string, buyerId: string, amount: number]
const args: ParamsOf<typeof createOrder> = ['p5', 'u2', 150000];
const newOrder: ReturnOf<typeof createOrder> = createOrder(...args);
console.log('độ dài tuple    :', args.length);
console.log('đơn trả về      :', newOrder);

// Cùng kết quả với Parameters<> của thư viện chuẩn: gán qua lại được cả hai chiều
const stdArgs: Parameters<typeof createOrder> = args;
const myArgs: ParamsOf<typeof createOrder> = stdArgs;
console.log('giống Parameters<>:', myArgs === args);

// (c) parseJson: không chỉ định kiểu thì T là unknown
const json = JSON.stringify(postList[4]);
const a = parseJson(json);
// @ts-expect-error TS18046: 'a' is of type 'unknown'
console.log('không chỉ định kiểu:', a.title);

const b = parseJson<Post>(json);
console.log('parseJson<Post>    :', b.title);
