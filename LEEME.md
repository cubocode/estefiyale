# Invitación Estefi & Ale · 03/04/2027

## Cambiar datos
Todo lo editable está en `src/config.js` (lugares, horarios, valor, alias, WhatsApp).

- **WhatsApp para confirmar:** en `whatsapp` está un botón para Estefi y otro para Ale.
- **Música:** copiá la canción como `public/musica.mp3`. Arranca sola al abrir el sobre,
  aparece el reproductor y un botón flotante para pausarla. Sin ese archivo no se muestran.
- **Galería:** copiá las fotos a `public/fotos/` y ponelas en `fotos`, por ejemplo
  `['fotos/1.jpg', 'fotos/2.jpg']`. Mejor verticales y livianas (menos de 300 KB cada una).
  Sin fotos, la galería no aparece.

## Cantidad de personas
Se pone al final del link:

    https://tudominio.com/1   → invitación para 1 persona
    https://tudominio.com/2   → para 2
    https://tudominio.com/4   → para 4

El sobre y la tarjeta muestran "Invitación para 4 personas" y en la confirmación
solo se puede elegir de 1 a 4. Sin número, la invitación no indica cantidad.
(Opcional: `https://tudominio.com/4?n=Familia%20Pérez` pone además el nombre en el sobre.)

La invitación tiene que estar en la raíz del dominio o de un subdominio
(ej. `boda.tudominio.com`), no en una subcarpeta.

## Probar
    npm run dev        → http://localhost:5173

## Publicar
    npm run build

Subí **el contenido de la carpeta `dist/`** al hosting (en DonWeb: `public_html` del dominio o subdominio).
El archivo `deploy/.htaccess` va aparte, en la misma carpeta (agrega encabezados de seguridad).
Activá SSL y "Forzar HTTPS" en el panel.
