class Vehicle {
    public name: string;       
    protected year: number;     
    private company: string;      
    readonly id: number;          
    constructor(id: number, name: string, year: number, company: string) {
        this.id = id;
        this.name = name;
        this.year = year;
        this.company = company;
    }

    printInfo() {
        console.log(`ID: ${this.id}`);
        console.log(`Tên phương tiện: ${this.name}`);
        console.log(`Năm sản xuất: ${this.year}`);
        console.log(`Hãng xe: ${this.company}`);
    }
}

// Tạo thực thể
const vehicle = new Vehicle(101, "Mazda CX-5", 2021, "Mazda");

// in thông tin
vehicle.printInfo();

// truy cập trực tiếp 
console.log("\nTruy cập trực tiếp:");
console.log(vehicle.name);   
console.log(vehicle.id);    