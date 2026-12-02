# API de Videojuegos

## Descripción

Este proyecto consiste en una API REST desarrollada con Node.js, Express y MongoDB que permite gestionar un catálogo de videojuegos.

La API cuenta con operaciones CRUD para administrar videojuegos y un sistema de autenticación de usuarios mediante JSON Web Tokens (JWT).

## Tecnologías utilizadas

* Node.js
* Express
* MongoDB
* Mongoose
* bcryptjs
* jsonwebtoken
* dotenv
* cors

## Instalación

#### Clonar el repositorio:

git clone https://github.com/SovietSeal123/tp-backend-final.git

#### Instalar las dependencias:

* npm install express mongoose dotenv cors bcryptjs jsnwebtoken

## Variables de entorno

Crear un archivo .env en la raíz del proyecto y configurar las siguientes variables:

PORT= 3001
URI_DB= mongodb://127.0.0.1:27017/api-videojuegos

## Ejecución

#### Para iniciar el servidor en modo desarrollo:

npm run dev

#### Para iniciar el servidor normalmente:

npm start

La API estará disponible en: http://localhost:3001

## Endpoints

Todas las rutas de videojuegos requieren autenticación mediante JWT.

#### Videojuegos

| Método | Endpoint | Descripción |
| --- | --- | --- |
| GET | /videogames | Obtener todos los videojuegos |
| POST | /videogames | Crear un videojuego |
| PUT | /videogames/:id | Actualizar un videojuego |
| DELETE | /videogames/:id | Eliminar un videojuego |

#### Usuarios

| Método | Endpoint | Descripción |
| --- | --- | --- |
| POST | /users/register | Registrar un usuario |
| POST | /users/login | Iniciar sesión |


## Autenticación

El sistema utiliza JWT para proteger las rutas de videojuegos.

Para acceder a ellas:

1. Registrar un usuario mediante /users/register.
2. Iniciar sesión mediante /users/login.
3. Copiar el token JWT recibido.
4. Enviar el token en el encabezado de las peticiones protegidas utilizando el formato:
    <b>Authorization: Bearer token</b>

Las contraseñas se almacenan utilizando hashing mediante bcryptjs.