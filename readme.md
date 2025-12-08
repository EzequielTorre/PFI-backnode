# Mi App de Productos:

Una app backend simple hecha con Node.js y Express. Puedo ver todos los productos y solo el administrador puede crear, editar o borrar productos.

## Qué hace esta app?:

- Ver todos los productos
- Ver un producto por su ID
- Crear un producto (solo si eres admin)
- Editar un producto (solo si eres admin)
- Borrar un producto (solo si eres admin)
- Login para obtener un token de acceso

## Tecnologías que uso:

- Node.js - para ejecutar JavaScript en el servidor
- Express - para crear las rutas y manejar las requests
- Firebase - para guardar los datos en la nube
- JWT - para hacer login seguro con tokens
- CORS - para permitir requests desde otros sitios
- dotenv - para guardar configuraciones secretas

## Cómo funciona?:

1. Cuando mandas una request, primero pasa por las **rutas**
2. Si es una ruta protegida, verifica el **middleware** (token válido)
3. Luego va al **controller** que valida los datos
4. El **service** hace la lógica del negocio
5. El **model** guarda y obtiene datos de Firebase
6. Se devuelve la respuesta

## Códigos de error:

- **200** - Está bien, te devolvemos datos
- **201** - Creamos algo exitosamente
- **204** - Borramos algo exitosamente
- **400** - Mandaste datos mal
- **401** - Te falta el token o el token es inválido
- **403** - No tienes permisos (no eres admin)
- **404** - No encontramos lo que buscas
- **500** - Error del servidor

##  Autenticarse (Obtener el Token JWT):

Necesitas un token para acceder a las rutas protegidas.

**Credenciales por defecto** (del archivo `.env`):

- Email: `test@gmail.com`
- Contraseña: `123456`

## Autor Api - Back end - Proyecto Final:

- Nombre Alumno: Ezequiel Torres
- Profesor: Nicolas Riquelme
- Tutor/a: Ana Belen Zambon

