const express = require("express")
const upload = require("../middlewares/upload.middleware")
const { uploadSong, getSong } = require("../controller/song.controller.js")

const songRouter = express.Router()

songRouter.post("/", upload.single("song"), uploadSong)
songRouter.get("/", getSong)

module.exports = { songRouter }