import { ContactBook, GuestbookBook } from "./types";

// Contact books
export const contactBooks: ContactBook[] = [
  {
    id: "contact-1",
    type: "contact",
    title: "Get-In-Touch",
    color: "#85e843",
    summary: "Write me a message and it will be delivered via Email.",
  },
];

// Guestbook books
export const guestbookBooks: GuestbookBook[] = [
  {
    id: "guestbook-1",
    type: "guestbook",
    title: "Pen Down",
    color: "#e8437a",
    summary: "Write whatever, others can see.",
  },
];