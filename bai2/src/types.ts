// ---------------------------------------------------------------------------
// types.ts — Bài 1: mô hình hóa 5 thực thể của hệ thống mua bán đồ cũ
// ---------------------------------------------------------------------------

// (b) Hai union literal cho trạng thái, dùng lại trong Post và Order
export type PostStatus = 'available' | 'reserved' | 'sold';
export type OrderStatus = 'pending' | 'confirmed' | 'completed' | 'cancelled';

// (a) + (c) Năm thực thể: id là readonly, comment của Review là optional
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

// ---------------------------------------------------------------------------
// Bài 2 (d) — kết quả đặt mua: union hai nhánh, trường phân biệt là `ok`
// ---------------------------------------------------------------------------
export type PlaceOrderResult =
  | { ok: true; order: Order }
  | { ok: false; error: string };

// ---------------------------------------------------------------------------
// Bài 3 (nâng cao) — kiểu dẫn xuất bằng mapped type
// ---------------------------------------------------------------------------

// (a) Dẫn xuất từ Post bằng utility có sẵn
export type PostPreview = Pick<Post, 'id' | 'title' | 'price'>;
export type PostDraft = Omit<Post, 'id' | 'status'>;

// (b) Tự viết lại Partial và Readonly bằng mapped type
export type MyPartial<T> = {
  [K in keyof T]?: T[K];
};

export type MyReadonly<T> = {
  readonly [K in keyof T]: T[K];
};

// ---------------------------------------------------------------------------
// Bài 4 (nâng cao) — conditional type và template literal type
// ---------------------------------------------------------------------------

// (a) Lấy kiểu phần tử của một mảng bằng infer
export type ElementOf<T> = T extends (infer E)[] ? E : never;

// (b) Sinh tên sự kiện dạng on + Capitalize
export type EventName<T extends string> = `on${Capitalize<T>}`;

// 'onAvailable' | 'onReserved' | 'onSold'
export type PostEventName = EventName<PostStatus>;
