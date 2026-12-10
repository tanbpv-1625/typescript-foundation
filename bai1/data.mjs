// ---------------------------------------------------------------------------
// data.mjs
// Học liệu kèm theo: học phần TypeScript - nhóm 1 "JavaScript cốt lõi cho
// TypeScript". Dùng chung cho toàn bộ bài tập ở phần Bài thực hành.
//
// Mục đích: cung cấp một bộ dữ liệu CỐ ĐỊNH (không random) mô phỏng hệ thống
// mua bán đồ cũ, để mọi học viên chạy ra cùng một kết quả và đối chiếu được
// với dòng "Yêu cầu kiểm chứng" trong đề bài.
//
// Cách chạy: node data.mjs (in bảng tóm tắt để kiểm tra đã nạp đúng)
// Yêu cầu: Node.js >= 22, package.json có "type": "module"
//
// Cấu trúc kết quả: 5 mảng được export - users, categories, posts, orders,
// reviews - đặt tên thuộc tính theo Hồ sơ Mini-project mục 4 (camelCase).
// Quy tắc nghiệp vụ tham chiếu theo ký hiệu QT1-QT7 của Hồ sơ Mini-project.
// ---------------------------------------------------------------------------

export const users = [
  { id: 'u1', name: 'An', email: 'an@example.com', rating: 5.0 },
  { id: 'u2', name: 'Binh', email: 'binh@example.com', rating: 0 },
  { id: 'u3', name: 'Chi', email: 'chi@example.com', rating: 4.0 },
  { id: 'u4', name: 'Dung', email: 'dung@example.com', rating: 0 },
  { id: 'u5', name: 'Ha', email: 'ha@example.com', rating: 5.0 },
  { id: 'u6', name: 'Khoa', email: 'khoa@example.com', rating: 0 },
];

export const categories = [
  { id: 'c1', name: 'Xe co', slug: 'xe-co' },
  { id: 'c2', name: 'Do dien tu', slug: 'do-dien-tu' },
  { id: 'c3', name: 'Noi that', slug: 'noi-that' },
  { id: 'c4', name: 'Sach', slug: 'sach' },
];

// status: available | reserved | sold. price: số nguyên, đơn vị VND.
export const posts = [
  { id: 'p1', title: 'Xe dap Martin 107', price: 1200000, status: 'sold', sellerId: 'u1', categoryId: 'c1' },
  { id: 'p2', title: 'iPhone 11 64GB', price: 5500000, status: 'available', sellerId: 'u1', categoryId: 'c2' },
  { id: 'p3', title: 'Ban lam viec go thong', price: 800000, status: 'reserved', sellerId: 'u2', categoryId: 'c3' },
  { id: 'p4', title: 'Ghe cong thai hoc', price: 1950000, status: 'reserved', sellerId: 'u2', categoryId: 'c3' },
  { id: 'p5', title: 'Sach Clean Code', price: 150000, status: 'available', sellerId: 'u3', categoryId: 'c4' },
  { id: 'p6', title: 'Tai nghe Sony XM3', price: 2400000, status: 'sold', sellerId: 'u3', categoryId: 'c2' },
  { id: 'p7', title: 'Xe may Wave Alpha', price: 9800000, status: 'available', sellerId: 'u4', categoryId: 'c1' },
  { id: 'p8', title: 'Man hinh Dell 24 inch', price: 1700000, status: 'available', sellerId: 'u4', categoryId: 'c2' },
  { id: 'p9', title: 'Ke sach 5 tang', price: 450000, status: 'sold', sellerId: 'u5', categoryId: 'c3' },
  { id: 'p10', title: 'Sach Refactoring', price: 220000, status: 'available', sellerId: 'u5', categoryId: 'c4' },
];

// status: pending | confirmed | completed | cancelled.
// amount chốt theo giá tin lúc đặt mua.
export const orders = [
  { id: 'o1', postId: 'p1', buyerId: 'u3', amount: 1200000, status: 'completed' },
  { id: 'o2', postId: 'p6', buyerId: 'u2', amount: 2400000, status: 'completed' },
  { id: 'o3', postId: 'p9', buyerId: 'u1', amount: 450000, status: 'completed' },
  { id: 'o4', postId: 'p4', buyerId: 'u6', amount: 1950000, status: 'confirmed' },
  { id: 'o5', postId: 'p2', buyerId: 'u5', amount: 5500000, status: 'cancelled' },
  { id: 'o6', postId: 'p3', buyerId: 'u6', amount: 800000, status: 'pending' },
];

// stars: 1-5. Mỗi orderId chỉ có một Review (QT6).
export const reviews = [
  { id: 'r1', orderId: 'o1', reviewerId: 'u3', revieweeId: 'u1', stars: 5, comment: 'Giao dung hen' },
  { id: 'r2', orderId: 'o2', reviewerId: 'u2', revieweeId: 'u3', stars: 4, comment: 'Hang dung mo ta' },
  { id: 'r3', orderId: 'o3', reviewerId: 'u1', revieweeId: 'u5', stars: 5, comment: 'Nguoi ban nhiet tinh' },
];

// --- Tự kiểm tính nhất quán nghiệp vụ (mọi truy vấn kỳ vọng trả về 0) -------
function selfCheck() {
  const errors = [];

  // QT1: không ai đặt mua tin của chính mình
  const selfPurchases = orders.filter((o) => {
    const post = posts.find((p) => p.id === o.postId);
    return post.sellerId === o.buyerId;
  });
  if (selfPurchases.length !== 0) errors.push(`QT1: ${selfPurchases.length} đơn tự mua`);

  // QT3: mỗi tin có tối đa một đơn đang hoạt động
  const activeOrders = orders.filter((o) => ['pending', 'confirmed'].includes(o.status));
  const duplicates = activeOrders.length - new Set(activeOrders.map((o) => o.postId)).size;
  if (duplicates !== 0) errors.push(`QT3: ${duplicates} tin có hơn một đơn đang hoạt động`);

  // QT5: giá phải là số nguyên dương, tiêu đề không rỗng
  const invalidPrices = posts.filter((p) => !Number.isInteger(p.price) || p.price <= 0 || !p.title);
  if (invalidPrices.length !== 0) errors.push(`QT5: ${invalidPrices.length} tin sai giá hoặc tiêu đề`);

  // QT6: chỉ đánh giá đơn completed, mỗi đơn một lần
  const invalidReviews = reviews.filter((r) => {
    const order = orders.find((o) => o.id === r.orderId);
    return !order || order.status !== 'completed';
  });
  const duplicateReviews = reviews.length - new Set(reviews.map((r) => r.orderId)).size;
  if (invalidReviews.length !== 0) errors.push(`QT6: ${invalidReviews.length} review không gắn đơn completed`);
  if (duplicateReviews !== 0) errors.push(`QT6: ${duplicateReviews} đơn bị đánh giá hai lần`);

  return errors;
}

// --- Chạy trực tiếp: in bảng tóm tắt --------------------------------------
if (import.meta.filename === process.argv[1]) {
  const errors = selfCheck();
  if (errors.length > 0) {
    console.error('Dữ liệu KHÔNG nhất quán:');
    errors.forEach((msg) => console.error('  - ' + msg));
    process.exit(1);
  }

  console.log('Nạp dữ liệu thành công.');
  console.log(`users           : ${users.length}`);
  console.log(`categories      : ${categories.length}`);
  console.log(`posts           : ${posts.length}`);
  console.log(`orders          : ${orders.length}`);
  console.log(`reviews         : ${reviews.length}`);
  console.log(`posts available : ${posts.filter((p) => p.status === 'available').length}`);
  console.log(`orders completed: ${orders.filter((o) => o.status === 'completed').length}`);
  console.log('Tự kiểm QT1/QT3/QT5/QT6: không phát hiện vi phạm.');
  console.log('');
  console.log('Bước tiếp theo: tạo file exercise1.mjs trong cùng thư mục, thêm dòng');
  console.log("  import { posts, categories } from './data.mjs';");
  console.log('rồi làm Bài 1 ở phần Bài thực hành. Chạy bằng: node exercise1.mjs');
}
