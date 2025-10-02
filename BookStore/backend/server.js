const express = require("express")
const app = express()

const cors = require("cors") //Liaison entre Backend et frontend
const dotenv =  require("dotenv").config()


const connectDB = require("./config/db")

connectDB();
app.use(cors())
app.use(express.json())

app.use("/users", require("./routes/Users"))
app.use("/books", require("./routes/books"))
app.use("/category", require("./routes/category"))
app.use("/images", express.static("images"))



const PORT = process.env.PORT || 3000

app.listen(PORT,()=> {
    console.log(`server is running on port ${PORT}`)
    
})