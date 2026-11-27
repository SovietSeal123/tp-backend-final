import mongoose from "mongoose"

const connectMongoDB = async () => {
    try {
        await mongoose.connect(process.env.URI_DB)

        console.log("Conectado a MongoDB correctamente")
    } catch (error) {
        console.log("Error al conectar con MongoDB:", error.message)
        process.exit(1)
    }
}

export {connectMongoDB}