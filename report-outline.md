# AuraGen Project Report: Outline

## 1. Title and team
AuraGen: Self-Healing Generative UI via Cognitive Load. Group 12, Infotact Solutions, Generative AI internship.

## 2. Problem statement
Long financial forms (loan, KYC, insurance) confuse users and cause drop-offs. The form cannot tell that the user is struggling.

## 3. Objectives
- Detect signs of struggle from user behaviour
- Change a long form into a short step-by-step wizard automatically
- Keep the user's answers when the form changes
- Use an LLM to create the wizard steps and validate its output

## 4. Technology used
React (Vite), JavaScript, HTML and CSS, Node.js, WebSockets (ws), Git and GitHub. Planned: an LLM API.

## 5. System design
See architecture.md. Flow: user fills the form, the tracker records events, events go to the server over WebSocket, the server calculates the struggle score, the LLM creates the wizard steps, the validator checks them and the wizard is shown.

## 6. Implementation
| Module | File | Status |
|---|---|---|
| Form data (18 fields, 5 sections) | auragen-app/src/data/fields.js | Done |
| Form components | components/Field.jsx, Form.jsx | Done |
| Wizard with progress bar | components/Wizard.jsx | Done |
| Tracker and struggle score | hooks/useTracker.js | Done |
| Wizard step generator (rule-based) and validator | utils/wizard.js | Done, placeholder |
| WebSocket server | server/index.js | Done, tested with a test client |
| Browser connected to the server | | Not done |
| LLM wizard steps | | Not done |
| Database and deployment | | Not done |

## 7. Tracker rules
| Signal | Rule | Score |
|---|---|---|
| Rage click | 4 clicks in 1.5 seconds | +25 |
| Hesitation | 6 seconds on a field without typing | +15 |
| Erratic mouse movement | Many quick left-right direction changes | +10 |
The score cools down by 2 per second. The wizard opens at 60.

## 8. Testing and results
- Server test: scores 25, 23, 48, 46, 71 (wizard true), 69 for three rage clicks one second apart.
- Planned: a small user test comparing the long form and the wizard (time to finish, number of people who finish).

## 9. Limitations
- Thresholds are starting values and have not been tuned with real users.
- The wizard steps currently come from a rule, not from an LLM.

## 10. Future work
Connect the browser to the server, add LLM steps with validation, store sessions, deploy.

## 11. Learning from the sessions
See learning-notes.md and prompt-engineering-notes.md.
