const Url = require("../models/url")
const {nanoid} = require("nanoid")

async function handleGetOnShortUrl(req,res){
    const shortUrlPassed = req.params.shortUrl
    if (!shortUrlPassed) {
        return res.status(401).send("Please Enter a valid url shortcut")
    }
    const realUrl = await Url.findOne({shortUrl : shortUrlPassed})
    if (!realUrl) {
        return res.status(200).send(shortUrlPassed)
    }
    const count = realUrl.visitedCount
    await realUrl.updateOne({visitedCount : count + 1})
    return res.status(301).redirect(realUrl.url)

}

async function handlePostOnUrl(req , res) {
    if (!req.params.url) {
        return res.status(401).send("Please Enter a valid url")
    }

    const urlEntry = Url();
    urlEntry.url = req.params.url
    urlEntry.shortUrl = nanoid()
    urlEntry.visitedCount = 0
    await urlEntry.save()
    return res.send("Entry created successfully ")
}

function handleGetOnShortUrlAnaltics(req, res) {
    Url.findOne({shortUrl : req.params.shortUrl})
    .then( (entry) => {
        return res.status(200).send("Total clicks are " + entry.visitedCount)
    })
    .catch( (err) => {
        return res.status(401).send("Error : " + err.message)
    })
}



module.exports = {handleGetOnShortUrl, handlePostOnUrl, handleGetOnShortUrlAnaltics}