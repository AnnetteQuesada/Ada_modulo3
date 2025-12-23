import express, { Request, Response, NextFunction } from "express";
import cors from "cors";
import fs from "fs";
import { Book } from "./types/Book";
import { authMiddleware } from "./middlewares/auth.middleware";
import { errorMiddleware } from "./middlewares/error.middleware";

const app = express();
const PORT = 3000;

app.use((req: Request, res: Response, next: NextFunction) => {
  console.log("Middleware global: se recibió una solicitud");
  next();
});

app.use(express.json());

app.use(cors());

const readBooks = (): Book[] => {
  const data = fs.readFileSync("database.json", "utf-8");
  return JSON.parse(data);
};

const writeBooks = (books: Book[]): void => {
  fs.writeFileSync("database.json", JSON.stringify(books, null, 2));
};

app.get("/books", (req: Request, res: Response) => {
  const books = readBooks();
  const { author } = req.query;

  if (author) {
    const filteredBooks = books.filter(
      book => book.author.toLowerCase() === String(author).toLowerCase()
    );
    return res.status(200).json(filteredBooks);
  }

  res.status(200).json(books);
});

app.get("/books/:id", (req: Request, res: Response) => {
  const books = readBooks();
  const { id } = req.params;

  const book = books.find(b => b.id === Number(id));

  if (!book) {
    return res.status(404).json({ message: "Libro no encontrado" });
  }

  res.status(200).json(book);
});

app.post("/books", authMiddleware, (req: Request, res: Response) => {
  const books = readBooks();
  const { title, author } = req.body as Partial<Book>;

  if (!title || !author) {
    return res.status(400).json({ message: "Datos incompletos" });
  }

  const newBook: Book = {
    id: books.length ? books[books.length - 1].id + 1 : 1,
    title,
    author
  };

  books.push(newBook);
  writeBooks(books);

  res.status(201).json(newBook);
});

app.put("/books/:id", authMiddleware, (req: Request, res: Response) => {
  const books = readBooks();
  const { id } = req.params;
  const { title, author } = req.body as Partial<Book>;

  const index = books.findIndex(b => b.id === Number(id));

  if (index === -1) {
    return res.status(404).json({ message: "Libro no encontrado" });
  }

  books[index] = {
    ...books[index],
    title: title ?? books[index].title,
    author: author ?? books[index].author
  };

  writeBooks(books);
  res.status(200).json(books[index]);
});

app.delete("/books/:id", authMiddleware, (req: Request, res: Response) => {
  const books = readBooks();
  const { id } = req.params;

  const newBooks = books.filter(b => b.id !== Number(id));

  if (books.length === newBooks.length) {
    return res.status(404).json({ message: "Libro no encontrado" });
  }

  writeBooks(newBooks);
  res.status(200).json({ message: "Libro eliminado correctamente" });
});

app.use(errorMiddleware);

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
