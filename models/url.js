const {mongoose} = require("../connection")

const urlSchema = mongoose.Schema({
    url:{
        type:String,
        unique:true,
        required:true
    },
    shortUrl:{
        type:String,
        unique:true,
        required:true
    },
    visitedCount:{
        type:Number,
        required:true
    }
})

const Url = mongoose.model("Url",urlSchema)

module.exports = Url