import { useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import ChapterPicker from "./components/ChapterPicker";
import SummaryCard from "./components/SummaryCard";
import Footer from "./components/Footer";
import { getSummary } from "./services/summaryApi";

export default function App() {
  const [result, setResult] = useState({ status: "idle" });

  async function handleSubmit(book, chapter) {
    const title = `${book} ${chapter}`;
    setResult({ status: "loading", title });
    try {
      setResult({
        status: "done",
        title,
        summary: await getSummary(book, chapter),
      });
    } catch (err) {
      setResult({ status: "error", title, error: err.message });
    }
  }

  return (
    <>
      <Header />
      <main className="mx-auto min-h-[75vh] max-w-3xl px-5">
        <Hero />
        <ChapterPicker
          onSubmit={handleSubmit}
          loading={result.status === "loading"}
        />
        <SummaryCard key={result.status} {...result} />
      </main>
      <Footer />
    </>
  );
}
