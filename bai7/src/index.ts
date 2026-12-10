// ---------------------------------------------------------------------------
// index.ts
// File kiểm tra môi trường. Chạy bằng: npm start
// ---------------------------------------------------------------------------
import { posts } from './data.js';
import { filterByStatus, categoryName, mostExpensivePost } from './stats.js';

console.log('Nạp dữ liệu thành công.');
console.log(`posts           : ${posts.length}`);
console.log(`tin available   : ${filterByStatus('available').length}`);
console.log(`tên danh mục c2 : ${categoryName('c2')}`);
console.log(`tin đắt nhất    : ${mostExpensivePost(posts)}`);
