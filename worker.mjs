export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);

    if (url.pathname === "/api/chat" && request.method === "POST") {
      return handleChat(request, env);
    }

    return new Response("Not found", { status: 404 });
  }
};

async function handleChat(request, env) {
  try {
    const { sessionId, message } = await request.json();

    if (!message || typeof message !== "string" || message.trim() === "") {
      return new Response(JSON.stringify({ error: "Message is required." }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }

    const id = env.CHAT_SESSIONS.idFromName(sessionId || crypto.randomUUID());
    const obj = env.CHAT_SESSIONS.get(id);

    const response = await obj.fetch("https://session/message", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message }),
    });

    return response;
  } catch (err) {
    return new Response(JSON.stringify({ error: "Invalid request." }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }
}

export class ChatSession {
  constructor(state, env) {
    this.state = state;
    this.env = env;
  }

  async fetch(request) {
    const url = new URL(request.url);

    if (url.pathname.endsWith("/message") && request.method === "POST") {
      const { message } = await request.json();

      // Load existing history
      const history = (await this.state.storage.get("history")) || [];

      history.push({ role: "user", content: message });

      const prompt = buildPrompt(history);

      const result = await this.env.AI.run(
        "@cf/meta/llama-3.3-8b-instruct",
        { prompt }
      );

      const aiResponse = result.response || "Sorry, I was unable to answer that.";

      history.push({ role: "assistant", content: aiResponse });

      await this.state.storage.put("history", history);

      return new Response(
        JSON.stringify({ response: aiResponse }),
        { status: 200, headers: { "Content-Type": "application/json" } }
      );
    }

    return new Response("Not found", { status: 404 });
  }
}

function buildPrompt(history) {
  const system = "You are EdgeChat Mentor, a friendly study assistant for a university student. Keep answers concise and clear.";
  const historyText = history
    .map((m) => (m.role === "user" ? `User: ${m.content}` : `Assistant: ${m.content}`))
    .join("\n");

  return system + "\n\nConversation so far:\n" + historyText + "\nAssistant:";
}
