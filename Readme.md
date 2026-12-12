# Plataforma de Gestión de Eventos — Backend II

API REST desarrollada con Node.js y Express para una plataforma de gestión de eventos. Este proyecto corresponde a la primera pre-entrega del curso Backend II y tiene como objetivo establecer una estructura inicial organizada por capas, preparada para incorporar nuevas funcionalidades en futuras entregas.

## 🎯 Objetivo del proyecto

Construir la estructura base de una API REST aplicando una arquitectura en capas, con separación de responsabilidades y una organización que facilite el mantenimiento y la escalabilidad del proyecto.

En esta primera etapa se prepara la estructura para los siguientes recursos:

- **Events:** estructura inicial para la gestión de eventos.

## 🛠️ Tecnologías utilizadas

- **Node.js:** entorno de ejecución de JavaScript.
- **Express :** framework para desarrollar la API REST.
- **JavaScript ES Modules (ESM):** sistema de módulos mediante `import` y `export`.
- **dotenv:** gestión de variables de entorno.
- **Nodemon:** reinicio automático del servidor durante el desarrollo.
- **MongoDB:** base de datos NoSQL.
- **Mongoose:** modelado y conexión con MongoDB.
- **bcrypt** para hashear y compara contraseñas
- **ZOD** para validacion de datos
- **cookie-parser** para leer cookies para el loguin de usuarios
- **JWT** utilizado para firmar los token


## 📦 Instalación

### 1. Clonar el repositorio

```bash
git clone https://github.com/MartinfMelendez/BackEnd-2.git
```

### 2. Ingresar a la carpeta del proyecto

```bash
cd BackEnd-2
```

### 3. Instalar las dependencias

```bash
npm install
```

### 4. Configurar las variables de entorno

Crear un archivo `.env` en la raíz del proyecto, tomando como referencia `.env.example`.

```env
PORT=8080
MONGO_URL=MONGO_URL
NODE_ENV=development

**Importante:** los valores son de ejemplo. La conexión a MongoDB y la autenticación con JWT corresponden a futuras implementaciones; no implica que estén activas en esta primera entrega. No subir el archivo `.env` al repositorio.

## ▶️ Ejecución del servidor

Para iniciar el servidor en modo desarrollo, ejecutar:

```bash
npm run dev
```

Este comando utiliza Nodemon para reiniciar automáticamente la aplicación cuando detecta cambios en los archivos.

Una vez iniciado el servidor, se podrá acceder a la API en:

```text
http://localhost:8080/api
```

El puerto utilizado dependerá del valor configurado en la variable de entorno `PORT`.

## 🗂️ Estructura del proyecto

La organización propuesta para el proyecto sigue una arquitectura en capas:

```text
BackEnd-2/
├── src/
│   ├── app.js
│   ├── server.js
│   ├── config/
│   │   ├──config.js
|   |   └──database.config.js 
│   ├── routes/
│   │   ├── router.js
│   │   ├── health.router.js
│   │   ├── events.router
│   │   |     └── events.router.js
│   │   ├── sessions.router
│   │   |     └── sessions.router.js
│   ├── controllers/
|   |   ├──events.controller.js
|   |   └──session.controller.js
│   ├── services/
|   |   ├──events.service.js
|   |   └──session.service.js
│   ├── repositories/
|   |   ├──events.repository.js
|   |   ├──manager.repository.js
|   |   └──session.repository.js
│   ├── DAO/
|   |   ├──mongo
|   |   |   ├──events.mongo.js
|   |   |   ├──manager.mongo.js
|   |   |   └──user.mongo.js
│   |   └── models/
│   │       ├──events.model.js
|   |       └──users.model.js
│   ├── middlewares/
|   |   ├──errorHandler.js
|   |   ├──validacion.middleware.js
|   |   ├──authMiddleware.js
|   |   └──notFound.middleware.js
│   └── utils/
|       ├──APIErrors.js
|       ├──registrarValidacion.js
|       ├──jwt.js
|       └──password.js
├── .env
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
└── Readme.md
```

### Responsabilidades de cada capa

| Carpeta o archivo | Responsabilidad |
|---|---|
| `app.js` | Configura Express, los middlewares y las rutas de la aplicación. |
| `server.js` | Inicia el servidor y escucha en el puerto configurado. |
| `config/` | Centraliza la configuración de la aplicación. |
| `routes/` | Define los endpoints y vincula las rutas con sus controladores. |
| `controllers/` | Recibe las solicitudes HTTP y gestiona las respuestas. |
| `services/` | Contiene la lógica de negocio. |
| `repositories/` | Abstrae las operaciones de acceso a los datos. |
| `dao/` | Organiza la capa de acceso a datos (*Data Access Object*). |
| `models/` | Define la estructura de los datos, como usuarios y eventos. |
| `middlewares/` | Aloja funciones intermedias para procesar las solicitudes. |
| `utils/` | Contiene funciones auxiliares reutilizables. |

## 📡 Endpoints de la API

La API utiliza el prefijo `/api` para organizar sus recursos.

### 1. Estado del servidor

**GET** `/api/health`

Permite comprobar si el servidor está activo.

Respuesta esperada:

```json
{
  "status": "ok",
  "message": "Servidor activo"
}
```

Código HTTP esperado: `200 OK`.

### 2. Listado de eventos

**GET** `/api/events`

Endpoint inicial para consultar los eventos disponibles. En esta primera etapa puede devolver una lista vacía.

Respuesta esperada:

```json
{
  "status": "success",
  "payload": []
}
```

Código HTTP esperado: `200 OK`.

### 3. Listado de Usuarios

**GET** `/api/sessions`

Endpoint inicial para consultar los usuarios creados. En esta etapa devuelve un listado con los usuarios creados sin mostrar el rol y la contraseña de los usuarios.

Respuesta esperada:

```json
{"status":"Success","payload":[
  {"firstName":"juan","lastName":"pérez","email":"juan.perez@example.com"},
  {"firstName":"juan","lastName":"pérez","email":"perez.juan@example.com"},{
    "firstName":"martin","lastName":"melendez","email":"martinz@example.com"}]
}
```

Código HTTP esperado: `200 OK`.

### 4. Creacion de Usuarios

**POST** `/api/session/register`

Endpoint utilizado para la creacion de usuarios nuevos. 
En este endpoint se crea un usuairo nuevo, previamente a traves de el middleware validacion.middleware.js se valida antes de que ingrese al controller que los datos cumplan con el formato correspondiente, esto se logra utilizando la libreria de ZOD.
Con respecto a la contraseña a traves de bcrypt se realizar un hash para evitar que la contraseña ingrese en formato texto plano.
Al devolver la respuesta al cliente solo se devuelven los datos relevantes para el, ocultando de esta forma el rol y la contraseña creada.

Respuesta esperada:

```json
{"status":"Success","payload":{"firstName":"juan","lastName":"pérez","email":"juan.perez@example.com"}}
```
Código HTTP esperado: `201 Created`.

Respuesta esperada en caso de que el mail ya se encuentre registrado:

```json
{"success":false,"errorName":"APIError","message":"Email ya se encuentra registrado"}
```

Código HTTP esperado: `409 Conflict`.

Respuesta esperada en caso de que alguno de los campos no este completo o sea invalido el mail

```json
{"success":false,"errorName":"APIError","message":"Error de validación","details":{"firstName":["El nombre es un campo obligatorio y debe contener al menos 3 caracteres"],"lastName":["El apellido es un campo obligatorio y debe contener al menos 3 caracteres"],"email":["El formato de email no es válido"]}}
```

Código HTTP esperado: `400 Bad Request`.

### 4. Loguin de Usuarios

**POST** `/api/session/loguin`

Endpoint utilizado para poder loguear un usuario utilizando JWT para la configuracion del token y Cookie para almacenar esta informacion y utilizarla en otros endpoint.
Se debe de pasar en el body el email y contraseña del usuario, la cual sera validada contra la base de datos para ver su existencia.

Repuesta esperada en caso de que email y clave sean correcta. 
***El token esta abreviado a modo de ejemplo.***

```json
{"status":"Success",
"message":"Login exitoso",
"payload":{"accesstoken":"eyJhbGciOiJCI6IkpXVCJ9.eyJ1c2VyIjp7ImlkIjoiNmIxYzhjMzE3M.bo8koN0L5",
           "user":{"id":"6b1c8c3171e5ea1965a3628b",
           "email":"martin.melendez@example.com",
           "role":"user"}}}
```

Código HTTP esperado: `200 OK`.

Respuesta esperada en caso de que el email o la clave no sean validos. Esto contempla que el email ingresado no este registrado en la base de datos.

```json
{"success":false,
"errorName":"APIError",
"message":"Credenciales inválidas",
"details":null}
```

Código HTTP esperado: `401 Unauthorized`.

### 4. Ruta protegida

**GET** `/api/session/current`

Este endpoint es utilizado para validar como ruta protegida. Para ingresar a esta ruta el usuario previamente debe de haberse logueado en la ruta de loguin. Sin este paso previo no se podra ingresar a current.

```json
{"status":"success",
"message":"Usuario autenticado correctamente",
"payload":{"id":"6b1c8c3171e5ea1965a3628b",
          "email":"martin.melendez@example.com",
          "role":"user"}}
```

Código HTTP esperado: `200 OK`.

Respuesta esperada cuando el usuario no se logueo previamente.

```json
{"success":false,
"errorName":"APIError",
"message":"Usuario no autenticado",
"details":null}
```

Código HTTP esperado: `401 Unauthorized`.

## 🔐 Seguridad y configuración

El proyecto utiliza un archivo `.env` para configurar valores específicos del entorno de ejecución.

Las variables previstas para la evolución del proyecto son:

| Variable | Descripción |
|---|---|
| `PORT` | Puerto en el que escucha el servidor. |
| `NODE_ENV` | Entorno de ejecución, por ejemplo `development`. |
| `MONGO_URL` | Cadena de conexión prevista para MongoDB. |
| `JWT_SECRET` | Clave para firmar nuestro token |
| `JWT_EXPIRES_IN` | Tiempo en el que expira el token |

El archivo `.gitignore` excluye `.env` y `node_modules` para evitar publicar credenciales y dependencias instaladas.

**Proyecto académico — Backend II**  
Repositorio: [BackEnd-2](https://github.com/MartinfMelendez/BackEnd-2)
