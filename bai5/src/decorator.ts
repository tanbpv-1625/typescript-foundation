// ---------------------------------------------------------------------------
// decorator.ts — các decorator của topic "Decorators"
// Dự án dùng hệ decorator cũ (experimentalDecorators) — cùng hệ với NestJS.
// ---------------------------------------------------------------------------
import 'reflect-metadata';

// ===== Bài 1 (a): decorator phương thức, nhận đủ ba đối số =====
// Decorator chạy MỘT LẦN lúc lớp được định nghĩa và chỉ thay descriptor.value
// bằng hàm bọc. Dòng console.log nằm trong hàm bọc nên chỉ chạy khi phương
// thức được gọi.
export function LogCall(
  target: object,
  propertyKey: string | symbol,
  descriptor: PropertyDescriptor,
): PropertyDescriptor {
  const original = descriptor.value as (...args: unknown[]) => unknown;

  // Phải là function thường để this là thể hiện đang gọi phương thức.
  // Đổi thành arrow function thì this lấy theo phạm vi module (undefined)
  // và chương trình dừng với TypeError: Cannot read properties of undefined.
  descriptor.value = function (this: unknown, ...args: unknown[]) {
    console.log(`[log] gọi ${String(propertyKey)} với ${args.length} đối số`);
    return original.apply(this, args);
  };

  return descriptor;
}

// ===== Bài 2 (a): decorator lớp có tham số (decorator factory) =====
export const SERVICE_NAME_KEY = 'service:name';

export function Service(name: string): ClassDecorator {
  return (target) => {
    Reflect.defineMetadata(SERVICE_NAME_KEY, name, target);
  };
}

// ===== Bài 3 (nâng cao): decorator thuộc tính và kiểm tra theo QT5 =====
export const REQUIRED_KEY = 'validation:required';

// (a) Với thuộc tính của thể hiện, target là prototype của lớp nên metadata
// được ghi vào target.constructor (chính là lớp).
export function Required(target: object, propertyKey: string | symbol): void {
  const existing: string[] = Reflect.getMetadata(REQUIRED_KEY, target.constructor) ?? [];
  Reflect.defineMetadata(REQUIRED_KEY, [...existing, String(propertyKey)], target.constructor);
}

export function requiredFields(obj: object): string[] {
  return Reflect.getMetadata(REQUIRED_KEY, obj.constructor) ?? [];
}

// (c) QT5: tiêu đề không rỗng, giá phải là số dương
export function validate(obj: object): string[] {
  const errors: string[] = [];
  const record = obj as Record<string, unknown>;

  for (const field of requiredFields(obj)) {
    const value = record[field];
    if (value === undefined || value === null) {
      errors.push(`${field}: thiếu`);
    } else if (typeof value === 'string' && value.trim() === '') {
      errors.push(`${field}: rỗng`);
    } else if (typeof value === 'number' && value <= 0) {
      errors.push(`${field}: phải dương`);
    }
  }

  return errors;
}
