const { MongoClient } = require("mongodb");
const url = "mongodb://127.0.0.1:27017";
const client = new MongoClient(url);
async function connectDB() {
 try {
 await client.connect();
 console.log("Database connected successfully!");
 const db = client.db("AI-DS");
 console.log("Database created!");
 } catch (error) {
 console.log("Error:", error);
} finally {
await client.close();
 }
}
connectDB();
