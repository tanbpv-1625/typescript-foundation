// Bài 3 — Thứ tự thực thi (hàng đợi microtask)
//
// Dự đoán trước khi chạy:
//   1 đồng bộ
//   2 đồng bộ trong hàm async
//   3 đồng bộ cuối
//   4 microtask A
//   5 microtask B
//   6 sau await
// Lý do: code đồng bộ chạy hết trước (kể cả phần thân hàm async đứng trước
// await đầu tiên), sau đó mới dọn hàng đợi microtask theo thứ tự xếp hàng:
// .then() -> queueMicrotask -> phần còn lại của f() sau await.

console.log('1 đồng bộ');
Promise.resolve().then(() => console.log('4 microtask A'));
queueMicrotask(() => console.log('5 microtask B'));

async function f() {
  console.log('2 đồng bộ trong hàm async');
  await null;
  console.log('6 sau await');
}

f();
console.log('3 đồng bộ cuối');
