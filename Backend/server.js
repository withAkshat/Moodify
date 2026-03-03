require("dotenv").config()

const app = require("./src/app.js");
const connectToDB = require("./src/config/database.js");


connectToDB()

const PORT = process.env.PORT;

app.listen(PORT, (req, res)=>{
    console.log("Server is running!");    
})

    