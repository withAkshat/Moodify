const mongoose = require("mongoose")

function connectToDB(){

    mongoose.connect(process.env.MONGO_URI)
    .then(()=>{
        console.log("Database is connected!");
    })
    .catch((e)=>{
        console.log(e);
    })

}

module.exports = connectToDB