/** Words that usually make a comment hurtful. Used only to suggest a rethink; nothing is blocked. */
const unkind = [
  "idiot", "idiots", "stupid", "dumb", "moron", "morons", "loser", "losers", "shut up", "pathetic",
  "trash", "garbage", "ugly", "hate you", "kill yourself", "kys", "worthless", "clown", "braindead",
];

export function unkindWords(text: string) {
  const lower = text.toLowerCase();
  return unkind.filter((word) => new RegExp(`\\b${word}\\b`).test(lower));
}
