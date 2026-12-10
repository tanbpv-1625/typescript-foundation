// Bài 3 (c) — đổi `await null` thành `await Promise.resolve()`
// Kết quả: thứ tự sáu dòng KHÔNG đổi, vì await một Promise gốc đã resolve
// cũng chỉ tốn đúng một lượt microtask như await một giá trị thường.

console.log('1 đồng bộ');
Promise.resolve().then(() => console.log('4 microtask A'));
queueMicrotask(() => console.log('5 microtask B'));

async function f() {
  console.log('2 đồng bộ trong hàm async');
  await Promise.resolve();
  console.log('6 sau await');
}

f();
console.log('3 đồng bộ cuối');
