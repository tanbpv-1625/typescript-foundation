// ---------------------------------------------------------------------------
// service.ts — lớp dịch vụ tin đăng và các lớp minh họa decorator
// ---------------------------------------------------------------------------
import { LogCall, Required, Service } from './decorator.js';
import type { Post, PostStatus } from './types.js';

// Bài 1 (b) + Bài 2 (b)
@Service('tin-dang')
export class PostService {
  constructor(private readonly posts: Post[]) {}

  @LogCall
  byStatus(s: PostStatus): Post[] {
    return this.posts.filter((p) => p.status === s);
  }
}

// Bài 3 (b): title và price bắt buộc theo QT5, status không gắn decorator
export class NewPost {
  @Required
  title = '';

  @Required
  price = 0;

  status: PostStatus = 'available';
}

// Bài 4 (a): phương thức nhận hai tham số kiểu number và string
export class PriceService {
  @LogCall
  label(price: number, currency: string): string {
    return `${price.toLocaleString('vi-VN')} ${currency}`;
  }
}
