const mongoose = require('mongoose');
const dotenv = require('dotenv');
const dns = require("dns")
dotenv.config();

const connectDB = async () => {

    dns.setServers(["1.1.1.1", "8.8.8.8"])
    
    try {

        await mongoose.connect(process.env.MONGO_DB);

        console.log('Connected to MongoDB');

    } catch (err) {

        console.log(`Could not connect to MongoDB: ${err}`);

    }
};

module.exports = connectDB;