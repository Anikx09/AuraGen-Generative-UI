import { buildPrompt, validateSteps, parseSteps } from "./llm-steps.js";

const fields = [
  ["Personal Details", "fullName", "Full name", "text"],
  ["Personal Details", "dob", "Date of birth", "date"],
  ["Address", "city", "City", "text"],
  ["Address", "pin", "PIN code", "text"],
  ["Identity (KYC)", "pan", "PAN number", "text"],
  ["Employment and Income", "income", "Monthly income", "number"],
  ["Loan Details", "amount", "Loan amount", "number"],
  ["Loan Details", "tenure", "Repayment period", "number"],
];

let failed = 0;
function check(name, condition) {
  console.log(`${condition ? "PASS" : "FAIL"}: ${name}`);
  if (!condition) failed += 1;
}

const good = [
  { title: "About you", fields: ["fullName", "dob"] },
  { title: "Address", fields: ["city", "pin"] },
  { title: "Identity and income", fields: ["pan", "income"] },
  { title: "Loan", fields: ["amount", "tenure"] },
];

check("prompt contains every field key", fields.every((f) => buildPrompt(fields).includes(f[1])));
check("good steps are accepted", validateSteps(good, fields).ok);
check("missing field is rejected", !validateSteps([good[0], good[1], good[2], { title: "Loan", fields: ["amount"] }], fields).ok);
check("invented field is rejected", !validateSteps([good[0], good[1], good[2], { title: "Loan", fields: ["amount", "tenure", "ssn"] }], fields).ok);
check("repeated field is rejected", !validateSteps([good[0], good[1], good[2], { title: "Loan", fields: ["amount", "tenure", "pan"] }], fields).ok);
check("too few steps is rejected", !validateSteps(good.slice(0, 2), fields).ok);
check("JSON in code fences is parsed", parseSteps("```json\n" + JSON.stringify({ steps: good }) + "\n```", fields).ok);
check("text that is not JSON is rejected", !parseSteps("Sure! Here are your steps", fields).ok);

console.log(failed === 0 ? "All checks passed" : `${failed} check(s) failed`);
process.exit(failed === 0 ? 0 : 1);
