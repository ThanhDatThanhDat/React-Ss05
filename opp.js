// class Student {
//     fullname: string;
//     age: number;
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
//     constructor(value_fullname: string, value_age: number){
//         this.fullname = value_fullname;
//         this.age = value_age;
//     }
//     getInfo(): string {
//         return `Xin chào ${this.fullname}, ${this.age} tuổi`
//     }
//     setAge(new_age: number){
//         this.age = new_age;
//     }
// }
// let sv1 = new Student("Thành Đạt", 25);
// sv1.setAge(22);
// console.log(sv1.getInfo());
// Tính kế thừa
var Animal = /** @class */ (function () {
    function Animal(name) {
        this.name = name;
    }
    Animal.prototype.sound = function () {
        return "Ti\u1EBFng k\u00EAu c\u1EE7a : ".concat(this.name);
    };
    return Animal;
}());
var Dog = /** @class */ (function (_super) {
    __extends(Dog, _super);
    function Dog() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    return Dog;
}(Animal));
var dog1 = new Dog("Mèo");
console.log(dog1.sound());
