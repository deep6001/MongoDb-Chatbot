import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDb from "./config/db.js";
import { getSchemaOverview, promptSchemaDescription } from "./config/scema.js";
import gemini, { executeMongoQuery, geminiResult } from "./config/gemini.js";
import chatRoute from './routes/chatRoute.js'

dotenv.config();

// const db = await connectDb();
// const schema = await getSchemaOverview(db);
// const schemaDescription = promptSchemaDescription(schema);

// const question='list out all the username with their email id'
// const response= await gemini(question,schemaDescription);
// const result = await executeMongoQuery(db, response);
// console.log('result',result)


// const finalresult= await geminiResult(result,question)
// console.log(finalresult)

const app = express();
app.use(express.json());
app.use(cors());


app.use('/api/chat/',chatRoute);





app.listen(process.env.PORT, () =>
  console.log(`Server is running on port ${process.env.PORT}`)
);
export default app;
