# AuraGen Viva: Questions and Answers

## About the project
**What is AuraGen?** A form that detects when a user struggles and changes itself from a long form into a short step-by-step wizard, keeping the user's answers.

**What problem does it solve?** Long financial forms confuse people and cause drop-offs, and the form cannot tell that the user is struggling.

**What does "self-healing" mean here?** The interface changes itself when it detects a problem, without the user asking.

**What is built?** The React form (18 fields, 5 sections), the tracker and struggle score, the automatic switch to the wizard, the live monitor, the WebSocket server (tested with a test client), the prompt builder and the step validator.

**What is not built?** The browser connected to the server, the LLM call, the database and deployment.

## Tracker
**What is a rage click?** A frustrated user clicking the same spot several times very quickly. Here, 4 clicks within 1.5 seconds add 25 to the score.

**How is hesitation detected?** 6 seconds on one field without typing adds 15.

**How is erratic movement detected?** Many quick left-right changes of mouse direction add 10.

**Why does the score cool down?** It falls by 2 per second, so a short problem does not keep the wizard open.

**Why is the threshold 60?** It needs about two or three signals, so one accidental click does not trigger the wizard. It is a starting value and can be tuned with real users.

## React
**What is a component?** A reusable piece of UI, such as Field, Form or Wizard.

**What is state?** Data that changes and updates the screen, such as the typed answers and the score.

**What is a hook?** A function that adds features to a component. useTracker is a custom hook.

**What does useEffect do here?** It adds and removes the mouse, click and focus listeners.

**How are answers kept when the form becomes a wizard?** Both read from the same state in App.jsx.

## WebSocket server
**What is a WebSocket?** A two-way live connection between browser and server.

**Why a server?** To calculate the score in one place, store sessions later, and keep the LLM key off the browser.

**What does it do?** It receives events as JSON, adds their weights, cools the score by 2 per second, and replies with the score and a wizard flag.

**How was it tested?** A test client sends 3 rage clicks. The replies were 25, 23, 48, 46, 71 (wizard true) and 69.

**Is the app using it?** Not yet. Connecting the browser is the next step.

## Generative AI
**Is AI used now?** No. The wizard steps come from a rule (one step per section). The LLM step is planned.

**What is generative AI?** AI that creates new content, unlike traditional ML, which predicts a label or number.

**What is an LLM, and what is a token?** A model that predicts the next token one at a time. A token is a small piece of text.

**What is a hallucination, and how will you handle it?** The model inventing false information. The validator checks that the answer is valid JSON, has 3 to 5 steps, uses only real fields and uses each field exactly once. If it fails, the rule-based wizard is used.

**What will the prompt contain?** Role, Task, Context, Format (JSON) and Constraints.

**Zero-shot vs few-shot?** Zero-shot gives no examples. Few-shot gives a few examples so the model copies the pattern.

**What is a system prompt?** Rules set before the user speaks: role, tone, limits and format.

## GitHub and process
**What is a branch?** A separate line of work. Mine is anika-aura-gen.

**Why not commit to main?** main holds the merged work. The Team Lead merges branches into it.

**What is a pull request?** A request to merge one branch into another.

**How did the team work?** The work was done mostly individually. One teammate joined the repository, and the others could not be reached.
