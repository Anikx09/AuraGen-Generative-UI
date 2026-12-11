// Prepares the LLM request for wizard steps and checks the answer.
// The LLM call itself is not built yet. This file is the safe part around it.

// fields: [[section, key, label, type, options?], ...]  (same format as fields.js in the app)
export function buildPrompt(fields) {
  const list = fields.map((f) => `- ${f[1]} (${f[2]}, section: ${f[0]})`).join("\n");
  return [
    "Role: You are a UX assistant for financial forms.",
    "Task: Split the form fields below into 3 to 5 short wizard steps.",
    "Context: The user is struggling with a long loan application form.",
    'Format: Return only JSON like {"steps":[{"title":"...","fields":["fieldKey"]}]}.',
    "Constraints: Use only the field keys given below. Every field key must appear exactly once. Do not add new fields.",
    "",
    "Fields:",
    list,
  ].join("\n");
}

// Returns { ok: true } or { ok: false, reason }.
export function validateSteps(steps, fields) {
  if (!Array.isArray(steps) || steps.length < 3 || steps.length > 5) {
    return { ok: false, reason: "Expected 3 to 5 steps" };
  }
  const allowed = new Set(fields.map((f) => f[1]));
  const seen = new Map();
  for (const step of steps) {
    if (!step || typeof step.title !== "string" || !Array.isArray(step.fields) || step.fields.length === 0) {
      return { ok: false, reason: "Each step needs a title and a list of fields" };
    }
    for (const key of step.fields) {
      if (!allowed.has(key)) return { ok: false, reason: `Unknown field: ${key}` };
      seen.set(key, (seen.get(key) || 0) + 1);
    }
  }
  for (const key of allowed) {
    const count = seen.get(key) || 0;
    if (count === 0) return { ok: false, reason: `Missing field: ${key}` };
    if (count > 1) return { ok: false, reason: `Repeated field: ${key}` };
  }
  return { ok: true };
}

// Reads the model's text answer. Returns { ok: true, steps } or { ok: false, reason }.
export function parseSteps(text, fields) {
  let data;
  try {
    // Models sometimes wrap JSON in ``` fences. Remove them.
    data = JSON.parse(text.replace(/```json|```/g, "").trim());
  } catch {
    return { ok: false, reason: "Answer is not valid JSON" };
  }
  const result = validateSteps(data.steps, fields);
  return result.ok ? { ok: true, steps: data.steps } : result;
}
