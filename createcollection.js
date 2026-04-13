
const { MongoClient } = require("mongodb");

const url = "mongodb://127.0.0.1:27017";
const client = new MongoClient(url);

async function insertdata() {
    await client.connect();

    const db = client.db("AI-DS");

    const result = await db.collection("customer").insertOne({
        name: "Srinivasa",
        age: 25
    });

    console.log("Inserted:", result);

    await client.close();
}




























































insertdata();
