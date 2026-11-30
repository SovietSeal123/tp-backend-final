import express from "express"
import {getVideogames, createVideogame, updateVideogame, deleteVideogame} from "../controllers/videogameController.js"
import { verifyToken } from "../middlewares/verifyToken.js"

const videogameRoute = () => {
    const router = express.Router()

    router.get("/", verifyToken, getVideogames)
    router.post("/", verifyToken, createVideogame)
    router.put("/:id", verifyToken, updateVideogame)
    router.delete("/:id", verifyToken, deleteVideogame)

    return router
}

export { videogameRoute }