const express = require("express")
const {handleGetOnShortUrl, handlePostOnUrl, handleGetOnShortUrlAnaltics} = require("../controllers/url")


const urlRoute = express.Router()

urlRoute.get("/:shortUrl", handleGetOnShortUrl)
urlRoute.post("/:url", handlePostOnUrl)
urlRoute.get("/:shortUrl/analytics", handleGetOnShortUrlAnaltics)


module.exports = urlRoute