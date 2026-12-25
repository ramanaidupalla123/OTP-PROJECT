const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();

const UserDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        console.log("MongoDB Connected Successfully");
    }
    catch (err) {
        console.log("Database Not Connected", err);
        throw err;
    }
};

module.exports = UserDB;