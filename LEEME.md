# Evacua Perú

Web académica de preparación y práctica ante emergencias, desarrollada en HTML5, CSS3 y JavaScript puro. El mapa usa un distrito ficticio, tres zonas de encuentro y nueve puntos conectados. Los avisos y los reportes sirven para ensayar cómo actuar en la interfaz. Las fuentes enlazadas en las guías permiten consultar las recomendaciones originales.

## Abrir en Visual Studio Code

1. Extrae el ZIP y abre la carpeta que contiene `index.html` desde **Archivo → Abrir carpeta**.
2. Abre `index.html` con **Live Server** para probar todas las funciones del navegador. También puedes iniciar `python -m http.server 8000` en esa carpeta y abrir `http://localhost:8000`.
3. Para revisar la portada, la navegación o las guías basta con hacer doble clic en `index.html`. Las descargas offline requieren servir la web desde localhost o por HTTPS.

## Un recorrido para la exposición

1. En **Explorar el mapa**, conserva Mercado del Sol como origen y observa la distancia hasta el destino recomendado. Compara el recorrido principal con el alternativo.
2. Pulsa **Iniciar recorrido** y después **Siguiente indicación**. Observa el cambio de instrucción, la posición y los metros restantes. El mapa y el texto describen el mismo recorrido.
3. Desde **Herramientas → Preparación**, abre la guía de tsunamis y cambia entre Antes, Durante y Después. Marca un artículo de la mochila y vuelve a cargar la página.
4. Desde **Centro de alertas**, abre un aviso de práctica, identifica su prioridad, consulta su fuente y entra en el modo de emergencia.
5. En **Sin conexión**, guarda la ruta y espera la confirmación. Pon el navegador sin red y recarga la misma URL. Abre la ruta guardada. Para actualizarla, restablece la conexión.
6. Reduce el ancho de la ventana. Abre el menú hamburguesa, despliega Herramientas y navega por teclado. Desde **Mi panel** puedes aumentar el tamaño del texto y guardar un apodo local.

## Cómo se integran las tres tecnologías

| Archivo | Función |
| --- | --- |
| index.html | Portada y secciones semánticas. Los enlaces de la navegación señalan los identificadores de las vistas. Los scripts se cargan con defer. |
| css/estilos.css, rutas.css y modulos.css | Presentación de la portada y los módulos, foco visible y distribución según el ancho disponible. |
| js/menu.js | Adapta el patrón ACME a un encabezado persistente. Coordina el botón hamburguesa, el submenú, la tecla Escape y el atributo aria-expanded. |
| js/app.js | Muestra la vista indicada en la URL, actualiza el foco y conserva las preferencias locales. |
| js/rutas.js | Representa el plano, busca recorridos disponibles, actualiza el avance y admite ubicación manual, GPS compatible y voz del navegador. |
| js/modulos.js | Controla guías, mochila, simulacro, avisos, reportes locales y descargas. |
| sw.js | Guarda los recursos a petición y los sirve desde la copia local cuando se pierde la conexión. |
| imagenes/ | Recursos gráficos locales. La portada, la marca, el escudo y el sello proceden del Figma del equipo. |
| PRUEBAS.md | Matriz con 30 historias de usuario prioritarias y sus 90 criterios. Incluye los cruces de numeración del Word. |

## Alcance de esta versión

El panel guarda preferencias en el dispositivo. Se puede ingresar al mapa y a las guías sin crear una cuenta. Los reportes no se envían a autoridades. Las notificaciones son de práctica y dependen del permiso del navegador. La recepción de alertas oficiales en tiempo real y la navegación en una red vial real requieren integraciones externas. Las pruebas con usuarios y SUS deben realizarse con participantes reales.

Mockups de referencia: https://www.figma.com/design/EQyor3gXudu2W4qNRCbvg9/Untitled?node-id=0-1
