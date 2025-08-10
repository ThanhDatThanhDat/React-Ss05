var Book = /** @class */ (function () {
    function Book(id, title, author, year) {
        this.id = id;
        this.title = title;
        this.author = author;
        this.year = year;
    }
    Book.prototype.getId = function () {
        return this.id;
    };
    Book.prototype.getInfoBook = function () {
        return "ID: ".concat(this.id, " - T\u00EAn S\u00E1ch ").concat(this.title, " - T\u00E1c gi\u1EA3: ").concat(this.author, " - N\u0103m: ").concat(this.year);
    };
    Book.prototype.setInfoBook = function (title, author, year) {
        this.title = title;
        this.author = author;
        this.year = year;
    };
    return Book;
}());
var Library = /** @class */ (function () {
    function Library() {
        this.books = [];
    }
    Library.prototype.addBook = function (book) {
        this.books.push(book);
    };
    Library.prototype.showBooks = function () {
        this.books.forEach(function (book, index) {
            console.log("V\u1ECB tr\u00ED ".concat(index + 1, " - ").concat(book.getInfoBook()));
        });
    };
    Library.prototype.updateBookId = function (id, newTitle, newAuthor, newYear) {
        var book = this.books.find(function (check) { return check.getId() === id; });
        if (book) {
            book.setInfoBook(newTitle, newAuthor, newYear);
            console.log("Đã cập nhật");
        }
        else {
            console.log("Không có id đó");
        }
    };
    Library.prototype.deleteBookById = function (id) {
        var index = this.books.findIndex(function (book) { return book.getId() === id; });
        if (index !== -1) {
            this.books.splice(index, 1);
            console.log("Đã xoá");
        }
        else {
            console.log("Không thấy id");
        }
    };
    return Library;
}());
var myLibrary = new Library();
myLibrary.addBook(new Book(1, "Conan", "Tác giả ABC", 1994));
myLibrary.addBook(new Book(2, "Doraemon", "Tác giả ABCD", 1970));
myLibrary.addBook(new Book(3, "Shin", "Tác giả ABCDE", 1992));
myLibrary.addBook(new Book(4, "7 viên ngọc rồng", "Tác giả ABCDEF", 1984));
myLibrary.addBook(new Book(5, "Sách 5", "Tác giả 5", 2000));
console.log("Ban đầu:");
myLibrary.showBooks();
myLibrary.deleteBookById(3);
console.log("Sau khi xóa:");
myLibrary.showBooks();
myLibrary.updateBookId(5, "Naruto", "Tác giả update", 2005);
console.log("Sau khi cập nhật:");
myLibrary.showBooks();
