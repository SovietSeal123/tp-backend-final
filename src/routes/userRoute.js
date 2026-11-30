import express from "express"

import { registerUser, loginUser } from "../controllers/userController.js"

const userRoute = () => {
    const router = express.Router()

    router.post("/register", registerUser)
    router.post("/login", loginUser)

    return router
}

export { userRoute }