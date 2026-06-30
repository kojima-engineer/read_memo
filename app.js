const express = require("express");

const app = express();
const port = 3000;

app.use(express.json());

let books = [];

app.post("/read_memo", (req, res) => {
  const book = {
    id : books.length + 1,
    title: req.body.title,
    author: req.body.author,
    memo: req.body.memo
  };
  books.push(book);

  res.status(201).json({
    ok: true,
    message: "本を登録しました",
    book: book
  });
});

app.get("/read_memo", (req, res) => {
  res.json({
    ok: true,
    books: books
  });
});

app.get("/read_memo/:id", (req, res) => {
  const id = Number(req.params.id);
  const book = books.find(book => book.id === id);
  if (!book) {
    return res.status(404).json({
      ok:false,
      message: "指定された本が見つかりません"
    });
  }
  res.json({
    ok: true,
    books: [book]
  });
});

app.put("/read_memo/:id", (req, res) => {
  const id = Number(req.params.id);
  const book = books.find(book => book.id === id);

  if (!book) {
    return res.status(404).json({
      ok: false,
      message: "指定された本が見つかりません"
    });
  }

  book.title = req.body.title ?? book.title;
  book.author = req.body.author ?? book.author;
  book.memo = req.body.memo ?? book.memo;

  res.json({
    ok: true,
    message: "本を更新しました",
    book: book
  });
});
app.delete("/read_memo/:id", (req, res) => {
  const id = Number(req.params.id);

  const bookIndex = books.findIndex(book => book.id === id);

  if (bookIndex === -1) {
    return res.status(404).json({
      ok: false,
      message: "指定された本が見つかりません"
    });
  }

  const deletedBook = books.splice(bookIndex, 1);

  res.json({
    ok: true,
    message: "本を削除しました",
    book: deletedBook[0]
  });
});

app.listen(port, () => {
  console.log(`App listening at http://localhost:${port}`);
});