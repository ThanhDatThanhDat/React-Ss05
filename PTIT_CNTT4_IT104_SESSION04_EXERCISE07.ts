class Sach {
    private id: number;
    private tieuDe: string;
    private tacGia: string;

    constructor(id: number, tieuDe: string, tacGia: string) {
        this.id = id;
        this.tieuDe = tieuDe;
        this.tacGia = tacGia;
    }
    public layId(): number {
        return this.id;
    }
    public layThongTin(): string {
        return `ID: ${this.id}, Tựa đề: ${this.tieuDe}, Tác giả: ${this.tacGia}`;
    }
    public capNhatThongTin(tieuDeMoi: string, tacGiaMoi: string): void {
        this.tieuDe = tieuDeMoi;
        this.tacGia = tacGiaMoi;
    }
}

// Lớp Thư Viện
class ThuVien {
    private danhSachSach: Sach[] = [];

    public themSach(sach: Sach): void {
        this.danhSachSach.push(sach);
    }
    public hienThiSach(): void {
        if (this.danhSachSach.length === 0) {
        console.log("Thư viện chưa có sách.");
        } else {
        console.log("Danh sách sách trong thư viện:");
        this.danhSachSach.forEach((sach, i) => {
            console.log(`${i + 1}. ${sach.layThongTin()}`);
        });
        }
  }

  // Sửa thông tin sách theo ID
  public suaSachTheoId(id: number, tieuDeMoi: string, tacGiaMoi: string): void {
    const sachCanSua = this.danhSachSach.find((sach) => sach.layId() === id);

    if (sachCanSua) {
      sachCanSua.capNhatThongTin(tieuDeMoi, tacGiaMoi);
      console.log(`Đã sửa sách có ID ${id}.`);
    } else {
      console.log(`Không tìm thấy sách có ID ${id}.`);
    }
  }
}

const thuVien = new ThuVien();

const sach1 = new Sach(1, "Lập trình cơ bản", "Nguyễn Văn A");
const sach2 = new Sach(2, "Học JavaScript", "Trần Thị B");
thuVien.themSach(sach1);
thuVien.themSach(sach2);

console.log("Trước khi sửa:");
thuVien.hienThiSach();

thuVien.suaSachTheoId(2, "JavaScript nâng cao", "Trần Thị E");

console.log("\nSau khi sửa:");
thuVien.hienThiSach();