import { GoogleGenAI } from "@google/genai";

const gemini = async (question, schema) => {
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  console.log("schema in gemini config:", schema);

  const prompt = `
You are an automated MongoDB query generator.

Your ONLY task is to output a SINGLE valid JavaScript MongoDB query that can be executed using the Node.js MongoDB driver.

STRICT RULES (Must Follow):
1. Output ONLY raw JavaScript code.
2. Do NOT include explanations, comments, markdown, or extra text.
3. Do NOT use \`\`\` or language tags.
4. Do NOT wrap output in quotes.
5. Do NOT use Mongo shell-only functions (like getCollectionNames).
6. Use ONLY methods supported by the Node.js MongoDB driver.
7. The output must start with "db.collection(" or "await db.collection(" and be directly executable.
8. If aggregation is needed, use db.collection('name').aggregate([...]).
9. Do NOT invent fields or collections.
10. ALWAYS use db.collection('name') syntax. NEVER use db.name.
11. If the question cannot be answered using the schema, output exactly: null

Any violation of these rules is an error.

Schema:
--------------------
${schema}
--------------------

User Question:
${question}

Output:
(Only the JavaScript MongoDB query, nothing else)
`;


  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt,
  });
  console.log(response.text);

  const text = response.text;

  // Clean up formatting if needed
  const cleanQuery = text
    .replace(/```(js|javascript)?/gi, "") // remove ```js, ```javascript
    .replace(/```/g, "") // remove closing ```
    .replace(/^javascript\s*/i, "") // remove standalone "javascript" at the start
    .trim();

  console.log("Generated Query:\n", cleanQuery);
  return cleanQuery;
};

export const executeMongoQuery = async (db, queryStr) => {
  try {
    const fn = new Function(
      "db",
      `"use strict"; return (async () => { return ${queryStr}; })()`
    );

    let result = await fn(db);

    // Convert cursor to array if needed
    if (result?.toArray) {
      result = await result.toArray();
    }

    return result;

  } catch (err) {
    console.error("Query execution error:", err);
    return { error: err.message };
  }
};


export const geminiResult = async (result, question) => {
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

  const prompt = `
You are a smart MongoDB result interpreter.

Given the following question and the MongoDB query result, do the following:
- Understand the intent of the question.
- If the question asks to **list items**, return a list or table format.
- If the question involves **summary values** (e.g., total, average), return a clear sentence.
- Format the answer to be human-readable and directly answer the question.
- Do not include technical jargon or MongoDB syntax.

---
Question:
${question}

MongoDB Query Result:
${JSON.stringify(result, null, 2)}
---

Now, provide the final answer in a suitable human-readable format.
`;

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt,
  });
  console.log(response.text);

  const text = response.text;

  return text;
};

export default gemini;
