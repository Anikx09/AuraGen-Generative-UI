# AuraGen WebSocket Server

A small Node.js server (using the `ws` library) that receives tracker events from a client, calculates the struggle score and tells the client when the wizard should open.

## Status
- Built and tested with `test-client.js`.
- The browser app does not connect to it yet. The browser tracker still calculates its own score. Connecting them is the next step.

## Run
```
cd server
npm install
npm start
```
The server listens on `ws://localhost:8080`.

## Test
In a second terminal:
```
cd server
npm run test-client
```
The test client sends 3 rage click events, one per second, and prints what the server replies.

## Messages

### Client to server (JSON)
```
{ "event": "rage_click", "field": "loanAmount" }
```
| event | Score added |
|---|---|
| erratic | +10 |
| rage_click | +25 |
| hesitation | +15 |

Unknown events and messages that are not valid JSON are ignored.

### Server to client (JSON)
```
{ "type": "score", "score": 71, "wizard": true }
```
- `score`: the current struggle score, from 0 to 100.
- `wizard`: true when the score is 60 or higher.

## How the score works
- Each event adds its weight, up to a maximum of 100.
- The score goes down by 2 every second, so a short problem does not keep the wizard open.
- Each connected client has its own score.

## Test result
With 3 rage clicks one second apart, the server replied with scores 25, 23, 48, 46, 71 (wizard true) and 69 (wizard still true).

## Planned next
1. Connect the browser tracker (`useTracker.js`) to this server, with a fallback to the local score if the server is not running.
2. Ask an LLM for wizard steps when the score is high, validate the result and fall back to the rule-based wizard if the check fails.
3. Save sessions.
