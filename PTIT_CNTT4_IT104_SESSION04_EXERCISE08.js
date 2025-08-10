var Book = /** @class */ (function () {
    function Book(title, author) {
        this.title = title;
        this.author = author;
    }
    Book.prototype.getInfoBook = function () {
        return "T\u00EAn s\u00E1ch l\u00E0 ".concat(this.title, " - T\u00E1c gi\u1EA3 ").concat(this.author);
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
    return Library;
}());
var myLibrary = new Library();
myLibrary.addBook(new Book("Conan", "Tác giả ABC"));
myLibrary.addBook(new Book("Doraemon", "Tác giả ABCD"));
myLibrary.addBook(new Book("Shin", "Tác giả ABCDE"));
myLibrary.addBook(new Book("7 viên ngọc rồng", "Tác giả ABCDEF"));
myLibrary.addBook(new Book("Sách 5", "Tác giả 5"));
myLibrary.showBooks();
