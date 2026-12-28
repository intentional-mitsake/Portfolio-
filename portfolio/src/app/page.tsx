
"use client";

import { useState } from "react";
import { projects } from "@/data/projects";
import { contactBooks, guestbookBooks } from "@/data/special_books";
import type { Book } from "@/data/types";

export default function Home() {
  // Combine all book types into one collection.
  const books: Book[] = [
    ...projects,
    ...contactBooks,
    ...guestbookBooks,
  ];

  // Stores the ID of the selected book.
  const [selectedBook, setSelectedBook] = useState<string | null>(null);

  // Find the selected book by its ID.
  const book = books.find((b) => b.id === selectedBook);

  return (
    // Main page container.
    <main className="min-h-screen bg-[#f5eddf] p-8 text-[#332c28] sm:p-16">

      {/* Page heading and introduction */}
      <header className="mb-12">
        <p className="text-sm uppercase tracking-widest text-[#9b765d]">
          Juvens' Library
        </p>

        <h1 className="mt-2 text-4xl font-bold">
          Project Tomes.
        </h1>

        <p className="mt-2 text-[#86776b]">
          A shelf to guide you through my books.
        </p>
      </header>

      {/* Main bookshelf */}
      <section>

        {/* Section title and book count */}
        <div className="mb-4 flex justify-between">
          <h2 className="text-xl font-semibold">
            Tis but me humble work sire:
          </h2>

          <span className="text-sm text-[#86776b]">
            {books.length} books
          </span>
        </div>

        {/* Bookshelf container */}
        <div className="rounded-lg bg-[#e5d6c1] p-5 shadow-inner sm:p-10">

          {/* Books automatically wrap into rows.
              The bookshelf-books CSS draws a shelf below each row. */}
          <div className="bookshelf-books flex flex-wrap items-end justify-center gap-3">

            {/* Generate one clickable book for each entry */}
            {books.map((b) => (
              <button
                key={b.id}
                onClick={() => setSelectedBook(b.id)}
                aria-label={`View ${b.title}`}
                className="flex h-56 w-12 items-center justify-center rounded-sm shadow-md transition hover:-translate-y-3 hover:shadow-xl sm:w-16"
                style={{ backgroundColor: b.color }}
              >
                {/* Vertical book title */}
                <span
                  className="text-sm font-bold text-white"
                  style={{
                    writingMode: "vertical-rl",
                    transform: "rotate(180deg)",
                  }}
                >
                  {b.title}
                </span>
              </button>
            ))}

          </div>
        </div>
      </section>

      {/* Modal: displayed when a book is selected */}
      {book && (
        // Dark overlay. Clicking outside closes the modal.
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          onClick={() => setSelectedBook(null)}
        >

          {/* Modal content */}
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="book-title"
            className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-xl bg-[#fffaf1] p-7 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >

            {/* Colored accent matching the selected book */}
            <div
              className="mb-6 h-2 rounded"
              style={{ backgroundColor: book.color }}
            />

            {/* Common book information */}
            <p className="text-xs uppercase tracking-widest text-[#9b765d]">
              {book.type}
            </p>

            <h2 id="book-title" className="mt-2 text-3xl font-bold">
              {book.title}
            </h2>

            <p className="mt-4 leading-relaxed text-[#5d5148]">
              {book.summary}
            </p>

            {/* Project-specific content */}
            {book.type === "project" && (
              <>
                {/* Project highlights */}
                <h3 className="mt-6 font-semibold">
                  Highlights
                </h3>

                <ul className="mt-2 list-inside list-disc space-y-2 text-sm text-[#5d5148]">
                  {book.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>

                {/* Project technologies */}
                <h3 className="mt-6 font-semibold">
                  Tech Stack
                </h3>

                <div className="mt-2 flex flex-wrap gap-2">
                  {book.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full bg-[#e5d6c1] px-3 py-1 text-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Project status */}
                {book.status === "in-progress" && (
                  <p className="mt-5 text-sm text-[#9b765d]">
                    Currently in progress
                  </p>
                )}

                {/* GitHub repository link */}
                <a
                  href={book.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 block rounded-lg bg-[#332c28] py-3 text-center text-white transition hover:bg-[#55463b]"
                >
                  View Repository
                </a>
              </>
            )}

            {/* Contact-specific content */}
            {book.type === "contact" && (
              <div className="mt-6">
                <p className="text-sm text-[#86776b]">
                  Write me a message and I'll receive it via email.
                </p>

                {/* Contact form will go here */}
              </div>
            )}

            {/* Guestbook-specific content */}
            {book.type === "guestbook" && (
              <div className="mt-6">
                <p className="text-sm text-[#86776b]">
                  Leave a message for others to read.
                </p>

                {/* Guestbook and submission form will go here */}
              </div>
            )}

            {/* Close button shared by all book types */}
            <button
              onClick={() => setSelectedBook(null)}
              className="mt-8 w-full rounded-lg border border-[#d6c5b0] py-3 hover:bg-[#f0e5d6]"
            >
              Close
            </button>

          </div>
        </div>
      )}
    </main>
  );
}
