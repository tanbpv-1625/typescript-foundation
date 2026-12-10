// ---------------------------------------------------------------------------
// order.ts — Bài 3 (nâng cao): vòng đời đơn mua thành kiểu
// Mỗi trạng thái là một kiểu riêng với dữ liệu riêng, nên trạng thái sai
// (ví dụ đơn pending mà có completedAt) không viết ra được.
// ---------------------------------------------------------------------------

interface OrderBase {
  readonly id: string;
  postId: string;
  buyerId: string;
  amount: number;
}

// (a) Bốn kiểu cho bốn trạng thái
export interface PendingOrder extends OrderBase {
  status: 'pending';
}

export interface ConfirmedOrder extends OrderBase {
  status: 'confirmed';
  confirmedAt: string;
}

export interface CompletedOrder extends OrderBase {
  status: 'completed';
  completedAt: string;
}

export interface CancelledOrder extends OrderBase {
  status: 'cancelled';
  reason: string;
}

export type OrderState = PendingOrder | ConfirmedOrder | CompletedOrder | CancelledOrder;

// (b) Chuyển trạng thái: kiểu tham số quyết định được phép đi từ đâu
export function confirm(order: PendingOrder, at: string): ConfirmedOrder {
  return {
    id: order.id,
    postId: order.postId,
    buyerId: order.buyerId,
    amount: order.amount,
    status: 'confirmed',
    confirmedAt: at,
  };
}

export function complete(order: ConfirmedOrder, at: string): CompletedOrder {
  return {
    id: order.id,
    postId: order.postId,
    buyerId: order.buyerId,
    amount: order.amount,
    status: 'completed',
    completedAt: at,
  };
}

export function cancel(order: PendingOrder | ConfirmedOrder, reason: string): CancelledOrder {
  return {
    id: order.id,
    postId: order.postId,
    buyerId: order.buyerId,
    amount: order.amount,
    status: 'cancelled',
    reason,
  };
}

// (c) Exhaustive check: thiếu một nhánh case thì phép gán vào never báo TS2322
export function describe(order: OrderState): string {
  switch (order.status) {
    case 'pending':
      return `đơn ${order.id}: chờ người bán xác nhận`;
    case 'confirmed':
      return `đơn ${order.id}: đã xác nhận lúc ${order.confirmedAt}`;
    case 'completed':
      return `đơn ${order.id}: hoàn tất lúc ${order.completedAt}`;
    case 'cancelled':
      return `đơn ${order.id}: đã hủy, lý do: ${order.reason}`;
    default: {
      const unreachable: never = order;
      return unreachable;
    }
  }
}
