import { useState } from "react";
import { BOOKS } from "../data/books";


export default function ChapterPicker({ onSubmit, loading }) {
  const [book, setBook] = useState("John");
  const [chapter, setChapter] = useState(3);
  const total = BOOKS.find((b) => b.name === book).chapters;

  return (
    <form
      className="panel rise delay flex flex-col gap-3 sm:flex-row sm:items-end"
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit(book, chapter);
      }}
    >
      <label className="flex-1">
        Book
        <select
          value={book}
          onChange={(e) => {
            setBook(e.target.value);
            setChapter(1);
          }}
        >
          {BOOKS.map((b) => (
            <option key={b.name}>{b.name}</option>
          ))}
        </select>
      </label>
      <label className="sm:w-32">
        Chapter
        <select
          value={chapter}
          onChange={(e) => setChapter(Number(e.target.value))}
        >
          {Array.from({ length: total }, (_, i) => (
            <option key={i + 1}>{i + 1}</option>
          ))}
        </select>
      </label>
      <button disabled={loading}>
        {loading ? "Getting summary…" : "Get summary"}
      </button>
    </form>
  );
}
