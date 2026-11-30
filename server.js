import express from "express"
import dotenv from "dotenv"
import cors from "cors"
import {connectMongoDB} from "./src/config/connectMongoDB.js"
import {videogameRoute} from "./src/routes/videogameRoute.js"
import { userRoute } from "./src/routes/userRoute.js"

dotenv.config()

const app = express()

app.use(express.json())
app.use(cors())

app.get("/", (req, res) => {
    res.send("API de videojuegos funcionando correctamente")
})

app.use("/videogames", videogameRoute())
app.use("/users", userRoute())

const PORT = process.env.PORT || 3001

const startServer = async () => {
    await connectMongoDB()

    app.listen(PORT, () => {
        console.log(`Servidor funcionando en el puerto ${PORT}`)
    })
}

startServer()