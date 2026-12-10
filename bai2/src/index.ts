// ---------------------------------------------------------------------------
// index.ts — Bài 2 "Type system". Chạy bằng: npm start
// Lưu ý: với cấu hình NodeNext, đường dẫn import phải ghi đuôi ".js" dù file
// nguồn là ".ts" - đây là quy định của Node.js về ES module.
// ---------------------------------------------------------------------------
import { users, categories, posts, orders, reviews } from './data.js';
import type {
  User,
  Category,
  Post,
  Order,
  Review,
  PlaceOrderResult,
  PostPreview,
  PostDraft,
  MyPartial,
  MyReadonly,
  ElementOf,
  EventName,
  PostEventName,
} from './types.js';

// ===== Bài 1 (d): gán năm mảng dữ liệu vào năm biến có kiểu tường minh =====
const userList: User[] = users;
const categoryList: Category[] = categories;
const postList: Post[] = posts;
const orderList: Order[] = orders;
const reviewList: Review[] = reviews;

console.log('Nạp dữ liệu thành công.');
console.log(`users      : ${userList.length}`);
console.log(`categories : ${categoryList.length}`);
console.log(`posts      : ${postList.length}`);
console.log(`orders     : ${orderList.length}`);
console.log(`reviews    : ${reviewList.length}`);

// Bài 1 (f): thêm tạm dòng dưới rồi chạy `npm run check` sẽ nhận
//   error TS2322: Type '"done"' is not assignable to type 'PostStatus'.
// const invalidPost: Post = { id: 'p11', title: 'Thu', price: 1, status: 'done', sellerId: 'u1', categoryId: 'c1' };
// Gán lại id của một Post (ví dụ postList[0].id = 'x') sẽ báo TS2540.

// ===== Bài 2: thu hẹp kiểu trên dữ liệu thật =====
console.log('');
console.log('--- Bài 2: thu hẹp kiểu ---');

// (a) find trả về Post | undefined, phải thu hẹp trước khi đọc thuộc tính
function findPost(id: string): Post | undefined {
  return postList.find((p) => p.id === id);
}

for (const id of ['p5', 'p99']) {
  const found = findPost(id);
  if (found) {
    console.log(`tìm thấy: ${found.title}`);
  } else {
    console.log(`không tìm thấy: ${id}`);
  }
}

// (b) thu hẹp bằng typeof
function describePrice(price: number | string): string {
  if (typeof price === 'number') {
    return `${price.toLocaleString('vi-VN')} VND`;
  }
  return price.trim();
}

console.log(describePrice(150000));
console.log(describePrice('  thỏa thuận  '));

// (c) thu hẹp bằng toán tử in
function recordKind(x: Post | Order): string {
  if ('title' in x) {
    return `tin đăng: ${x.title}`;
  }
  return `đơn mua: ${x.id} (${x.status})`;
}

console.log(recordKind(postList[0]));
console.log(recordKind(orderList[0]));

// (d) thu hẹp bằng trường phân biệt ok
function describeResult(result: PlaceOrderResult): string {
  if (result.ok) {
    // Trong nhánh này result là { ok: true; order: Order } nên đọc được result.order
    return `đặt mua thành công: đơn ${result.order.id}, số tiền ${describePrice(result.order.amount)}`;
  }
  return `đặt mua thất bại: ${result.error}`;
}

console.log(describeResult({ ok: true, order: orderList[5] }));
console.log(describeResult({ ok: false, error: 'QT2' }));

// ===== Bài 3 (nâng cao): kiểu dẫn xuất bằng mapped type =====
console.log('');
console.log('--- Bài 3: mapped type ---');

const preview: PostPreview = { id: 'p5', title: 'Sach Clean Code', price: 150000 };
const draft: PostDraft = { title: 'Ban phim co', price: 650000, sellerId: 'u2', categoryId: 'c2' };
const partialPost: MyPartial<Post> = { title: 'Chi moi co tieu de' };
// Sao chép ra đối tượng mới để thử nghiệm không đụng vào dữ liệu gốc
const frozenPost: MyReadonly<Post> = { ...postList[4] };

// @ts-expect-error TS2741: thiếu trường bắt buộc 'price' của PostPreview
const brokenPreview: PostPreview = { id: 'p6', title: 'Tai nghe Sony XM3' };

// @ts-expect-error TS2540: không gán lại được thuộc tính của MyReadonly<Post>
frozenPost.title = 'Tieu de moi';

console.log('PostPreview      :', preview);
console.log('PostDraft        :', draft);
console.log('MyPartial<Post>  :', partialPost);
// readonly chỉ tồn tại lúc biên dịch: nếu ép qua @ts-expect-error thì lúc chạy phép gán vẫn xảy ra
console.log('MyReadonly<Post> :', frozenPost.title);
console.log('thiếu trường     :', Object.keys(brokenPreview).join(','));

// ===== Bài 4 (nâng cao): conditional type và template literal type =====
console.log('');
console.log('--- Bài 4: conditional type và template literal type ---');

// (a) ElementOf<Post[]> chính là Post
const firstPost: ElementOf<Post[]> = postList[0];
console.log('ElementOf<Post[]>:', firstPost.title);

// (b) PostEventName = 'onAvailable' | 'onReserved' | 'onSold'
const eventNames: PostEventName[] = ['onAvailable', 'onReserved', 'onSold'];
console.log('PostEventName    :', eventNames.join(' | '));

// (c) chữ hoa/thường được kiểm ngay ở mức kiểu
const soldEvent: EventName<'sold'> = 'onSold';

// @ts-expect-error TS2322: Type '"onsold"' is not assignable to type '"onSold"'
const wrongEvent: EventName<'sold'> = 'onsold';

console.log("EventName<'sold'>:", soldEvent, '(giá trị sai bị chặn lúc biên dịch:', wrongEvent + ')');
