const fs = require('fs');
const { MongoClient } = require('mongodb');
const csv = require('csv-parser');

const url = process.env['MONGO_URL'];
const dbName = 'waterDB';
const collectionName = 'waterlevel';
const csvFilePath = '../data/output1final.csv';

async function uploadCSV() {
    const client = new MongoClient(url);

    try {
        await client.connect();
        console.log("Connected successfully to MongoDB");

        const db = client.db(dbName);
        const collection = db.collection(collectionName);

        let results = [];
        let count = 0;
        const BATCH_SIZE = 5000; 

        const readStream = fs.createReadStream(csvFilePath)
            .pipe(csv())
            .on('data', async (data) => {
                const document = {
                    state: data.state,
                    district: data.district,
                    block: data['BLOCK '],
                    village: data['VILLAGE '],
                    lat: parseFloat(data.lat),
                    lng: parseFloat(data.lng),
                    date: data.Date,
                    waterLevel: parseFloat(data.waterLevel),
                    status: data.status,
                    year: parseInt(data.year),
                    trend: data.trend
                };

                results.push(document);

                if (results.length >= BATCH_SIZE) {
                    readStream.pause();
                    await collection.insertMany(results);
                    count += results.length;
                    console.log(`Inserted ${count} records...`);
                    results = [];
                    readStream.resume();
                }
            })
            .on('end', async () => {
                if (results.length > 0) {
                    await collection.insertMany(results);
                    count += results.length;
                }
                console.log(`Finished! Total records inserted: ${count}`);
                await client.close();
            })
            .on('error', (err) => {
                console.error("Error reading CSV:", err);
            });

    } catch (err) {
        console.error("Error connecting to MongoDB:", err);
    }
}

uploadCSV();