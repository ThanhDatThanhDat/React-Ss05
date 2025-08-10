class Student {
    id: number;
    age: number;
    email: string;

    constructor(id: number, age: number, email: string) {
        this.id = id;
        this.age = age;
        this.email = email;
    }

    printInfo() {
        console.log(`ID: ${this.id}, Tuổi: ${this.age}, Email: ${this.email}`);
    }
}

let students: Student[] = [];

students.push(new Student(1, 18, "pham@example.com"));
students.push(new Student(2, 19, "thanh@example.com"));
students.push(new Student(3, 20, "dat@example.com"));

for (let student of students) {
    student.printInfo();
}
