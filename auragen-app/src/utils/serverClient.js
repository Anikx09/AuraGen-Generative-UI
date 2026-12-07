// Plain JavaScript client for the AuraGen WebSocket server (works in the browser).
// Not used by the app yet. It is the building block for connecting useTracker to the server.
//
// Usage:
//   const client = connectToServer({ onScore, onStatus });
//   client.send("rage_click", "loanAmount");
//   client.close();
//
// onScore({ score, wizard })  is called with every score the server sends.
// onStatus("connected" | "disconnected")  tells the app if the server is reachable,
// so the app can use its own local score as a fallback when it is "disconnected".

export const SERVER_URL = "ws://localhost:8080";

export function connectToServer({ url = SERVER_URL, onScore = () => {}, onStatus = () => {} } = {}) {
  let socket = null;
  let closedByUser = false;
  let retryTimer = null;

  function open() {
    try {
      socket = new WebSocket(url);
    } catch {
      onStatus("disconnected");
      schedule();
      return;
    }
    const current = socket;
    let ended = false;
    // Browsers fire "error" and then "close". Handle whichever comes first, once.
    const handleEnd = () => {
      if (ended) return;
      ended = true;
      onStatus("disconnected");
      if (!closedByUser && current === socket) schedule();
    };
    socket.onopen = () => onStatus("connected");
    socket.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        if (data.type === "score") onScore({ score: data.score, wizard: data.wizard });
      } catch {
        // ignore messages that are not valid JSON
      }
    };
    socket.onerror = handleEnd;
    socket.onclose = handleEnd;
  }

  // Try again after 3 seconds if the server is not reachable.
  function schedule() {
    clearTimeout(retryTimer);
    retryTimer = setTimeout(open, 3000);
  }

  open();

  return {
    // Returns true if the event was sent, false if the server is not connected.
    send(event, field) {
      if (!socket || socket.readyState !== 1) return false;
      socket.send(JSON.stringify({ event, field }));
      return true;
    },
    close() {
      closedByUser = true;
      clearTimeout(retryTimer);
      if (socket) socket.close();
    },
  };
}
