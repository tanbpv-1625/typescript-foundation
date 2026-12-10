// ---------------------------------------------------------------------------
// index.ts — Bài 5 "Decorators". Chạy bằng: npm start
// Lệnh start chạy "tsc && node dist/index.js" chứ KHÔNG dùng tsx - vì tsx
// (esbuild) không sinh metadata của emitDecoratorMetadata. Chi tiết ở Bài 4.
// ---------------------------------------------------------------------------
import 'reflect-metadata';
import { posts, orders } from './data.js';
import type { Post, Order } from './types.js';
import { SERVICE_NAME_KEY, requiredFields, validate } from './decorator.js';
import { PostService, NewPost, PriceService } from './service.js';

const postList: Post[] = posts;
const orderList: Order[] = orders;

console.log('Nạp dữ liệu thành công.');
console.log(`posts  : ${postList.length}`);
console.log(`orders : ${orderList.length}`);
console.log(`reflect-metadata: ${typeof Reflect.getMetadata === 'function' ? 'đã nạp' : 'CHƯA nạp'}`);

// ===== Bài 1: decorator ghi log cho phương thức =====
console.log('');
console.log('--- Bài 1: @LogCall ---');

const service = new PostService(postList);
console.log('đã tạo thể hiện PostService (chưa có dòng [log] nào)');

const available = service.byStatus('available');
console.log(available.length);

// ===== Bài 2: decorator lớp có tham số =====
console.log('');
console.log('--- Bài 2: @Service ---');
console.log(Reflect.getMetadata(SERVICE_NAME_KEY, PostService));

// ===== Bài 3 (nâng cao): decorator thuộc tính và kiểm tra theo QT5 =====
console.log('');
console.log('--- Bài 3: @Required và validate ---');

const emptyPost = new NewPost();
console.log('trường bắt buộc :', requiredFields(emptyPost));
console.log('bản ghi rỗng    :', validate(emptyPost));

const filledPost = new NewPost();
filledPost.title = 'Ban phim co';
filledPost.price = 650000;
const filledErrors = validate(filledPost);
console.log('bản ghi đã điền :', filledErrors, '| số lỗi =', filledErrors.length);

// ===== Bài 4 (nâng cao): emitDecoratorMetadata và công cụ chạy =====
console.log('');
console.log('--- Bài 4: design:paramtypes ---');

const priceService = new PriceService();
console.log(priceService.label(150000, 'VND'));

// Ba đối số: khóa, prototype của lớp, tên phương thức.
// tsc (emitDecoratorMetadata) sinh ra [Number, String]; tsx/esbuild không sinh
// metadata này nên kết quả là undefined — vì vậy dùng ?. thay vì gọi thẳng .map().
const paramTypes: (new (...args: never[]) => unknown)[] | undefined = Reflect.getMetadata(
  'design:paramtypes',
  PriceService.prototype,
  'label',
);
console.log('design:paramtypes:', paramTypes?.map((ctor) => ctor.name));
