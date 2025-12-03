# Instrucciones para limpiar archivos de bloqueo MySQL

## Paso 1: Cerrar XAMPP completamente

## Paso 2: Eliminar archivos de bloqueo
Navega a: `c:\xampp\mysql\data\`

Busca y ELIMINA estos archivos si existen:
- `ibdata1` (CUIDADO - Esto borrará datos, solo si es necesario)
- Archivos `.ib_logfile*`
- Archivos `.err`

## Paso 3: Iniciar XAMPP como administrador

## Alternativa más segura:
1. Ve a `c:\xampp\mysql\data\`
2. Busca el archivo `mysql_error.log` o similar
3. Abre el archivo y lee los últimos errores
4. Esto te dirá exactamente qué está causando el problema

## Paso 4: Cambiar puerto (si todo lo demás falla)
Si nada funciona, puedes cambiar el puerto de MySQL:
1. Abre `c:\xampp\mysql\bin\my.ini`
2. Busca `port=3306`
3. Cámbialo a `port=3307`
4. Actualiza tu archivo `backend/config.js` para usar el puerto 3307
