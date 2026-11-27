import mongoose from "mongoose"

const videogameSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    developer: {
        type: String,
        required: true
    },
    genre: {
        type: String,
        required: true
    },
    platform: {
        type: String,
        required: true
    },
    releaseYear: {
        type: Number,
        required: true
    },
    price: {
        type: Number,
        required: true,
        min: 0
    },
    available: {
        type: Boolean,
        default: true
    }
})

const videogameModel = mongoose.model("videogames", videogameSchema)

export {videogameModel}