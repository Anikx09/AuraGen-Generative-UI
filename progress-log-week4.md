# AuraGen Progress Log: Week 4

## Built and tested
- Wizard step validator (server/llm-steps.js): checks that an LLM answer is valid JSON, has 3 to 5 steps, uses only real fields and uses each field exactly once. Eight checks passed (server/test-llm-steps.js).
- Browser WebSocket client (auragen-app/src/utils/serverClient.js): reconnects automatically and reports "connected" or "disconnected" so the app can fall back to its local score. Tested against the server (server/test-browser-client.js): 3 events sent, last score 75, wizard flag true, CLIENT OK.
- WebSocket server (server/index.js): receives tracker events, adds their weights, cools the score by 2 per second and sends the score with a wizard flag.

## Documentation
test-results.md, ppt-outline.md, report-outline.md, viva-questions.md, demo-script.md and the server README.

## Not built yet
- The app does not use the WebSocket client yet. The app still calculates its own score.
- The LLM call. The wizard steps still come from a rule-based placeholder.
- Database and deployment.

## Next steps
1. Connect useTracker to the client, with a fallback to the local score.
2. Add the LLM call with the validator and the rule-based fallback.
3. Finish the report and the presentation, and practise the demo.
