const express = require('express');
const { MongoClient } = require('mongodb');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Kubernetes DNS name for the database service
const uri = "mongodb://mongodb-service:27017";
const client = new MongoClient(uri);

app.get('/api/data', async (req, res) => {
    try {
        await client.connect();
        const database = client.db('mydb');
        const collection = database.collection('items');
        const items = await collection.find({}).toArray();
        res.json(items);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.post('/api/data', async (req, res) => {
    try {
        await client.connect();
        const database = client.db('mydb');
        const collection = database.collection('items');
        const result = await collection.insertOne(req.body);
        res.json(result);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.listen(3001, () => console.log('Backend running on port 3001'));