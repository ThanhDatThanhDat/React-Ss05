class Vehicle {
    name: string;
    year: number;
    company: string;

    constructor(name: string, year: number, company: string) {
        this.name = name;
        this.year = year;
        this.company = company;
    }
}

const vehicle1 = new Vehicle("Toyota Corolla", 2020, "Toyota");
const vehicle2 = new Vehicle("Honda Civic", 2022, "Honda");

console.log(vehicle1);
console.log(vehicle2);