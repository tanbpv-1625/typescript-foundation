// Bài 4 — this và prototype

// (a) object seller với một phương thức thường và một arrow function
const seller = {
  name: 'An',
  greet() {
    return `Tôi là ${this?.name}`;
  },
  // Arrow function không có this riêng: nó lấy this của phạm vi bao ngoài,
  // tức this ở cấp module (undefined trong ES module).
  greetArrow: () => `Tôi là ${this?.name}`,
};

// (b) bốn cách gọi
const detached = seller.greet;
const bound = seller.greet.bind(seller);

console.log('1. gọi qua object      :', seller.greet()); // this = seller
console.log('2. gán ra biến rồi gọi :', detached()); // this = undefined (strict mode)
console.log('3. gọi greetArrow      :', seller.greetArrow()); // this của module = undefined
console.log('4. gọi biến đã bind    :', bound()); // this bị buộc = seller

// (c) class và prototype
class Post {
  constructor(title) {
    this.title = title;
  }

  describe() {
    return `Tin: ${this.title}`;
  }
}

const p = new Post('Sach Clean Code');
console.log(Object.getPrototypeOf(p) === Post.prototype); // true: instance trỏ tới Post.prototype
console.log(Object.hasOwn(p, 'describe')); // false: describe nằm trên prototype, không nằm trên instance
console.log(typeof Post); // function: class chỉ là cú pháp trên hàm khởi tạo
