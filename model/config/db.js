import {MongoClient} from 'mongodb'

const ConnectDb = async () => {
  try {
    const client = new MongoClient(process.env.MONGO_URL);
    await client.connect();
    
    const db = client.db(process.env.DB_NAME);
    console.log("Connected DB:", db.databaseName);
    console.log('Database Connected successfully!');
    return db;
  } catch (error) {
    console.log(error);
    process.exit(1);
  }
};

export default ConnectDb;
