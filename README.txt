Instrucciones de generacion y uso.

---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

A) Forma de uso.

1. Instalar la APK
2. Una vez abierta la APK, debe salir una pantalla emergente que indique "Otorgar permiso de acceso a todos los archivos".
	- Si no aparece esta pantalla emergente, se debe meter a los ajustes de la aplicacion y otorgarlos manualmente.
	- En dispositivos android 11 para arriba la pestaña emergente se genera automaticamente.
	- Si no se otorga este permiso, no podra acceder a ninguna de las funciones de la APK.
3. Una vez iniciada la sesion, debe acceder por medio de la cuenta de prueba. 
	- Rut: 1-9
	- Contraseña: 1234

3.1. Para agregar Operadores es necesario acceder al codigo fuente. Buscar en src/app/services/sql-database/Operadores.ts
	- Siguiendo el formato del usuario de prueba se pueden añadir mas operadores.
	{ 
    		rut: '1-9', 
    		password: '1234', 
    		rol: 'ADMIN', 
    		fecha_creacion: '26/01/2026', 
    		activo: 1 
  	}


4. Una vez dentro la API se encargara de obtener del servidor los datos respectivos automaticamente.
	- Si no existe conexion, la api no funcionara, por lo cual se debera apretar el boton cargar desde csv y cargar el archivo respectivo.
	- El formato del archivo es parecido al del json, por lo cual se debe asegurar que el csv u el json contengan los mismos datos:
	- Estos son los datos que carga la APP:
		{
		cod_nave, nom_nave, tip_mov, hora_conexion, num_bay, tip_bay, cod_oper, contenedor,
		tipo_contenedor, ubicacion, producto,
		pod, cmb, lamba, c_t, s_p, sum, ret, vent, hmc, o2, co2, usda1, usda2, usda3
		} 
5. Al editar una nave, si existe conexion a internet, se subira a la API, si no existe, se almacenara en la BD.

---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

B) Generacion de la APK

1. Para comenzar se obtiene el archivo desde whatsapp (Lo mas probable en el envio), este archivo no posee node_modules pero si las carpetas www y android.
2. Se accedera desde linea de comando por un terminal o consola de comandos y se accedera a la carpeta de la app utilizando el comando cd.
	- cd "Ruta del archivo"
	- Se puede mantener el click en la carpeta y arrastrarla hacia el terminal o consola de comandos cmd para obtener la ruta rapidamente.
3. Luego en la misma carpeteta se hace por consola de comandos -npm install, de esta manera se instalaran todas las dependencias de nodemodules para le proyecto.
4. El siguiente paso es (en caso de actualizacion de usuarios o modificacion de codigo) sincronizar el proyecto.
	- Se hara por consola de comandos el siguiente comando " npm run build & npx cap sync android " con esto aseguramos de actualizar tanto la carpeta web "www" y sincronizar la 			carpeta de android.
	- Para finalizar se usara el siguiente comando en la misma consola "npx cap open android" de esta manera se abrira automaticamente android estudio permitiendo asi crear la aPK
5. Una vez dentro de android studio nos fijaremos en la parte superior izquierda, a la derecha del logo, hacemos click en las barras y buscamos donde dice build y seleccionamos donde dice 
"generate signed app bundle or APK..." que creara la version ofuscada del codigo (Esta version ofuscada del por lo cual no funciona en simuladores de pc). 
	5.1 Dentro de "generate signed app bundle or APK...":
		- Seleccionamos APK
		- Luego solicitara una llave, esta se creara, primero seleccionamos "create new.." (si ya posee una "choose existing..."). Primero se selecciona un path o archivo que 		  		  contenga la llave (En mi caso use el escritorio simplemente) luego le añadimos una contraseña (en mi caso use 123456), Luego el alias lo puede cambiar si gusta a algo mas                    descriptivo como "refer-key00". Luego repetimos contraseña si gusta la misma. Luego rellenamos con datos falsos simplemente. 
		- En la siguiente ventana le damos a la version release y finalmente a el boton "create" para crear la apk.
6. Para obtener la app nos dirigimos dentro de "android\build\release" y aparece release "app-release.apk".
7. Aqui le cambiamos el nombre a algo mas descriptivo como refeerador o simplemente lo dejamos asi. Luego la enviamos via usb o por whatsapp a un telefono movil y la instalamos.

---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

C) Extracción y lectura de Base de Datos (SQLite) en PC

Este procedimiento permite extraer la base de datos generada por la aplicación para ser auditada o revisada en un computador (Windows/Mac) mediante conexión USB.

1. Descargar el visor de Base de Datos. En el computador, instalar si no posee algun visor gratuito de base de datos como "db browser for sqlite".

2. Conexión del Dispositivo Móvil
	- Conectar el celular o tablet al computador utilizando el cable USB.
	- En el dispositivo móvil, desplegar la barra de notificaciones superior.
	- Buscar la notificación que dice "Cargando dispositivo por USB" (o similar).
	- Tocar la notificación y cambiar el modo de conexión a "Transferencia de archivos" o "MTP".
	- Si no se realiza este cambio, el computador no podrá ver los archivos internos.

3. Extracción del archivo de respaldo
	- En el computador, abrir el explorador de archivos ("Este Equipo" o "Mi PC").
	- Entrar a la unidad que corresponde al dispositivo móvil (ej: "Galaxy S21" o "Tablet Lenovo").
	- Navegar a la siguiente ruta interna:
   		Almacenamiento Interno > Documents
	- Buscar el archivo llamado: "Reefer_System_Secure_Backup.db". Este archivo se genera y actualiza automáticamente cada vez que la App guarda datos, 
	  gracias al sistema de respaldo interno.
	- Copiar este archivo y pegarlo en el Escritorio del computador (o carpeta de preferencia).

4. Lectura de los datos
	- Abrir el programa "DB Browser for SQLite" instalado en el PASO 1.
	- Hacer clic en el botón "Abrir base de datos" (Open Database).
	- Seleccionar el archivo "Reefer_System_Secure_Backup.db" que copiamos al escritorio.
	- Dirigirse a la pestaña "Navegar Datos" (Browse Data).
	- En el menú desplegable "Tabla", seleccionar:
   		- "contenedores": Para ver todos los registros de reefers, temperaturas y estados.
   		- "usuarios": Para ver los operadores registrados y sus estados (activos/inactivos).

---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
 
 
