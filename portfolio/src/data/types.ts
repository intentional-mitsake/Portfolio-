type BookBase = {
  id: string;
  title: string;
  color: string;
  summary: string;
};

export type ProjectBook = BookBase & {
  type: "project";
  highlights: string[];
  stack: string[];
  repo: string;
  status?: "in-progress";
};

export type ContactBook = BookBase & {
  type: "contact";
};

export type GuestbookBook = BookBase & {
  type: "guestbook";
};

export type Book = ProjectBook | ContactBook | GuestbookBook;

export type GuestbookEntry = {
  id: string;
  message: string;
  author?: string;
  createdAt: string;
};

export type ContactMessage = {
  name?: string;
  email: string;
  message: string;
};