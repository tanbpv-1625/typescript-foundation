// ---------------------------------------------------------------------------
// repository.ts — Bài 3 (nâng cao): lớp generic Repository
// ---------------------------------------------------------------------------
import type { Post, PostStatus } from './types.js';

// (a) Kho dữ liệu dùng chung cho mọi thực thể có id
export class Repository<T extends { id: string }> {
  protected items: T[];

  constructor(initial: T[]) {
    // Sao chép để kho không dùng chung mảng với nơi gọi
    this.items = [...initial];
  }

  // Trả về bản sao: sửa mảng kết quả không ảnh hưởng dữ liệu trong kho
  all(): T[] {
    return [...this.items];
  }

  byId(id: string): T | undefined {
    return this.items.find((item) => item.id === id);
  }

  filter(predicate: (item: T) => boolean): T[] {
    return this.items.filter(predicate);
  }

  add(item: T): void {
    this.items.push(item);
  }
}

// (b) Lớp con chốt T = Post và thêm truy vấn riêng của tin đăng
export class PostRepository extends Repository<Post> {
  byStatus(s: PostStatus): Post[] {
    return this.items.filter((post) => post.status === s);
  }
}
