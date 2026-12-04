# AuraGen Test Results

## 1. WebSocket server (server/test-client.js)
The test client sends 3 rage click events, one per second. The server adds 25 per event and cools the score by 2 per second.

| Server reply | Score | Wizard flag |
|---|---|---|
| after event 1 | 25 | false |
| one second later | 23 | false |
| after event 2 | 48 | false |
| one second later | 46 | false |
| after event 3 | 71 | true |
| one second later | 69 | true |

Result: the score rises with each event, cools down over time and the wizard flag turns true once the score reaches 60.

## 2. Wizard step validator (server/test-llm-steps.js)
Eight checks, all passed:
- the prompt contains every field key
- correct steps are accepted
- a missing field is rejected
- an invented field is rejected
- a repeated field is rejected
- too few steps is rejected
- JSON wrapped in code fences is parsed
- text that is not JSON is rejected

Result: an LLM answer that is wrong or made up is stopped before it reaches the user. The app falls back to the rule-based wizard.

## 3. Web app manual test
Steps: Reset demo, type answers, click Simulate struggle three times.
Result: the score rises, the wizard opens at 60, typed answers are kept, Next and Back move through 5 steps with a progress bar, and Show full form returns to the form.

## Not tested yet
- Browser connected to the WebSocket server (not built)
- A real LLM response (the LLM call is not built)
- A user test with real people comparing the long form and the wizard
