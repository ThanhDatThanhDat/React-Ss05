var Rectangle = /** @class */ (function () {
    function Rectangle(width, height) {
        this.width = width;
        this.height = height;
    }
    // Getter và Setter cho width
    Rectangle.prototype.getWidth = function () {
        return this.width;
    };
    Rectangle.prototype.setWidth = function (width) {
        this.width = width;
    };
    // Getter và Setter cho height
    Rectangle.prototype.getHeight = function () {
        return this.height;
    };
    Rectangle.prototype.setHeight = function (height) {
        this.height = height;
    };
    // Tính diện tích
    Rectangle.prototype.getArea = function () {
        return this.width * this.height;
    };
    // Tính chu vi
    Rectangle.prototype.getPerimeter = function () {
        return 2 * (this.width + this.height);
    };
    return Rectangle;
}());
var rect = new Rectangle(5, 10);
console.log("=== Thông tin ban đầu ===");
console.log("Chiều rộng:", rect.getWidth());
console.log("Chiều dài:", rect.getHeight());
console.log("Diện tích:", rect.getArea());
console.log("Chu vi:", rect.getPerimeter());
rect.setWidth(8);
rect.setHeight(12);
console.log("\n=== Sau khi cập nhật ===");
console.log("Chiều rộng:", rect.getWidth());
console.log("Chiều dài:", rect.getHeight());
console.log("Diện tích:", rect.getArea());
console.log("Chu vi:", rect.getPerimeter());
