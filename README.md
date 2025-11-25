EdgeChat Mentor – Cloudflare AI App Project

This is my Cloudflare AI app assignment for the Software Engineering Internship.
I built EdgeChat Mentor, a small AI-powered study assistant that runs completely on Cloudflare’s edge platform.

The goal of this project was to learn how to use Cloudflare Workers, Workers AI, Durable Objects, and a simple frontend together to create an interactive AI experience.

🌟 What the App Does

EdgeChat Mentor is a lightweight chat app where a student can ask questions and get responses from an AI tutor.
I wanted to keep the idea simple but still show all the required components:

Uses Workers AI (Llama 3.3) for generating responses

Stores conversation memory using Durable Objects

Provides a clean chat UI (HTML/CSS/JS)

Uses a Worker API endpoint (/api/chat)

Frontend can be deployed easily on Cloudflare Pages

🧩 How It Works (Simple Explanation)

The user types a message in the chatbox

The frontend sends the text to my Worker backend

The Worker routes the request to a Durable Object

The Durable Object saves the conversation history

It calls Workers AI to generate a response

The result is sent back and shown in the chat UI

Everything runs serverlessly on Cloudflare’s edge, so it responds very fast.

📁 Project Structure
/frontend
  ├── index.html
  ├── style.css
  └── chat.js

/backend
  └── worker.mjs

/api
  └── routes.js

wrangler.toml
README.md

🛠️ Tools I Used

Cloudflare Workers (backend + API)

Workers AI (Llama 3.3 model)

Durable Objects (session memory)

Cloudflare Pages (frontend hosting)

Vanilla JavaScript (chat logic)

🚀 Running It Locally

You’ll need Wrangler installed:

npm install -g wrangler


Then run:

wrangler dev


This starts the Worker backend.
You can open the frontend folder in a static file server or host it on Pages.

🧠 Why I Built This

I wanted to make something that feels useful for students like me while still showing that I understand how Cloudflare’s platform works.
This small project helped me practice:

Working with serverless APIs

Managing state with Durable Objects

Integrating AI models

Building a clean user interface

I kept the app simple on purpose so the focus is on understanding Cloudflare’s tools rather than building a huge product.

📌 Notes

The Worker uses module syntax (worker.mjs)

Conversation memory is stored per session ID

The “study assistant” personality is handled through the prompt

Everything is intentionally lightweight and beginner-friendly