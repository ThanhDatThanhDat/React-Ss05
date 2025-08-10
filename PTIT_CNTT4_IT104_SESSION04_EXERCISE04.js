var Vehicle = /** @class */ (function () {
    function Vehicle(id, name, year, company) {
        this.id = id;
        this.name = name;
        this.year = year;
        this.company = company;
    }
    Vehicle.prototype.printInfo = function () {
        console.log("ID: ".concat(this.id));
        console.log("T\u00EAn ph\u01B0\u01A1ng ti\u1EC7n: ".concat(this.name));
        console.log("N\u0103m s\u1EA3n xu\u1EA5t: ".concat(this.year));
        console.log("H\u00E3ng xe: ".concat(this.company));
    };
    return Vehicle;
}());
// Tạo thực thể
var vehicle = new Vehicle(101, "Mazda CX-5", 2021, "Mazda");
// in thông tin
vehicle.printInfo();
// truy cập trực tiếp 
console.log("\nTruy cập trực tiếp:");
console.log(vehicle.name);
console.log(vehicle.id);
