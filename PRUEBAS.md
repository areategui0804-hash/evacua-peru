# Pruebas de aceptación de Evacua Perú

**Alcance.** 30 historias de usuario marcadas como *Must-have* en el Product Backlog del equipo. Conservamos sus identificadores para facilitar el cruce entre historia, criterio y evidencia. En cada fila los resultados esperados siguen el orden CA01, CA02 y CA03 del Word. El caso de prueba combina los escenarios relacionados con una misma historia.

**Estado inicial de este registro.** Las 30 pruebas están por verificar sobre la URL pública de GitHub Pages. Esta matriz contiene acciones y resultados esperados. No se han consignado resultados de ejecución pública ni participantes. Una revisión del código o una prueba local sirve para preparar la ejecución. Para registrar «Cumple», se necesita observar el comportamiento en la versión publicada y anotar el resultado.

## Preparar la sesión

1. Registra la URL pública, el commit o versión, la fecha, el navegador y el dispositivo. Repite los recorridos principales en escritorio y móvil; comprueba también la reorganización de contenidos en tablet.
2. Usa un perfil de prueba para controlar permisos, descargas y reportes. Al ensayar la ubicación, usa el simulador de sensores del navegador o un dispositivo con permiso. El centro del plano de práctica corresponde a latitud −12.064 y longitud −77.035; permite precisión inferior a 230 m. Fuera de la cuadrícula, la web muestra las coordenadas aproximadas y permite seleccionar un origen manual.
3. Empieza las pruebas de rutas con un escenario limpio; los reportes del simulacro y los tramos bloqueados pueden alterar el trazado esperado en pruebas posteriores. Haz el caso de inundación con el tramo Pasaje de las Flores disponible.
4. Para probar el modo sin conexión, conserva el mismo navegador y origen HTTPS. Espera a que termine la descarga, desactiva la red y vuelve a cargar la URL; tener abierta una pestaña ya cargada no comprueba el arranque sin internet.

## Matriz de pruebas


### Preparación

| Caso y HU | Acción y escenario | Resultados esperados | Estado en GitHub Pages |
| --- | --- | --- | --- |
| PA-02 · **HU-02** Recomendaciones ante sismos | En Preparación, elige Sismos. Abre Antes, Durante y Después. Compara las acciones de protección inicial con las de evacuación posterior. | **CA01** El sistema debe mostrar recomendaciones específicas para antes, durante y después de un sismo.<br>**CA02** Las recomendaciones deben indicar acciones concretas y breves.<br>**CA03** La información debe diferenciar la protección inicial de la posterior evacuación. | Por verificar |
| PA-03 · **HU-03** Recomendaciones ante tsunamis | En Preparación, elige Tsunamis. Revisa la etapa que contiene las indicaciones de evacuación y comprueba su visibilidad en móvil. | **CA01** El sistema debe mostrar acciones recomendadas ante un tsunami.<br>**CA02** El sistema debe mostrar acciones recomendadas ante un tsunami.<br>**CA03** La información debe presentarse de forma breve y visible. | Por verificar |
| PA-04 · **HU-04** Recomendaciones ante inundaciones | En Preparación, elige Inundaciones. Recorre las tres etapas y localiza las condiciones que conviene evitar al desplazarse. | **CA01** El sistema debe mostrar recomendaciones específicas ante inundaciones.<br>**CA02** Debe indicar acciones de protección y desplazamiento seguro.<br>**CA03** Debe advertir sobre zonas identificadas como peligrosas cuando exista información disponible. | Por verificar |

### Ubicación y zonas seguras

| Caso y HU | Acción y escenario | Resultados esperados | Estado en GitHub Pages |
| --- | --- | --- | --- |
| PA-08 · **HU-08** Mapa de evacuación | Desde Inicio, abre el mapa. Selecciona una zona en el plano y revisa su ficha. Distingue los símbolos de posición, destino y recorrido mediante la leyenda. | **CA01** El mapa debe mostrar la ubicación del usuario cuando esté disponible.<br>**CA02** Debe diferenciar zonas seguras y rutas de evacuación.<br>**CA03** Debe permitir seleccionar una zona segura. | Por verificar |
| PA-09 · **HU-09** Ubicación automática | En un navegador con HTTPS, restablece el permiso de ubicación. En Mapa, pulsa Usar mi ubicación. Ensaya el permiso concedido y denegado. Para la rama dentro del área, simula las coordenadas de prueba indicadas abajo y compara la zona recomendada al cambiar de origen. | **CA01** La aplicación debe solicitar permiso de ubicación cuando sea necesario.<br>**CA02** Al concederse el permiso, debe mostrar la posición aproximada.<br>**CA03** La ubicación debe utilizarse para identificar zonas y rutas cercanas. | Por verificar |
| PA-10 · **HU-10** Selección manual de ubicación | Pulsa Elegir en el mapa y selecciona Mercado del Sol. Repite con Estación Sur. Observa el marcador, la zona recomendada y las opciones de recorrido después de cada cambio. | **CA01** El mapa debe permitir seleccionar un punto manualmente.<br>**CA02** El punto seleccionado debe quedar identificado visualmente.<br>**CA03** La ubicación manual debe utilizarse para consultar zonas y rutas. | Por verificar |
| PA-12 · **HU-12** Zonas seguras cercanas | Elige Mercado del Sol como origen. Examina los destinos de práctica y sus marcadores. Selecciona Plaza del Faro y revisa la ficha. | **CA01** El sistema debe mostrar zonas seguras próximas.<br>**CA02** Cada zona debe ser identificable en el mapa.<br>**CA03** El usuario debe poder seleccionar una zona. | Por verificar |
| PA-13 · **HU-13** Zona segura recomendada | Cambia del Mercado del Sol a la Estación Sur. Comprueba el destaque de la zona recomendada para cada origen y abre su información y sus opciones de ruta. | **CA01** El sistema debe identificar una zona recomendada cuando existan datos suficientes.<br>**CA02** La recomendación debe diferenciarse visualmente.<br>**CA03** Debe mostrar información básica del destino. | Por verificar |

### Rutas

| Caso y HU | Acción y escenario | Resultados esperados | Estado en GitHub Pages |
| --- | --- | --- | --- |
| PA-17 · **HU-17** Ruta peatonal | Elige Mercado del Sol y Plaza del Faro. Consulta el recorrido a pie e identifica en el plano dónde empieza y dónde termina. | **CA01** La ruta debe partir de la ubicación seleccionada.<br>**CA02** Debe representarse como ruta peatonal.<br>**CA03** El destino debe corresponder a la zona segura seleccionada. | Por verificar |
| PA-18 · **HU-18** Ruta principal | Elige Plaza del Faro; en Recorrido a pie selecciona la ruta principal. Comprueba el destino y el trazo destacado en el plano. | **CA01** El sistema debe identificar una ruta principal cuando exista información disponible.<br>**CA02** La ruta debe diferenciarse visualmente.<br>**CA03** Debe indicar el destino asociado. | Por verificar |
| PA-19 · **HU-19** Rutas alternativas | Elige Mercado del Sol y Parque del Encuentro. Abre Recorrido a pie. Compara las distancias y selecciona la alternativa para comprobar el cambio de trazo. | **CA01** El sistema debe mostrar rutas alternativas cuando existan.<br>**CA02** Cada alternativa debe poder seleccionarse.<br>**CA03** Debe permitir comparar información básica de las alternativas. | Por verificar |
| PA-20 · **HU-20** Visualización de ruta | Con una ruta visible, sigue visualmente el trazo entre origen y destino. Contrasta sus símbolos con los de riesgo y los caminos secundarios. | **CA01** La ruta debe mostrarse sobre el mapa.<br>**CA02** El inicio y destino deben ser identificables.<br>**CA03** La ruta no debe confundirse con elementos secundarios. | Por verificar |
| PA-22 · **HU-22** Actualización de ruta | Inicia un recorrido de varios tramos y pulsa Siguiente indicación dos veces. Comprueba en cada paso el marcador, el progreso y la conservación del destino. Para probar el seguimiento GPS usa cambios de posición simulados dentro de la cuadrícula. | **CA01** El sistema debe actualizar la posición del usuario durante la navegación.<br>**CA02** La ruta debe reflejar el avance.<br>**CA03** La actualización no debe eliminar la información principal. | Por verificar |
| PA-23 · **HU-23** Recalcular ruta | Inicia el recorrido Mercado del Sol → Parque del Encuentro. Abre Probar un cambio en la ruta, simula un desvío y acepta Recalcular desde aquí. Verifica el nuevo origen, el destino y el mensaje tras recalcular. | **CA01** El sistema debe detectar una desviación cuando sea posible.<br>**CA02** Debe ofrecer una nueva ruta cuando exista.<br>**CA03** Debe informar que la ruta fue recalculada. | Por verificar |

### Guía de navegación

| Caso y HU | Acción y escenario | Resultados esperados | Estado en GitHub Pages |
| --- | --- | --- | --- |
| PA-25 · **HU-25** Navegación paso a paso | Inicia una ruta con varios tramos. Lee la primera instrucción, avanza con Siguiente indicación y compara la calle indicada con el tramo del plano. | **CA01** Debe mostrar la siguiente acción.<br>**CA02** Las indicaciones deben actualizarse conforme avanza.<br>**CA03** Cada indicación debe asociarse a un punto del recorrido. | Por verificar |
| PA-26 · **HU-26** Flechas de dirección | Elige Mercado del Sol → Parque del Encuentro por la ruta principal. Al pasar de Paseo de los Artesanos a Calle de las Lomas, comprueba que la flecha cambia de dirección y se lee también en móvil. | **CA01** Las flechas deben ser visibles.<br>**CA02** Deben corresponder al siguiente movimiento.<br>**CA03** Deben tener tamaño y contraste adecuados. | Por verificar |
| PA-27 · **HU-27** Instrucciones breves | Durante un recorrido, lee la acción indicada antes y después de un giro. Comprueba que se entiende en la propia vista y coincide con el tramo actual. | **CA01** Cada instrucción debe comunicar una acción principal.<br>**CA02** Debe evitar información innecesaria.<br>**CA03** Debe estar visible sin navegar por varias pantallas. | Por verificar |

### Alertas y emergencia

| Caso y HU | Acción y escenario | Resultados esperados | Estado en GitHub Pages |
| --- | --- | --- | --- |
| PA-32 · **HU-32** Recepción de alertas | En Alertas, pulsa Probar notificación del dispositivo, autoriza si procede y abre el aviso recibido. Repite con permiso denegado y con Mostrar aviso en la web. Verifica que ambos caminos disponibles conducen al detalle del simulacro. | **CA01** El sistema debe mostrar una notificación cuando exista una alerta oficial disponible.<br>**CA02** La notificación debe identificar brevemente la situación.<br>**CA03** Al seleccionar la alerta, se debe dirigir a información relacionada. | Por verificar |
| PA-33 · **HU-33** Identificación del tipo de emergencia | Abre los avisos de práctica de sismo, tsunami e inundación. Identifica cada evento por texto e icono y comprueba la coincidencia con el detalle. | **CA01** La alerta debe indicar claramente el tipo.<br>**CA02** El tipo debe mostrarse de forma visible.<br>**CA03** Debe utilizar texto e iconografía comprensible. | Por verificar |
| PA-34 · **HU-34** Nivel de alerta | Consulta la lista inicial de alertas y filtra por prioridad. Comprueba que Información, Precaución y Emergencia puedan distinguirse por su texto antes de abrir el detalle. | **CA01** Cada alerta debe tener un nivel identificado.<br>**CA02** El nivel no debe diferenciarse únicamente mediante color.<br>**CA03** La prioridad debe reconocerse desde la vista inicial. | Por verificar |
| PA-35 · **HU-35** Fuentes oficiales | Abre un aviso y consulta el organismo y el enlace de orientación; con internet, verifica el destino del enlace. Comprueba que el aviso se rotula como simulacro. El organismo enlazado es fuente de orientación, no emisor de este aviso ficticio. | **CA01** La información debe identificar su fuente cuando esté disponible.<br>**CA02** El usuario debe poder consultar el origen.<br>**CA03** La fuente debe mostrarse junto con la información o en su detalle. | Por verificar |
| PA-36 · **HU-36** Modo de emergencia | Desde Alertas abre el modo de emergencia. Comprueba que se simplifica la vista. Prueba Abrir mapa, Consultar zona segura y Ver ruta de evacuación, regresando al modo entre cada prueba. | **CA01** Debe priorizar mapa, zona segura y ruta.<br>**CA02** Debe reducir elementos secundarios.<br>**CA03** Las acciones principales deben estar disponibles desde la pantalla inicial. | Por verificar |

### Riesgos del recorrido

| Caso y HU | Acción y escenario | Resultados esperados | Estado en GitHub Pages |
| --- | --- | --- | --- |
| PA-38 · **HU-38** Visualización de obstáculos | Desde Reportes registra un Obstáculo en Paseo de los Artesanos. Abre Mapa y selecciónalo en el plano o en Riesgos del escenario. Verifica el tipo y el tramo identificado. | **CA01** El mapa debe mostrar obstáculos cuando exista información disponible.<br>**CA02** Los obstáculos deben diferenciarse de rutas y zonas seguras.<br>**CA03** Al seleccionarlos debe mostrarse información básica. | Por verificar |
| PA-39 · **HU-39** Ruta bloqueada | Inicia Mercado del Sol → Parque del Encuentro. En Probar un cambio en la ruta, simula el bloqueo del tramo siguiente. Comprueba la advertencia anterior al avance y recalcula para evitar ese tramo. | **CA01** El sistema debe identificar una ruta reportada como bloqueada.<br>**CA02** Debe mostrar una advertencia antes de utilizarla.<br>**CA03** Debe ofrecer una alternativa cuando exista. | Por verificar |
| PA-40 · **HU-40** Riesgo de inundación | Desde Casa Comunal elige Parque del Encuentro. Comprueba la señal de inundación sobre Pasaje de las Flores y el aviso al seleccionar el recorrido que atraviesa ese tramo. | **CA01** Las zonas con información de inundación deben identificarse en el mapa.<br>**CA02** Deben diferenciarse de las zonas seguras.<br>**CA03** El sistema debe advertir cuando una ruta atraviese una zona reportada como inundada. | Por verificar |

### Uso sin conexión

| Caso y HU | Acción y escenario | Resultados esperados | Estado en GitHub Pages |
| --- | --- | --- | --- |
| PA-45 · **HU-45** Descargar información | Con conexión, selecciona una ruta y abre Sin conexión. Revisa los recursos incluidos; pulsa Guardar para usar sin internet. Espera la confirmación antes de desconectar. | **CA01** Debe existir una opción para descargar información básica.<br>**CA02** El sistema debe indicar qué contenido será descargado.<br>**CA03** Debe mostrar una confirmación al finalizar. | Por verificar |
| PA-46 · **HU-46** Consulta sin conexión | Tras completar la descarga, desconecta la red y recarga la URL del sitio publicado. Abre las guías guardadas y el mapa. Intenta seguir una fuente externa y revisa la explicación de la limitación. | **CA01** La información descargada debe poder abrirse sin conexión.<br>**CA02** El sistema debe indicar que es contenido previamente descargado.<br>**CA03** Las funciones que requieran internet deben identificarse como no disponibles. | Por verificar |
| PA-47 · **HU-47** Aviso de falta de conexión | Con la web abierta, interrumpe la red y consulta una zona o ruta guardada. Verifica el aviso visible y la advertencia de antigüedad. Restablece internet y observa si cambia el estado. | **CA01** El sistema debe detectar la ausencia de conexión.<br>**CA02** Debe mostrar un aviso visible.<br>**CA03** Debe informar que algunos datos pueden estar desactualizados. | Por verificar |
| PA-48 · **HU-48** Consulta de rutas descargadas | Antes de desconectar, guarda dos recorridos diferentes. Sin red, abre Sin conexión, selecciona cada recorrido guardado y compara nombre, fecha, destino, trazado y advertencia de antigüedad. | **CA01** El sistema debe mostrar zonas y rutas descargadas.<br>**CA02** El usuario debe poder consultar el recorrido guardado.<br>**CA03** Debe indicar que la ruta puede no reflejar cambios recientes. | Por verificar |

### Accesibilidad

| Caso y HU | Acción y escenario | Resultados esperados | Estado en GitHub Pages |
| --- | --- | --- | --- |
| PA-50 · **HU-50** Interfaz accesible | En escritorio recorre el menú, el mapa y las alertas con Tab, Mayús+Tab, Enter y Escape donde corresponda. En móvil, prueba el menú y los controles principales. Revisa contraste, etiquetas, foco, texto al ampliar al 200 % y señales que complementan el color. | **CA01** Los textos principales deben tener un tamaño legible y contraste suficiente.<br>**CA02** Los botones y acciones principales deben ser fáciles de identificar y seleccionar.<br>**CA03** Las alertas e indicaciones no deben depender únicamente del color. | Por verificar |

## Correspondencia con el Word

En el apartado 3.2, **HU-013** y **HU- 33** designan las historias que el backlog identifica como **HU-13** y **HU-33**. En HU-03 los criterios CA01 y CA02 tienen el mismo texto. Se conservan ambos y se prueba también el escenario de consulta de evacuación.

En la sección de conectividad del apartado 3.2, algunos conjuntos de criterios y escenarios aparecen desplazados respecto del título y de la descripción de su historia. La matriz vincula los criterios al comportamiento que describen. Esta correspondencia permite revisar el origen sin alterar el Word.

| HU del backlog | Criterios y escenarios afines en el apartado 3.2 |
| --- | --- |
| HU-45 · Descargar información | Aparecen bajo HU-43. |
| HU-46 · Consulta sin conexión | Aparecen bajo HU-44. |
| HU-47 · Aviso de falta de conexión | Aparecen bajo HU-45. |
| HU-48 · Consulta de rutas descargadas | Aparecen bajo HU-46. |
| HU-49 · Lugares guardados (fuera de las 30 seleccionadas) | Aparecen bajo HU-47 y se reiteran bajo HU-49. |
| HU-50 · Interfaz accesible | Aparecen bajo HU-48 y bajo HU-50. Para esta matriz se usó HU-50. |

## Qué cuenta como resultado

- **Simulacro.** Las ubicaciones del barrio, los movimientos de práctica, los riesgos y las alertas son ficticios. En HU-08, HU-09, HU-12, HU-13, HU-17 a HU-27 y HU-38 a HU-40, documenta la respuesta observada en el escenario académico. La precisión del GPS real, la transitabilidad de calles y la seguridad de destinos reales requieren datos y validación externos.
- **Alertas oficiales.** HU-32 menciona un aviso oficial. El sitio permite comprobar la recepción y apertura de un aviso simulado. El navegador o sistema operativo puede impedir la notificación del dispositivo; registra ese caso por separado del aviso dentro de la página. La recepción de alertas oficiales en tiempo real queda pendiente de integración. HU-35 permite abrir fuentes oficiales de orientación. HU-36 demuestra la entrada al modo de emergencia, sin activación automática por un evento real.
- **Datos guardados.** Las rutas y reportes se guardan por navegador y dispositivo. Prueba el arranque offline desde una URL HTTPS. Registra como incidencia cualquier descarga fallida o recurso que desaparezca al recargar.
- **Pruebas con personas.** Las pruebas de tareas, la evaluación heurística y el cuestionario SUS se documentan por separado con sus propios participantes y evidencias.

Para cada ejecución conserva una fila con **caso, URL/versión, fecha, dispositivo/navegador, resultado obtenido, estado, evidencia y corrección o repetición**. Si un escenario funciona solo como simulación y se evalúa como servicio real, registra la diferencia al emitir el resultado. Cuando haya un fallo, describe cómo reproducirlo, corrígelo y registra la nueva prueba.
