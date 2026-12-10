// ---------------------------------------------------------------------------
// data.ts
// Học liệu kèm theo: học phần TypeScript - nhóm 2 "Type system".
// Dùng chung cho toàn bộ bài tập ở phần Bài thực hành của topic này.
//
// Mục đích: cung cấp dữ liệu CỐ ĐỊNH của hệ thống mua bán đồ cũ, CHƯA khai báo
// kiểu tường minh. Nhiệm vụ của học viên là viết các kiểu trong src/types.ts
// rồi gán dữ liệu này vào kiểu đó.
//
// Cách chạy: npm run check  (biên dịch kiểm kiểu, không sinh file)
//            npm start      (chạy src/index.ts)
//
// Cấu trúc kết quả: 5 mảng được export - users, categories, posts, orders,
// reviews - đặt tên thuộc tính theo Hồ sơ Mini-project mục 4 (camelCase).
// Các trường trạng thái dùng hậu tố "as const" để giữ nguyên giá trị chuỗi
// cụ thể, phục vụ việc gán vào union literal type ở Bài 1.
// ---------------------------------------------------------------------------

export const users = [
  { id: 'u1', name: 'An', email: 'an@example.com', rating: 5 },
  { id: 'u2', name: 'Binh', email: 'binh@example.com', rating: 0 },
  { id: 'u3', name: 'Chi', email: 'chi@example.com', rating: 4 },
  { id: 'u4', name: 'Dung', email: 'dung@example.com', rating: 0 },
  { id: 'u5', name: 'Ha', email: 'ha@example.com', rating: 5 },
  { id: 'u6', name: 'Khoa', email: 'khoa@example.com', rating: 0 },
];

export const categories = [
  { id: 'c1', name: 'Xe co', slug: 'xe-co' },
  { id: 'c2', name: 'Do dien tu', slug: 'do-dien-tu' },
  { id: 'c3', name: 'Noi that', slug: 'noi-that' },
  { id: 'c4', name: 'Sach', slug: 'sach' },
];

export const posts = [
  { id: 'p1', title: 'Xe dap Martin 107', price: 1200000, status: 'sold' as const, sellerId: 'u1', categoryId: 'c1' },
  { id: 'p2', title: 'iPhone 11 64GB', price: 5500000, status: 'available' as const, sellerId: 'u1', categoryId: 'c2' },
  { id: 'p3', title: 'Ban lam viec go thong', price: 800000, status: 'reserved' as const, sellerId: 'u2', categoryId: 'c3' },
  { id: 'p4', title: 'Ghe cong thai hoc', price: 1950000, status: 'reserved' as const, sellerId: 'u2', categoryId: 'c3' },
  { id: 'p5', title: 'Sach Clean Code', price: 150000, status: 'available' as const, sellerId: 'u3', categoryId: 'c4' },
  { id: 'p6', title: 'Tai nghe Sony XM3', price: 2400000, status: 'sold' as const, sellerId: 'u3', categoryId: 'c2' },
  { id: 'p7', title: 'Xe may Wave Alpha', price: 9800000, status: 'available' as const, sellerId: 'u4', categoryId: 'c1' },
  { id: 'p8', title: 'Man hinh Dell 24 inch', price: 1700000, status: 'available' as const, sellerId: 'u4', categoryId: 'c2' },
  { id: 'p9', title: 'Ke sach 5 tang', price: 450000, status: 'sold' as const, sellerId: 'u5', categoryId: 'c3' },
  { id: 'p10', title: 'Sach Refactoring', price: 220000, status: 'available' as const, sellerId: 'u5', categoryId: 'c4' },
];

export const orders = [
  { id: 'o1', postId: 'p1', buyerId: 'u3', amount: 1200000, status: 'completed' as const },
  { id: 'o2', postId: 'p6', buyerId: 'u2', amount: 2400000, status: 'completed' as const },
  { id: 'o3', postId: 'p9', buyerId: 'u1', amount: 450000, status: 'completed' as const },
  { id: 'o4', postId: 'p4', buyerId: 'u6', amount: 1950000, status: 'confirmed' as const },
  { id: 'o5', postId: 'p2', buyerId: 'u5', amount: 5500000, status: 'cancelled' as const },
  { id: 'o6', postId: 'p3', buyerId: 'u6', amount: 800000, status: 'pending' as const },
];

export const reviews = [
  { id: 'r1', orderId: 'o1', reviewerId: 'u3', revieweeId: 'u1', stars: 5, comment: 'Giao dung hen' },
  { id: 'r2', orderId: 'o2', reviewerId: 'u2', revieweeId: 'u3', stars: 4 },
  { id: 'r3', orderId: 'o3', reviewerId: 'u1', revieweeId: 'u5', stars: 5, comment: 'Nguoi ban nhiet tinh' },
];
