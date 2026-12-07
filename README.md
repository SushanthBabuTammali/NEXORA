# NEXORA: understand what's next

A social-style AI news site with live posts from AI labs, reels and videos from their YouTube channels, community comments, and a chat that reaches me by email. Built with **Next.js 16 (App Router, Cache Components), TypeScript, Tailwind CSS 4, Radix UI and Motion**.

## Features

- **Home feed** in an X-style three-column layout: *For you* (sources interleaved), *Following* and *Latest* tabs, plus infinite scroll.
- **Live content**: AI news from The Verge, MIT Technology Review, Ars Technica and WIRED, lab blogs from OpenAI, Google DeepMind and Hugging Face, Simon Willison, and YouTube feeds from OpenAI, DeepMind, Anthropic, 3Blue1Brown, StatQuest and Two Minute Papers. Cached for 15 minutes; if the feeds can't be reached, the site falls back to a saved snapshot (`src/lib/feed-snapshot.json`).
- **Reels**: full-height, snap-scrolling vertical player. Only the reel in view loads a player. Double-tap to like, keyboard ↑/↓ and `m` to mute, and a comments sheet.
- **Videos**: channel filters, a featured player and a grid. Each video opens in a player with its comments.
- **Posts and comments**: each post has a thread page with ~100 written sample community comments (grouped by topic and labelled as sample), nested replies, likes, and your own replies saved in the browser.
- **Social actions**: like, repost, bookmark, share, follow sources, and post your own updates. Everything is stored in `localStorage` and nothing leaves the browser.
- **Explore and search** across posts and sources, trending topics, and model and company comparisons.
- **Chat with me and contact**: a chat widget with quick replies that hands the conversation to the visitor's email app, addressed to me, plus a contact page.
- Light, dark and system themes; reduced-motion support; keyboard and screen-reader friendly; tested with axe.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
npm run snapshot   # refresh the offline fallback feed
npm test           # Playwright + axe (Chrome, Safari, phone, tablet)
```

`GET /api/feed` returns the merged feed as JSON for future native apps.

## Notes

News and videos belong to their publishers and link back to them. Videos play through YouTube's privacy-enhanced embed. Engagement counts and community comments are sample data for this demo.

Built by Sushanth Babu Tammali · sushanthtastah@gmail.com
