const { Router } = require("express")
const { registerUser, loginUser, getMe, logoutUser } = require("../controller/auth.controller.js")
const authUser = require("../middlewares/auth.middleware.js")

const authRouter = Router()

authRouter.post("/register", registerUser )
authRouter.post("/login", loginUser )
authRouter.post("/logout", authUser, logoutUser )
authRouter.get("/get-me", authUser, getMe)

module.exports = authRouter