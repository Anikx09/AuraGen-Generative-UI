import { connectToServer } from "../auragen-app/src/utils/serverClient.js";

const scores = [];
const statuses = [];
const client = connectToServer({
  url: "ws://localhost:8080",
  onScore: (s) => scores.push(s),
  onStatus: (s) => statuses.push(s),
});

const sentBeforeConnect = client.send("rage_click", "x");

setTimeout(() => {
  const sent = [client.send("rage_click", "a"), client.send("rage_click", "b"), client.send("rage_click", "c")];
  setTimeout(() => {
    client.close();
    const last = scores[scores.length - 1];
    console.log("statuses:", statuses.join(","));
    console.log("send before connect:", sentBeforeConnect);
    console.log("sent:", sent.join(","));
    console.log("last score:", JSON.stringify(last));
    const ok = last && last.wizard === true && sent.every(Boolean) && sentBeforeConnect === false;
    console.log(ok ? "CLIENT OK" : "CLIENT FAIL");
    process.exit(ok ? 0 : 1);
  }, 500);
}, 400);
