export const initialItems = [
  {
    id: "a0b7d4be-0e22-4bf8-a256-4b11211c0001",
    type: "found",
    category: "id",
    title: "Kebele ID (Name: S**** T****)",
    description: "Found in a small brown envelope near the taxi stand.",
    area: "Piassa, Addis Ababa",
    event_date: "2026-12-29",
    secret_question: "What color is the holder's photo background?",
    status: "open",
    created_at: "2026-12-29T10:00:00Z",
  },
  {
    id: "a0b7d4be-0e22-4bf8-a256-4b11211c0002",
    type: "lost",
    category: "phone",
    title: "Black smartphone with a clear case",
    description: "Small crack at the bottom-right of the screen.",
    area: "Megenagna, Addis Ababa",
    event_date: "2026-12-28",
    secret_question: null,
    status: "open",
    created_at: "2026-12-28T15:30:00Z",
  },
  {
    id: "a0b7d4be-0e22-4bf8-a256-4b11211c0003",
    type: "found",
    category: "wallet",
    title: "Brown leather wallet",
    description: "Found on a bench; owner can identify a detail inside.",
    area: "Bole, Addis Ababa",
    event_date: "2026-12-27",
    secret_question: "What is the color of the card inside?",
    status: "open",
    created_at: "2026-12-27T09:15:00Z",
  },
  {
    id: "a0b7d4be-0e22-4bf8-a256-4b11211c0004",
    type: "lost",
    category: "document",
    title: "Blue folder with school papers",
    description: "Contains a few folded papers and a small notebook.",
    area: "Mexico Square, Addis Ababa",
    event_date: "2026-12-25",
    secret_question: null,
    status: "resolved",
    created_at: "2026-12-25T13:45:00Z",
  },
];

export const initialPrivateItems = {
  [initialItems[0].id]: {
    secret_answer: "blue",
    contact_info: "@sample_finder",
    manage_token: "sample-found-code-4821",
  },
  [initialItems[1].id]: {
    manage_token: "sample-lost-code-9102",
  },
  [initialItems[2].id]: {
    secret_answer: "green",
    contact_info: "sample@example.com",
    manage_token: "sample-wallet-code-7214",
  },
  [initialItems[3].id]: {
    manage_token: "sample-resolved-code-1033",
  },
};
