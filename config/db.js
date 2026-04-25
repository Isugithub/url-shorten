const mongoose = require("mongoose");

const connectDB = async () => {
    try {
        // We put the string directly inside the connect function
        await mongoose.connect("mongodb+srv://isulakshani57_db_user:1234@cluster0.whg6c6a.mongodb.net/test?retryWrites=true&w=majority");

        console.log("MongoDB Connected Successfully!");
    } catch (error) {
        console.error("Connection Error: ", error.message);
        process.exit(1);
    }
};

module.exports = connectDB;