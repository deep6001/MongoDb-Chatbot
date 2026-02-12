import connectDb from "../config/db.js";
import { getSchemaOverview, promptSchemaDescription } from "../config/scema.js";
import gemini, { executeMongoQuery, geminiResult } from "../config/gemini.js";

export const SendQuestion = async (req,res) => {
  const { question } = req.body;

  try {
    const db = await connectDb();
    const schema = await getSchemaOverview(db);
    
    const schemaDescription = promptSchemaDescription(schema);

    console.log(schemaDescription)

    const response = await gemini(question, schemaDescription);
    const result = await executeMongoQuery(db, response);
    console.log("result", result);

    const finalresult = await geminiResult(result, question);
 

    res.status(200).json({ finalresult });
  } catch (error) {
    console.log("error", error);
    res.status(500).json({ error: "Failed to process question." });
  }
};
