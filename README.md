## M7-9-Evaluacion-final

## Descripción
Proyecto de gestión de países, con información de continente, población y PIB (2019 y 2020).  
Permite **listar, agregar y eliminar países** mediante un backend en Node.js con PostgreSQL y un frontend sencillo en HTML/CSS/JS.




## Tecnologías utilizadas
- Node.js  
- Express  
- PostgreSQL  
- pg + pg-cursor  
- HTML / CSS / JavaScript  
- Dotenv 

## Estructura Proyecto
![Texto alternativo](https://github.com/AlvarezF7/M7-9-evaluacion-final/blob/main/public/img/estructura_proyecto.png)

## Funcionalidades
- Permite al usuario elegir la cantidad de registros a mostrar (5, 10 o 20) al cargar la lista de países.   El backend devuelve ese bloque de datos usando un cursor para optimizar la consulta. 
- Agregar un nuevo país con su PIB.  
- Eliminar un país de la base de datos.  
- Guardar las acciones realizadas en la tabla `paises_data_web`.  
- Frontend interactivo con formularios y botones, mostrando errores del backend.


## Endpoints

| Método | Ruta | Descripción | Parámetros |
|--------|------|-------------|------------|
| GET    | `/api/paises?limit=N` | Lista los países | `limit` (opcional, cantidad de registros a mostrar) |
| POST   | `/api/paises` | Agrega un nuevo país | JSON `{ nombre, continente, poblacion, pib_2019, pib_2020 }` |
| DELETE | `/api/paises/:nombre` | Elimina un país por nombre | `nombre` (en la URL) |
| GET    | `/api/health` | Verifica que el servidor está activo | – |


## Instrucciones de ejecución

1. Renombrar el archivo **.env_ejemplo** a **.env** y completar con tus credenciales de PostgreSQL.
2. Crear la base de datos y ejecutar el script **complemento evaluacion final**.
3. Instalar dependencias: **npm install**
4. Ejecutar servidor:**npm start**
5. Abrir en el navegador: http://localhost:3000


## Notas
- Este proyecto tambien pertenece a la base da datos **finanzas_m7** al ser un proyecto academico se utilizo la misma base para todas las tablas del modulo por temas de practicidad.



## Autor
Fernanda Álvarez para curso Fullstack Javascript Sence.
