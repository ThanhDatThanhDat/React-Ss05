// class Student {
//     fullname: string;
//     age: number;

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
class Animal{
    name: string;
    constructor(name:string){
        this.name = name;
    }
    sound():string{
        return `Tiếng kêu của : ${this.name}`
    }
}

class Dog extends Animal{

}
const dog1 = new Dog("Mèo");
console.log(dog1.sound());