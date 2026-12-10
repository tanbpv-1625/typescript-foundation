// ---------------------------------------------------------------------------
// model.ts — tách kiểu vào/ra, so sánh enum với union literal, branded type
// ---------------------------------------------------------------------------
import { categories, posts, users } from './data.js';
import type { Category, Post, User } from './types.js';

const postList: Post[] = posts;
const categoryList: Category[] = categories;
const userList: User[] = users;

// ===== Bài 1: tách kiểu vào và kiểu ra =====

// (a) Dữ liệu client gửi lên khi tạo tin: không có id và status (do hệ thống cấp)
export type CreatePostDto = Omit<Post, 'id' | 'status'>;

// (b) Dữ liệu trả ra: bốn trường của Post giao với hai trường tên đã tra sẵn
export type PostResponseDto = Pick<Post, 'id' | 'title' | 'price' | 'status'> & {
  categoryName: string;
  sellerName: string;
};

// (c) Tin mới luôn bắt đầu ở trạng thái available
export function createPost(dto: CreatePostDto, id: string): Post {
  return {
    id,
    title: dto.title,
    price: dto.price,
    sellerId: dto.sellerId,
    categoryId: dto.categoryId,
    status: 'available',
  };
}

// (d) Tra tên danh mục và tên người bán; không tìm thấy thì điền "không rõ"
export function toResponseDto(p: Post): PostResponseDto {
  const category = categoryList.find((c) => c.id === p.categoryId);
  const seller = userList.find((u) => u.id === p.sellerId);
  return {
    id: p.id,
    title: p.title,
    price: p.price,
    status: p.status,
    categoryName: category?.name ?? 'không rõ',
    sellerName: seller?.name ?? 'không rõ',
  };
}

// ===== Bài 2: enum và union literal sinh ra gì =====

// (a) Cùng ba giá trị, hai cách khai báo
export enum StatusEnum {
  Available = 'available',
  Reserved = 'reserved',
  Sold = 'sold',
}

export type StatusUnion = 'available' | 'reserved' | 'sold';

export const enumValue: StatusEnum = StatusEnum.Available;
export const unionValue: StatusUnion = 'available';

// (c) enum số có ánh xạ ngược từ số về tên thành viên
export enum NumEnum {
  Low,
  Medium,
  High,
}

// (d) Kết luận: trạng thái tin đăng nên dùng union literal. Union literal không
// sinh dòng JavaScript nào (enum chuỗi ba thành viên sinh sáu dòng: một biến và
// một hàm tự gọi), lại khớp thẳng với chuỗi trong dữ liệu/JSON nên không cần
// chuyển đổi. Trình biên dịch vẫn kiểm tra đủ nhánh và gợi ý giá trị như enum;
// chỉ nên chọn enum khi thật sự cần một đối tượng tồn tại lúc chạy để duyệt.

// ===== Bài 4 (nâng cao): branded type cho định danh =====

// (a) Gắn "nhãn" chỉ tồn tại ở mức kiểu để hai loại id không lẫn vào nhau
export type Brand<T, B extends string> = T & { readonly __brand: B };

export type PostId = Brand<string, 'PostId'>;
export type UserId = Brand<string, 'UserId'>;

// (b) Hai hàm chuyển đổi — chỗ duy nhất được phép dùng as
export function toPostId(id: string): PostId {
  return id as PostId;
}

export function toUserId(id: string): UserId {
  return id as UserId;
}

// (c) Chỉ nhận PostId: truyền UserId hay chuỗi thường đều bị chặn lúc biên dịch
export function findPost(id: PostId): Post | undefined {
  return postList.find((p) => p.id === id);
}
