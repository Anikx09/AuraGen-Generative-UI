# AuraGen Progress Log

Dates follow the GitHub commit history on branch anika-aura-gen.

## Week 1 (9 to 15 Nov): foundation
- Created the repository and the personal branch anika-aura-gen
- Wrote the project overview, the problem statement and the roadmap
- Listed the loan form fields (5 sections, 18 fields)
- Wrote the work distribution document

## Week 2 (16 to 23 Nov): prototype and React app
- Built a single-file React prototype (auragen-prototype.html) with the form, tracker, struggle score and wizard
- Wrote the prototype guide and the architecture document
- Wrote notes on Session 1 (Generative AI and LLMs) and Session 2 (prompt engineering)
- Created the Vite React app and split the form into components: Field, Form, and a fields data file
- Added the tracker hook (erratic mouse movement, rage clicks, hesitation) and the live struggle score
- Added the wizard component and the automatic switch to the wizard at score 60

## Week 3 (24 Nov onwards): polish and backend
- Styled the app (header band, cards, dark mode)
- Updated the README with the status table, run steps and screenshots
- Added SETUP.md so teammates can run the project
- Added the live monitor panel (counters, score graph, Simulate struggle and Reset demo) and a progress bar in the wizard
- Built a Node.js WebSocket server (ws) that receives tracker events and calculates the score
- Tested the server with a test client: scores 25, 23, 48, 46, 71 (wizard true), 69
- Wrote the server README and the Mid Review demo script

## Not built yet
- Connect the browser tracker to the WebSocket server (with a fallback to the local score)
- LLM-generated wizard steps with output validation (the wizard currently uses a rule-based placeholder)
- Session storage and deployment

## Next steps
1. Connect the browser to the WebSocket server
2. Write the LLM prompt (Role, Task, Context, Format, Constraints) and validate its JSON output
3. Add session storage, deploy, and prepare the report, PPT and final demo
