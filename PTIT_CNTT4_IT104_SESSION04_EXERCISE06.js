var Book = /** @class */ (function () {
    function Book(title, author) {
        this.title = title;
        this.author = author;
    }
    Book.prototype.getInfo = function () {
        return "Ti\u00EAu \u0111\u1EC1: ".concat(this.title, ", T\u00E1c gi\u1EA3: ").concat(this.author);
    };
    return Book;
}());
// Lớp Library
var Library = /** @class */ (function () {
    function Library() {
        this.books = [];
    }
    Library.prototype.addBook = function (book) {
        this.books.push(book);
    };
    Library.prototype.listBooks = function () {
        if (this.books.length === 0) {
            console.log("Thư viện chưa có sách nào.");
            return;
        }
        console.log("Danh sách sách trong thư viện:");
        this.books.forEach(function (book, index) {
            console.log("".concat(index + 1, ". ").concat(book.getInfo()));
        });
    };
    return Library;
}());
var book1 = new Book("Lập trình TypeScript", "Nguyễn Văn A");
var book2 = new Book("Học JavaScript", "Trần Thị B");
var book3 = new Book("Hiểu về Node.js", "Lê Văn C");
var book4 = new Book("Cơ bản HTML & CSS", "Phạm Thị D");
var book5 = new Book("Hướng dẫn React", "Vũ Văn E");
var library = new Library();
library.addBook(book1);
library.addBook(book2);
library.addBook(book3);
library.addBook(book4);
library.addBook(book5);
library.listBooks();
