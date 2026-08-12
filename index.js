const {connectMongoDb} = require("./connection")
const url = "mongodb://127.0.0.1:27017/urlshortner"
connectMongoDb(url)

const express = require("express")
const app = express()
app.use(express.json());

const urlRoute = require("./routes/url")

app.use("/",urlRoute)

app.listen(8000)