// ---------------------------------------------------------------------------
// stats.ts
// File này CÓ CHỦ ĐÍCH viết lỏng: chạy được nhưng tiềm ẩn sai sót.
// Bài 1 yêu cầu bật "strict" trong tsconfig.json để các lỗi đó lộ ra, rồi sửa.
// Không xóa file, chỉ sửa theo yêu cầu đề bài.
// ---------------------------------------------------------------------------
import { posts, categories } from './data.js';
import type { Post, PostStatus } from './types.js';

const postList: Post[] = posts;

// (1) Đã sửa TS7006: khai kiểu cho tham số bằng PostStatus có sẵn
export function filterByStatus(status: PostStatus): Post[] {
  return postList.filter((p) => p.status === status);
}

// (2) Đã sửa TS18048: find có thể trả về undefined nên xử lý nhánh không tìm thấy
export function categoryName(categoryId: string): string {
  const category = categories.find((c) => c.id === categoryId);
  if (!category) return 'không rõ';
  return category.name;
}

// (3) Đã sửa TS2532 (lộ ra khi bật noUncheckedIndexedAccess): với cờ này
// sorted[0] có kiểu Post | undefined nên phải xử lý trường hợp mảng rỗng
export function mostExpensivePost(list: Post[]): string {
  const sorted = [...list].sort((a, b) => b.price - a.price);
  const first = sorted[0];
  if (!first) return 'không có tin';
  return first.title;
}
