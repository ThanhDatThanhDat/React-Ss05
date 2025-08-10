var Sach = /** @class */ (function () {
    function Sach(id, tieuDe, tacGia) {
        this.id = id;
        this.tieuDe = tieuDe;
        this.tacGia = tacGia;
    }
    Sach.prototype.layId = function () {
        return this.id;
    };
    Sach.prototype.layThongTin = function () {
        return "ID: ".concat(this.id, ", T\u1EF1a \u0111\u1EC1: ").concat(this.tieuDe, ", T\u00E1c gi\u1EA3: ").concat(this.tacGia);
    };
    Sach.prototype.capNhatThongTin = function (tieuDeMoi, tacGiaMoi) {
        this.tieuDe = tieuDeMoi;
        this.tacGia = tacGiaMoi;
    };
    return Sach;
}());
// Lớp Thư Viện
var ThuVien = /** @class */ (function () {
    function ThuVien() {
        this.danhSachSach = [];
    }
    ThuVien.prototype.themSach = function (sach) {
        this.danhSachSach.push(sach);
    };
    ThuVien.prototype.hienThiSach = function () {
        if (this.danhSachSach.length === 0) {
            console.log("Thư viện chưa có sách.");
        }
        else {
            console.log("Danh sách sách trong thư viện:");
            this.danhSachSach.forEach(function (sach, i) {
                console.log("".concat(i + 1, ". ").concat(sach.layThongTin()));
            });
        }
    };
    // Sửa thông tin sách theo ID
    ThuVien.prototype.suaSachTheoId = function (id, tieuDeMoi, tacGiaMoi) {
        var sachCanSua = this.danhSachSach.find(function (sach) { return sach.layId() === id; });
        if (sachCanSua) {
            sachCanSua.capNhatThongTin(tieuDeMoi, tacGiaMoi);
            console.log("\u0110\u00E3 s\u1EEDa s\u00E1ch c\u00F3 ID ".concat(id, "."));
        }
        else {
            console.log("Kh\u00F4ng t\u00ECm th\u1EA5y s\u00E1ch c\u00F3 ID ".concat(id, "."));
        }
    };
    return ThuVien;
}());
var thuVien = new ThuVien();
var sach1 = new Sach(1, "Lập trình cơ bản", "Nguyễn Văn A");
var sach2 = new Sach(2, "Học JavaScript", "Trần Thị B");
thuVien.themSach(sach1);
thuVien.themSach(sach2);
console.log("Trước khi sửa:");
thuVien.hienThiSach();
thuVien.suaSachTheoId(2, "JavaScript nâng cao", "Trần Thị E");
console.log("\nSau khi sửa:");
thuVien.hienThiSach();
