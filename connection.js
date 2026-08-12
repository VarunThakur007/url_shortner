const mongoose = require("mongoose")

function connectMongoDb(uri) {
    mongoose.connect(uri)
    .then( () => {
        console.log("database connected successfull")
    })
    .catch( (err) => {
        console.log("database connected error" + err.message)
    })
}

module.exports = {connectMongoDb,mongoose}