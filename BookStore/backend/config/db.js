const mongoose = require("mongoose")
const connectDB = async()=> {
    await mongoose.connect(process.env.MONGO_URI).then(()=>console.log("MongoDB connect successfully"))
}

module.exports = connectDB;