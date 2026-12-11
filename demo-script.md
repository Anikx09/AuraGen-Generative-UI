# AuraGen Mid Review: Demo Script

## 1. Introduction (30 seconds)
AuraGen watches how a user interacts with a long financial form. If the user struggles, the form turns into a short step-by-step wizard and keeps the answers.

## 2. Demo order (about 4 minutes)
1. Open the app at http://localhost:5173 and click "Reset demo".
2. Type a few answers in the long loan form (18 fields, 5 sections).
3. Click "Simulate struggle" three times. The struggle score rises and the form changes into the wizard.
4. Show that the typed answers are kept, then use Next and Back.
5. Point at the live monitor: counters (erratic moves, rage clicks, hesitations), the score graph and the red threshold line at 60.
6. Click "Show full form" to return to the full form.
7. Open GitHub commits on branch anika-aura-gen, then the merge into main.
8. Show the WebSocket server test output (scores 25, 23, 48, 46, 71 with wizard true).

Backup: open auragen-prototype.html in Chrome. It shows the same form, score and wizard in a single file.

## 3. What is built
- Long loan form as React components (Field, Form, Wizard)
- Behaviour tracker: erratic mouse movement (+10), rage click, 4 clicks in 1.5 s (+25), hesitation, 6 s on a field without typing (+15)
- Struggle score from 0 to 100 that cools down by 2 per second
- Automatic switch to the wizard at score 60, with answers kept
- Live monitor panel with counters, event log and score graph
- Node.js WebSocket server, tested with a test client
- Documentation: README, SETUP, architecture, notes on the GenAI and prompt engineering sessions

## 4. What is planned (not built yet)
- Connect the browser tracker to the WebSocket server, with a fallback to the local score
- LLM-generated wizard steps (the wizard steps are currently a rule-based placeholder: one step per section)
- Validation of the LLM output, session storage and deployment

## 5. Likely questions
- How is a rage click detected? 4 clicks within 1.5 seconds add 25 to the score.
- How is hesitation detected? 6 seconds on one field without typing adds 15.
- What happens at score 60? The app switches to the wizard and keeps the answers.
- Is AI used yet? No. The wizard steps come from a rule. The LLM step is planned.
- What if the LLM makes a mistake (hallucination)? The code will check that every real field appears exactly once and no new field is added. If the check fails, the rule-based wizard is used.
- What will the LLM prompt contain? Role, task, context, output format (JSON) and constraints.
- Why a WebSocket server? It lets the browser send events live, keeps scoring on the server and keeps the LLM key off the browser.
