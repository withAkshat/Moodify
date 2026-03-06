const express = require("express");
const cookieParser = require("cookie-parser")
const cors = require("cors")
const app = express();

const authRouter = require("../src/routes/auth.routes.js");
const { songRouter } = require("./routes/song.routes.js");

app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}))


app.use(express.json())
app.use(cookieParser())


/**
 * Routes 
 */
app.use("/api/auth/", authRouter)
app.use("/api/song/", songRouter)

module.exports = app;

