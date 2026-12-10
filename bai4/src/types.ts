// ---------------------------------------------------------------------------
// types.ts
// Học liệu kèm theo: học phần TypeScript - nhóm 4 "Async typing và modules".
// Đây là kết quả của Bài 1 thuộc topic "Type system" (nhóm 2), được cung cấp
// sẵn để topic này tập trung vào phần bất đồng bộ. Không cần sửa file này.
// ---------------------------------------------------------------------------

export type PostStatus = 'available' | 'reserved' | 'sold';
export type OrderStatus = 'pending' | 'confirmed' | 'completed' | 'cancelled';

export interface User {
  readonly id: string;
  name: string;
  email: string;
  rating: number;
}

export interface Category {
  readonly id: string;
  name: string;
  slug: string;
}

export interface Post {
  readonly id: string;
  title: string;
  price: number;
  status: PostStatus;
  sellerId: string;
  categoryId: string;
}

export interface Order {
  readonly id: string;
  postId: string;
  buyerId: string;
  amount: number;
  status: OrderStatus;
}

export interface Review {
  readonly id: string;
  orderId: string;
  reviewerId: string;
  revieweeId: string;
  stars: number;
  comment?: string;
}
