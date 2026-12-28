
"use client";

import { useState } from "react";
import { projects } from "@/data/projects";

export default function Home() {
  // Stores the ID of the currently selected project.
  // null means no project is selected.
  const [selectedProject, setSelectedProject] = useState<string | null>(null);

  // Find the selected project using its ID.
  const project = projects.find((p) => p.id === selectedProject);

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
          A shelf to guide you through my projects.
        </p>
      </header>

      {/* Main projects bookshelf */}
      <section>

        {/* Section title and project count */}
        <div className="mb-4 flex justify-between">
          <h2 className="text-xl font-semibold">
            Tis but me humble work sire:
          </h2>

          <span className="text-sm text-[#86776b]">
            {projects.length} projects
          </span>
        </div>

        {/* Bookshelf container */}
        <div className="rounded-lg bg-[#e5d6c1] p-5 shadow-inner sm:p-10">

          {/* 
            Books automatically wrap into multiple rows.
            The bookshelf-books CSS class draws a shelf below each row.
          */}
          <div className="bookshelf-books flex flex-wrap items-end justify-center gap-3">

            {/* Generate one book button for each project */}
            {projects.map((p) => (
              <button
                key={p.id}

                // Select this project and open its details.
                onClick={() => setSelectedProject(p.id)}

                aria-label={`View ${p.title}`}

                // Book appearance and hover animation.
                className="flex h-56 w-12 items-center justify-center rounded-sm shadow-md transition hover:-translate-y-3 hover:shadow-xl sm:w-16"

                // Set book color from project data.
                style={{ backgroundColor: p.color }}
              >
                {/* Vertical book title */}
                <span
                  className="text-sm font-bold text-white"
                  style={{
                    writingMode: "vertical-rl",
                    transform: "rotate(180deg)",
                  }}
                >
                  {p.title}
                </span>
              </button>
            ))}

          </div>
        </div>
      </section>

      {/* Project details modal.
          Only rendered when a project is selected. */}
      {project && (
        // Dark background overlay.
        // Clicking outside the modal closes it.
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          onClick={() => setSelectedProject(null)}
        >

          {/* Modal content */}
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-title"
            className="w-full max-w-lg rounded-xl bg-[#fffaf1] p-7 shadow-2xl"

            // Prevent clicks inside the modal from closing it.
            onClick={(e) => e.stopPropagation()}
          >

            {/* Colored accent matching the selected book */}
            <div
              className="mb-6 h-2 rounded"
              style={{ backgroundColor: project.color }}
            />

            {/* Project title */}
            <h2 id="project-title" className="text-3xl font-bold">
              {project.title}
            </h2>

            {/* Project description */}
            <p className="mt-4 leading-relaxed text-[#5d5148]">
              {project.summary}
            </p>

            {/* Project highlights */}
            <h3 className="mt-6 font-semibold">
              Highlights
            </h3>

            <ul className="mt-2 list-inside list-disc space-y-2 text-sm text-[#5d5148]">
              {project.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            {/* Project technologies */}
            <h3 className="mt-6 font-semibold">
              Tech Stack
            </h3>

            <div className="mt-2 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full bg-[#e5d6c1] px-3 py-1 text-sm"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Show status only for projects in progress */}
            {project.status === "in-progress" && (
              <p className="mt-5 text-sm text-[#9b765d]">
                Currently in progress
              </p>
            )}

            {/* Modal buttons */}
            <div className="mt-8 flex gap-3">

              {/* Open GitHub repository */}
              <a
                href={project.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 rounded-lg bg-[#332c28] py-3 text-center text-white transition hover:bg-[#55463b]"
              >
                View Repository
              </a>

              {/* Close modal */}
              <button
                onClick={() => setSelectedProject(null)}
                className="rounded-lg border border-[#d6c5b0] px-5 py-3 hover:bg-[#f0e5d6]"
              >
                Close
              </button>

            </div>
          </div>
        </div>
      )}
    </main>
  );
}
