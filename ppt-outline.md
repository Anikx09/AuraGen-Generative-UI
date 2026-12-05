# AuraGen Final Presentation: Slide Outline

## Slide 1: Title
AuraGen: Self-Healing Generative UI via Cognitive Load. Group 12, Infotact Solutions, Generative AI internship.

## Slide 2: Problem
Long financial forms (loan, KYC, insurance) confuse users. Many give up, and the form cannot tell they are struggling.

## Slide 3: Our idea
Watch user behaviour, detect struggle, and turn the long form into a short step-by-step wizard that keeps the user's answers.

## Slide 4: How struggle is detected
| Signal | Rule | Score |
|---|---|---|
| Rage click | 4 clicks in 1.5 seconds | +25 |
| Hesitation | 6 seconds on a field without typing | +15 |
| Erratic mouse movement | Many quick left-right changes | +10 |
The score cools down by 2 per second. The wizard opens at 60.

## Slide 5: Architecture
User form, tracker, WebSocket server, struggle score, LLM (planned), validator, wizard. Use the flow from architecture.md.

## Slide 6: Technology
React (Vite), JavaScript, HTML and CSS, Node.js, WebSockets (ws), Git and GitHub.

## Slide 7: Live demo
Screenshots: the long form, the live monitor, the wizard with the progress bar (screenshot-form.png, screenshot-wizard.png).

## Slide 8: Backend and testing
WebSocket server tested with a test client: scores 25, 23, 48, 46, 71 (wizard true), 69. Wizard step validator: 8 checks passed (see test-results.md).

## Slide 9: Generative AI approach
Prompt with Role, Task, Context, Format (JSON) and Constraints. The validator checks that the answer uses only real fields, each exactly once. If the check fails, the rule-based wizard is used. Hallucination is handled this way.

## Slide 10: What is built and what is not
Built: form, tracker, score, wizard, monitor, WebSocket server, prompt builder and validator, documentation.
Not built: browser connected to the server, the LLM call, database, deployment.

## Slide 11: Learning
Generative AI and LLM basics, prompt engineering (zero-shot, few-shot, system prompts, JSON output), React hooks, WebSockets, Git workflow.

## Slide 12: Future work and thanks
Connect the browser to the server, add the LLM step, store sessions, deploy, and tune the thresholds with real users.
