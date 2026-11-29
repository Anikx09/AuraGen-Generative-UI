import { WebSocketServer } from "ws";

const PORT = 8080;
const THRESHOLD = 60;
// Same weights as the browser tracker.
const WEIGHTS = { erratic: 10, rage_click: 25, hesitation: 15 };

const wss = new WebSocketServer({ port: PORT });

wss.on("connection", (socket) => {
  let score = 0;

  const send = () => {
    if (socket.readyState === 1) {
      socket.send(JSON.stringify({ type: "score", score, wizard: score >= THRESHOLD }));
    }
  };

  // The score cools down by 2 every second.
  const cooling = setInterval(() => {
    score = Math.max(0, score - 2);
    send();
  }, 1000);

  socket.on("message", (raw) => {
    let message;
    try {
      message = JSON.parse(raw.toString());
    } catch {
      return; // ignore messages that are not valid JSON
    }
    const weight = WEIGHTS[message.event];
    if (weight === undefined) return; // ignore unknown events
    score = Math.min(100, score + weight);
    console.log(`event=${message.event} field=${message.field || "-"} score=${score}`);
    send();
  });

  socket.on("close", () => clearInterval(cooling));
  send();
});

console.log(`AuraGen server running on ws://localhost:${PORT}`);
