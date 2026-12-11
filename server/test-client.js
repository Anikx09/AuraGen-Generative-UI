import WebSocket from "ws";

const socket = new WebSocket("ws://localhost:8080");

socket.on("open", () => {
  console.log("connected");
  // Send 3 rage clicks, one per second. The score should reach 75 and wizard should become true.
  let sent = 0;
  const timer = setInterval(() => {
    socket.send(JSON.stringify({ event: "rage_click", field: "loanAmount" }));
    sent += 1;
    if (sent === 3) {
      clearInterval(timer);
      setTimeout(() => socket.close(), 1500);
    }
  }, 1000);
});

socket.on("message", (data) => console.log("server says:", data.toString()));
socket.on("close", () => console.log("closed"));
