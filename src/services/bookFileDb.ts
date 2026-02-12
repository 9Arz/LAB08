import fs from "fs";
import path from "path";

export type Book = {
  bookNo: number;
  bookName: string;
};

type DbShape = { books: Book[] };

const dbPath = path.join(process.cwd(), "data", "books.json");

// TODO 1: Implement readDb(): DbShape
// - If file not found: create data folder + books.json with { books: [] }
// - Read file text (utf-8) and JSON.parse
function readDb(): DbShape {
  // TODO 1
  try {
      const flixText = fs.readFileSync(dbPath, "utf-8");
      const db: DbShape = JSON.parse(flixText);
      return db;
    } catch (err) {
      if ((err as NodeJS.ErrnoException).code === "ENOENT") {
        fs.mkdirSync(path.dirname(dbPath), { recursive: true });
        fs.writeFileSync(dbPath, JSON.stringify({ books: [] }, null, 2), "utf-8");
        return { books: [] };
  }
      throw err;
}
}
  
// TODO 2: Implement writeDb(db: DbShape)
// - JSON.stringify(db, null, 2) and writeFileSync utf-8
function writeDb(db: DbShape) {
  // TODO 2
  fs.writeFileSync(
    dbPath,
    JSON.stringify(db, null, 2),
    "utf-8"
  );
}

export function readBooks(): Book[] {
  // TODO 3: return readDb().books
  return readDb().books; // TODO 3
}

export function addBook(bookName: string): Book {
  // TODO 4:
  // - read db
  const db = readDb();
  // - validate bookName not exists (case-insensitive)
  const exists = db.books.some(book => book.bookName.toLowerCase() === bookName.toLowerCase());
  if (exists) {
    throw new Error("Book already exists");
  }
  // - find max bookNo
  const maxBookNo = db.books.reduce((max, book) => Math.max(max, book.bookNo), 0);
  // - create newBook { bookNo: max+1, bookName }
  const newBook: Book = { bookNo: maxBookNo + 1, bookName };
  // - push, write db
  db.books.push(newBook);
  writeDb(db);
  // - return newBook
  return newBook; // TODO 4
}

export function deleteBook(bookNo: number): boolean {
  const db = readDb();

  const index = db.books.findIndex(b => b.bookNo === bookNo);
  if (index === -1) return false;

  db.books.splice(index, 1);
  writeDb(db);

  return true;
}

export function searchBooks(keyword: string): Book[] {
  const db = readDb();

  return db.books.filter(b =>
    b.bookName.toLowerCase().includes(keyword.toLowerCase())
  );
}
