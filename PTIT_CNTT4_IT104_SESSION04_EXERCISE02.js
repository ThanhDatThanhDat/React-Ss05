var Student = /** @class */ (function () {
    function Student(id, age, email) {
        this.id = id;
        this.age = age;
        this.email = email;
    }
    Student.prototype.printInfo = function () {
        console.log("ID: ".concat(this.id, ", Tu\u1ED5i: ").concat(this.age, ", Email: ").concat(this.email));
    };
    return Student;
}());
var students = [];
students.push(new Student(1, 18, "pham@example.com"));
students.push(new Student(2, 19, "thanh@example.com"));
students.push(new Student(3, 20, "dat@example.com"));
for (var _i = 0, students_1 = students; _i < students_1.length; _i++) {
    var student = students_1[_i];
    student.printInfo();
}
