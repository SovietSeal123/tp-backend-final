import mongoose from "mongoose"

const videogameSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim:true,
        minlength: 1
    },
    developer: {
        type: String,
        required: true,
        trim:true
    },
    genre: {
        type: String,
        required: true,
        trim:true
    },
    platform: {
        type: String,
        required: true,
        trim:true
    },
    releaseYear: {
        type: Number,
        required: true,
        min: 1950,
        max: new Date().getFullYear()
    },
    price: {
        type: Number,
        required: true,
        min: [0, "Price cannot be negative"]
    },
    available: {
        type: Boolean,
        default: true
    }
})

const videogameModel = mongoose.model("videogames", videogameSchema)

export {videogameModel}