var Vehicle = /** @class */ (function () {
    function Vehicle(name, year, company) {
        this.name = name;
        this.year = year;
        this.company = company;
    }
    return Vehicle;
}());
var vehicle1 = new Vehicle("Toyota Corolla", 2020, "Toyota");
var vehicle2 = new Vehicle("Honda Civic", 2022, "Honda");
console.log(vehicle1);
console.log(vehicle2);
