const { default: mongoose } = require("mongoose");


async function connectDb() {
    try {
        console.log(process.env.MONGO_URL);
        await mongoose.connect(process.env.MONGO_URL);       
        console.log("connected");
    } catch (error) {
        console.log(error);
    }
}

module.exports = connectDb;