# Explicación de cómo funciona mi Proyecto (Actividad 3)

# 1. ¿Cómo se guardan los datos?
Para que los clientes y productos no se borren al cerrar la consola, creé una carpeta llamada `src/data/` con dos archivos llamados clientes productos de tipo json
Todo lo que es leer y escribir en estos archivos lo puse separado en la carpeta `src/utils/` (en los archivos `reader.ts` y `writer.ts`) para que el código esté más ordenado y no se mezcle con los menús. Uso funciones de `fs/promises` para que todo se haga de forma asíncrona.

 # ¿Cómo controlo los errores? (Manejo con try/catch)
Le puse bloques `try/catch` a la lectura y escritura para que la aplicación no se cierre por cualquier fallo:

- Si es la primera vez que se corre el programa y no encuentra los archivos `.json`, el `catch` detecta el error `ENOENT`, crea el archivo desde cero con un arreglo vacío `[]` y deja que el programa siga funcionando normal sin dar error.

- Si alguien mete mano al archivo de texto y rompe el formato, el programa avisa con un mensaje en la consola y devuelve un arreglo vacío para que los métodos de TypeScript (como `.push` o `.find`) no se rompan.

- En `validator.ts` reviso que no dejen campos obligatorios vacíos, que los números sean mayores a 0 y que los textos coincidan con las opciones de los Enums (como "Activo" o "Inactivo"). Si algo está mal, tira un error y no deja que se guarde basura en el archivo.