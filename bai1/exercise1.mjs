// Bài 1 — Thống kê tin đăng đang bán
// (a) import dữ liệu
import { posts, categories } from './data.mjs';

// (b) Lọc các tin ở trạng thái available
const availablePosts = posts.filter((post) => post.status === 'available');
console.log('(b) Số tin đang bán:', availablePosts.length);

// (c) destructuring trong callback của map + template literal
const lines = availablePosts.map(({ title, price, categoryId }) => {
  const category = categories.find((c) => c.id === categoryId);
  return `${title} - ${price.toLocaleString('vi-VN')} VND - ${category?.name ?? 'không rõ'}`;
});
console.log('(c) Danh sách tin đang bán:');
lines.forEach((line) => console.log('    ' + line));

// (d) Tổng giá của các tin đang bán bằng reduce
const total = availablePosts.reduce((sum, { price }) => sum + price, 0);
console.log('(d) Tổng giá trị tin đang bán:', total.toLocaleString('vi-VN'));

// (e) Đếm số tin đang bán theo từng categoryId
const countByCategory = availablePosts.reduce((acc, { categoryId }) => {
  acc[categoryId] = (acc[categoryId] ?? 0) + 1;
  return acc;
}, {});
console.log('(e) Số tin theo danh mục:', JSON.stringify(countByCategory));

// (f) Tin có giá cao nhất trong số đang bán
const mostExpensive = availablePosts.reduce((max, post) => (post.price > max.price ? post : max));
console.log('(f) Tin giá cao nhất:', mostExpensive.title, '-', mostExpensive.price);
