import express from "express"

import {getVideogames, createVideogame, updateVideogame, deleteVideogame} from "../controllers/videogameController.js"

const videogameRoute = () => {
    const router = express.Router()

    router.get("/", getVideogames)
    router.post("/", createVideogame)
    router.put("/:id", updateVideogame)
    router.delete("/:id", deleteVideogame)

    return router
}

export { videogameRoute }