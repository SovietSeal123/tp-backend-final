import {videogameModel} from "../models/videogameModel.js"

const getVideogames = async (req, res) => {
    try {
        const videogames = await videogameModel.find()

        res.status(200).json(videogames)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

const createVideogame = async (req, res) => {
    try {
        const newVideogame = new videogameModel(req.body)

        await newVideogame.save()

        res.status(201).json(newVideogame)
    } catch (error) {
        res.status(400).json({ message: error.message })
    }
}

const updateVideogame = async (req, res) => {
    try {
        const updatedVideogame = await videogameModel.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        )

        if (!updatedVideogame) {
            return res.status(404).json({ message: "Videogame not found" })
        }

        res.status(200).json(updatedVideogame)
    } catch (error) {
        res.status(400).json({ message: error.message })
    }
}

const deleteVideogame = async (req, res) => {
    try {
        const deletedVideogame = await videogameModel.findByIdAndDelete(req.params.id)

        if (!deletedVideogame) {
            return res.status(404).json({ message: "Videogame not found" })
        }

        res.status(200).json({ message: "Videogame deleted successfully" })
    } catch (error) {
        res.status(400).json({ message: error.message })
    }
}

export {getVideogames, createVideogame, updateVideogame, deleteVideogame}