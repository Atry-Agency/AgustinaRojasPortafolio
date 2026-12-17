export const email='agustinarojas1106@gmail.com'
export const areas=[
['Estrategia de marketing','Investigo el mercado y la competencia para definir objetivos, posicionamiento y un plan de campaña.'],
['Dirección creativa','Desarrollo conceptos, guiones y referencias visuales. Acompaño la producción para que cada pieza cuente la misma historia.'],
['Liderazgo en Bright Concept','Coordino a profesionales de community management, diseño gráfico y producción audiovisual. Defino prioridades, distribuyo responsabilidades y reviso los entregables con cada equipo.'],
['Gestión de proyectos','Organizo tiempos y recursos, planifico el calendario editorial y doy seguimiento a los resultados para ajustar la comunicación.']]
export const jobs=[['Actualidad','Bright Concept','Liderazgo de equipo de marketing, gestión de proyectos y redes sociales.'],['Feb. 2023 – Ene. 2025','La Casa de la Milanesa','Community Manager · Estrategias de comunicación digital y coordinación de acciones de marketing.'],['Abr. 2022 – Ene. 2025','Dixcar Ideas, Bordados y Más','Community Manager y Vendedora Senior · Plan de marketing, contenidos, redes y atención al cliente.']]
export const study=[['2026 – Actualidad','Universidad Internacional de La Rioja','Máster Universitario en Dirección de Marketing'],['2022 – 2026','Universidad del Istmo','Licenciatura en Mercadeo y Publicidad'],['Certificaciones','Power BI · Inglés Senior 5 B2 · Informática aplicada','Español nativo e inglés intermedio.']]
export const steps=[
 ['Brief','¿Qué necesita entender el alumno?','Antes de pensar en el formato, defino la pregunta que debería poder responder quien vea la pieza. Esa pregunta marca el objetivo del contenido.'],
 ['Investigación','Escuchar las dudas.','Reviso qué términos necesitan una explicación y qué ejemplos pueden acercar el tema a la experiencia de quien lo lee.'],
 ['Estrategia','Una idea por pieza.','Ordeno los temas en una secuencia. Cada publicación resuelve una duda concreta y abre el camino a la siguiente.'],
 ['Concepto','Empezar por un ejemplo.','Busco una situación familiar que permita mostrar el concepto en acción. Después escribo el título y el mensaje central.'],
 ['Producción','Del guion al diseño.','Comparto con el equipo creativo qué se tiene que entender primero, qué puede explicar una imagen y qué información conviene reservar para el cierre.'],
 ['Impacto','¿Se entendió la idea?','Para revisar una pieza educativa, miraría qué preguntas aparecen después de publicarla. Si una duda se repite, ahí hay una oportunidad para mejorar la explicación.']]
export const cases=[
{brand:'iAcademy',title:'Comunicación digital',category:'Agencia',role:'Planificación y coordinación creativa',sections:[['Enfoque','Contenido educativo para canales digitales.'],['Mi participación','Planificación de contenidos, estrategia y coordinación creativa junto al equipo de Bright Concept.']]},
...jobs.slice(1).map(([date,brand,role])=>({brand,title:'Comunicación digital',category:'Experiencia previa',role:role.split(' · ')[0],sections:[[date,role]]}))]

cases.push({brand:'ATRY Agency',title:'Identidad y marketing',category:'Marca',role:'Diseño y dirección de marketing',sections:[
 ['Una identidad para la agencia','¿Cómo hacer reconocible a ATRY desde el primer contacto? Mi trabajo reúne el diseño de la marca y la forma en que presentamos sus servicios digitales.'],
 ['Dirección visual','Me encargo de la identidad visual y del diseño de las piezas de ATRY Agency. Defino cómo conviven la marca, el color y la tipografía en cada formato.'],
 ['Marketing','Llevo el marketing de la agencia. Decido qué comunicar, a quién le hablamos y cómo explicar los servicios desde las necesidades de cada cliente.'],
 ['Del mensaje a la pieza','Trabajo el texto y la composición en conjunto. La idea principal guía la jerarquía visual y el siguiente paso que proponemos a quien nos lee.']]})
