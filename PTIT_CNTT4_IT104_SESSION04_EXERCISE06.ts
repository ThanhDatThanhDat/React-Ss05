class Book {
    private title: string;
    private author: string;

    constructor(title: string, author: string) {
        this.title = title;
        this.author = author;
    }

    public getInfo(): string {
        return `Tiêu đề: ${this.title}, Tác giả: ${this.author}`;
    }
}
// Lớp Library
class Library {
    private books: Book[] = [];

    public addBook(book: Book): void {
        this.books.push(book);
    }

    public listBooks(): void {
        if (this.books.length === 0) {
        console.log("Thư viện chưa có sách nào.");
        return;
        }
        console.log("Danh sách sách trong thư viện:");
        this.books.forEach((book, index) => {
        console.log(`${index + 1}. ${book.getInfo()}`);
        });
    }
}

const book1 = new Book("Lập trình TypeScript", "Nguyễn Văn A");
const book2 = new Book("Học JavaScript", "Trần Thị B");
const book3 = new Book("Hiểu về Node.js", "Lê Văn C");
const book4 = new Book("Cơ bản HTML & CSS", "Phạm Thị D");
const book5 = new Book("Hướng dẫn React", "Vũ Văn E");

const library = new Library();

library.addBook(book1);
library.addBook(book2);
library.addBook(book3);
library.addBook(book4);
library.addBook(book5);

library.listBooks();