const mongoose = require("mongoose")

const CategoryShema = new mongoose.Schema({

    name:{
        type:String
    }

})

module.exports = mongoose.model('Category', CategoryShema);