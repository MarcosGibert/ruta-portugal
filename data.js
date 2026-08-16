(function () {
  const commons = (file) => `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(file)}?width=900`;

  const locations = {
    quinta: {
      name: 'Quinta de Fonte Coberta', lat: 41.772608, lng: -8.460175, kind: 'Alojamiento',
      description: 'Base del viaje en Rua de Fonte Coberta 137, Ponte da Barca.',
      tip: 'Guardad la ubicación sin conexión: el último acceso es rural.'
    },
    vgo: {
      name: 'Aeropuerto de Vigo', lat: 42.2329225, lng: -8.6261661, kind: 'Transporte',
      description: 'Llegada el día 18 a las 09:05 y devolución prevista del coche el día 22 a las 20:00.',
      tip: 'Confirmad peajes portugueses y autorización transfronteriza con la empresa de alquiler.',
      info: 'https://www.aena.es/es/vigo.html'
    },
    ponteLima: {
      name: 'Ponte de Lima', lat: 41.76845, lng: -8.58512, kind: 'Pueblo histórico',
      description: 'Puente romano-medieval, Largo de Camões, calles de piedra y paseo junto al Lima.',
      tip: 'Aparcad en el entorno del Passeio 25 de Abril y recorred el centro a pie.',
      image: commons('Ponte Romana de Ponte de Lima - 07.jpg'),
      info: 'https://www.visitepontedelima.pt/'
    },
    terceiros: {
      name: 'Museu dos Terceiros', lat: 41.76637, lng: -8.58319, kind: 'Museo',
      description: 'Conjunto conventual y colección de arte sacro en pleno centro de Ponte de Lima.',
      tip: 'Útil como refugio de lluvia o calor; confirmad el horario de verano antes de ir.',
      info: 'https://www.visitepontedelima.pt/'
    },
    ponteBarca: {
      name: 'Ponte da Barca', lat: 41.8098471, lng: -8.4167162, kind: 'Pueblo y río',
      description: 'Centro pequeño junto al Lima, puente histórico, jardín y terrazas.',
      tip: 'Es el comodín más cercano a la casa y permite volver en cinco minutos.',
      info: 'https://www.cm-pontedabarca.pt/'
    },
    praiaBarca: {
      name: 'Praia Fluvial de Ponte da Barca', lat: 41.81091, lng: -8.41866, kind: 'Baño y sombra',
      description: 'Zona de césped y baño junto al puente, con servicios y cafés próximos.',
      tip: 'Comprobad bandera, caudal y vigilancia antes de entrar al agua.'
    },
    tui: {
      name: 'Centro histórico de Tui', lat: 42.04603, lng: -8.64418, kind: 'Pueblo con encanto',
      description: 'Calles medievales, miradores sobre el Miño y un casco histórico compacto.',
      tip: 'Aparcad fuera del núcleo histórico; las calles interiores son empinadas y estrechas.',
      info: 'https://tui.gal/es/turismo'
    },
    tuiCathedral: {
      name: 'Catedral de Santa María de Tui', lat: 42.04565, lng: -8.64446, kind: 'Patrimonio cubierto',
      description: 'Catedral fortificada románico-gótica con claustro, museo y vistas al Miño.',
      tip: 'En verano suele admitir visita cultural continuada; puede cambiar por actos religiosos.',
      info: 'https://www.catedraldetui.com/cultural-visit/'
    },
    valenca: {
      name: 'Fortaleza de Valença', lat: 42.0299659, lng: -8.6453155, kind: 'Fortaleza y compras',
      description: 'Recinto abaluartado de más de cinco kilómetros de muralla, frente a Tui.',
      tip: 'Aparcad en el exterior; dentro hay tiendas, restaurantes y pausas bajo techo.',
      info: 'https://visitvalenca.com/fortaleza-de-valenca/'
    },
    viana: {
      name: 'Centro de Viana do Castelo', lat: 41.69455, lng: -8.82977, kind: 'Ciudad histórica',
      description: 'Praça da República, calles comerciales, cafés y fachada marítima.',
      tip: 'Un único aparcamiento céntrico sirve para el barco-museo y el casco antiguo.',
      info: 'https://www.cm-viana-castelo.pt/visitar/'
    },
    gilEannes: {
      name: 'Navio Hospital Gil Eannes', lat: 41.69055, lng: -8.83127, kind: 'Museo cubierto',
      description: 'Antiguo buque hospital de la flota bacaladera convertido en museo visitable.',
      tip: 'La fundación publica apertura de 09:30 a 19:00; confirmad el mismo día.',
      info: 'https://www.fundacaogileannes.pt/'
    },
    sistelo: {
      name: 'Sistelo', lat: 41.9732402, lng: -8.3741474, kind: 'Aldea y senderismo',
      description: 'Aldea de granito rodeada de socalcos y punto de inicio de PR24 y PR25.',
      tip: 'Llegad temprano: el aparcamiento es limitado y agosto puede ser muy caluroso.',
      image: commons('Sistelo - Socalcos4.jpg'),
      info: 'https://www.visitarcos.pt/pages/649/?geo_article_id=46'
    },
    pr25: {
      name: 'PR25 Passadiços do Sistelo', lat: 41.9696, lng: -8.3732, kind: 'Paseo fácil',
      description: 'Circular corta por el río Vez, pasarelas, puentes y la playa fluvial de Sistelo.',
      tip: 'Granito y madera pueden resbalar si llueve; no prolonguéis la ruta sin conocer el terreno.',
      info: 'https://www.wikiloc.com/hiking-trails/pr25-trilho-dos-passadicos-do-vez-172864072'
    },
    miradouro: {
      name: 'Miradouro dos Socalcos', lat: 41.9798861, lng: -8.3493846, kind: 'Mirador',
      description: 'Vista frontal de las terrazas agrícolas de Porto Cova y el valle del Vez.',
      tip: 'La carretera final es estrecha; evitad cruzaros con muchos coches a mediodía.',
      image: commons('Sistelo - Socalcos4.jpg')
    },
    vilela: {
      name: 'Ponte Medieval de Vilela', lat: 41.9209534, lng: -8.4416872, kind: 'Paseo fluvial',
      description: 'Puente medieval y acceso cómodo a un tramo llano de la Ecovia do Vez.',
      tip: 'Haced ida y vuelta a medida; así nadie queda atado a una distancia concreta.',
      info: 'https://www.ecoviadovez.com/'
    },
    valeta: {
      name: 'Praia Fluvial da Valeta', lat: 41.8488574, lng: -8.4191159, kind: 'Baño urbano',
      description: 'Césped, sombra y baño junto al centro de Arcos de Valdevez.',
      tip: 'Buena opción cuando unos quieren bañarse y otros prefieren café o paseo.',
      info: 'https://www.visitarcos.pt/'
    },
    arcos: {
      name: 'Arcos de Valdevez', lat: 41.84668, lng: -8.41936, kind: 'Villa y terrazas',
      description: 'Centro amable junto al Vez, con puente, jardines, comercios y restauración.',
      tip: 'Se combina sin mover el coche con la Praia da Valeta.',
      info: 'https://www.visitarcos.pt/'
    },
    braga: {
      name: 'Centro histórico de Braga', lat: 41.5503, lng: -8.42672, kind: 'Ciudad cultural',
      description: 'Sé, Arco da Porta Nova, calles peatonales, cafés y patrimonio barroco.',
      tip: 'Aparcad una vez cerca del centro y movedos a pie entre visitas cubiertas.',
      info: 'https://visitbraga.travel/'
    },
    bragaSe: {
      name: 'Sé y Tesouro-Museu', lat: 41.54934, lng: -8.42711, kind: 'Patrimonio cubierto',
      description: 'Catedral histórica y museo de arte sacro con más de 1.500 años de historia.',
      tip: 'El museo suele cerrar entre 12:30 y 14:30; ajustad la comida a esa pausa.',
      info: 'https://visitbraga.travel/en/highlights/espacos-culturais/tesouro-museu-da-se/'
    },
    biscainhos: {
      name: 'Museu dos Biscainhos', lat: 41.55217, lng: -8.42831, kind: 'Palacio-museo',
      description: 'Residencia barroca con artes decorativas y jardín histórico.',
      tip: 'Horario publicado: martes a domingo, 10:00–12:30 y 14:00–17:30.',
      info: 'https://culturaportugal.gov.pt/pt/conhecer/local/mmp-locais/museu-dos-biscainhos/'
    },
    soajo: {
      name: 'Espigueiros de Soajo', lat: 41.8723166, lng: -8.2621855, kind: 'Patrimonio rural',
      description: 'Eira comunitaria con espigueiros de granito y paseo corto por el pueblo.',
      tip: 'El conjunto es pequeño y está expuesto: mejor verlo a primera hora.',
      image: commons('Granaries in Soajo 01.jpg'),
      info: 'https://www.visitarcos.pt/'
    },
    lindoso: {
      name: 'Castelo de Lindoso', lat: 41.8670575, lng: -8.1994049, kind: 'Castillo y espigueiros',
      description: 'Fortaleza fronteriza, gran eira de espigueiros y panorámica del valle.',
      tip: 'Hay poca sombra alrededor del castillo; evitad las horas centrales.',
      image: commons('Castelo de Lindoso 2023 02.jpg'),
      info: 'https://www.altominho.pt/'
    },
    altoLindoso: {
      name: 'Barragem do Alto Lindoso', lat: 41.8719662, lng: -8.2025286, kind: 'Paisaje',
      description: 'Presa y embalse entre montañas, a pocos minutos del castillo.',
      tip: 'Parada breve y muy expuesta; el interés depende del nivel del agua.'
    },
    melgaco: {
      name: 'Centro histórico de Melgaço', lat: 42.11336, lng: -8.26003, kind: 'Villa fronteriza',
      description: 'Pequeño núcleo medieval con torre, muralla, cafés y patrimonio del Miño.',
      tip: 'Todo queda cerca; podéis alternar interiores con paseos muy cortos.',
      info: 'https://discovermelgaco.pt/'
    },
    cinemaMelgaco: {
      name: 'Museu de Cinema de Melgaço', lat: 42.11305, lng: -8.25893, kind: 'Museo cubierto',
      description: 'Colección Jean-Loup Passek sobre historia y cultura cinematográfica.',
      tip: 'Horario de verano publicado: martes a domingo, 09:30–13:00 y 14:00–18:00.',
      info: 'https://discovermelgaco.pt/museu-cinema-melgaco-jean-loup-passek/'
    },
    solarAlvarinho: {
      name: 'Solar do Alvarinho', lat: 42.11372, lng: -8.25991, kind: 'Vino y gastronomía',
      description: 'Casa histórica dedicada al Alvarinho y a productos locales, con entrada gratuita.',
      tip: 'Solo conducirá quien no participe en la cata. También se puede visitar sin beber.',
      info: 'https://discovermelgaco.pt/solar-alvarinho/'
    },
    mezio: {
      name: 'Porta do Mezio', lat: 41.8848196, lng: -8.3130847, kind: 'Entrada al parque',
      description: 'Centro de acogida del parque con miradores y actividades familiares.',
      tip: 'Consultad aquí accesos, calor, riesgo de incendio y estado de senderos.',
      image: commons('Porta do Mezio - Portugal (48480230011).jpg'),
      info: 'https://portadomezio.pt/'
    },
    peneda: {
      name: 'Santuário de Nossa Senhora da Peneda', lat: 41.9744681, lng: -8.2231284, kind: 'Santuario',
      description: 'Conjunto monumental al pie de una pared granítica, con escalinata y capillas.',
      tip: 'Muy expuesto al sol; aparcad arriba si alguien no quiere hacer toda la escalinata.',
      image: commons('Our Lady of Peneda sanctuary 01.jpg'),
      info: 'https://www.visitarcos.pt/'
    },
    lamas: {
      name: 'Lamas de Mouro', lat: 42.0404018, lng: -8.1971271, kind: 'Aldea de montaña',
      description: 'Bosque, agua, pastos de altura y puerta norte del parque.',
      tip: 'Es la parada recortable si el día de carretera se alarga.',
      info: 'https://discovermelgaco.pt/'
    },
    pontevedra: {
      name: 'Centro histórico de Pontevedra', lat: 42.43303, lng: -8.64712, kind: 'Ciudad peatonal',
      description: 'Plazas, soportales, mercado, iglesias y un centro histórico muy caminable.',
      tip: 'Los soportales y cafés permiten adaptar el paseo a lluvia o calor.',
      info: 'https://www.visit-pontevedra.com/'
    },
    museoPontevedra: {
      name: 'Museo de Pontevedra', lat: 42.43269, lng: -8.64262, kind: 'Museo cubierto',
      description: 'Colecciones de arte, arqueología e historia gallega en varios edificios del centro.',
      tip: 'Consultad exposiciones y horario del Edificio Castelao antes de salir.',
      info: 'https://museo.depo.gal/'
    },
    vigoOld: {
      name: 'Casco Vello de Vigo', lat: 42.2385802, lng: -8.7260224, kind: 'Centro histórico',
      description: 'Praza da Constitución, O Berbés, Concatedral y paseo hacia el puerto.',
      tip: 'Aparcad una vez en el centro y movedos a pie.',
      image: commons('Vigo - Casco Vello 07.JPG'),
      info: 'https://www.turismodevigo.org/'
    },
    castro: {
      name: 'Monte do Castro', lat: 42.231593, lng: -8.7263384, kind: 'Mirador urbano',
      description: 'Jardines, restos de la fortaleza y vistas a la ría.',
      tip: 'La subida desde el centro tiene desnivel y puede ser calurosa; también se llega en coche.'
    },
    samil: {
      name: 'Praia de Samil', lat: 42.2105336, lng: -8.7761773, kind: 'Playa',
      description: 'Gran arenal y paseo marítimo abierto hacia las Cíes.',
      tip: 'Salid hacia el aeropuerto sobre las 19:15 para repostar y devolver el coche.',
      image: commons('2018. Samil. Vigo. Galiza.jpg'),
      info: 'https://www.turismodevigo.org/'
    },
    museoMar: {
      name: 'Museo do Mar de Galicia', lat: 42.2241134, lng: -8.7701874, kind: 'Museo y acuario',
      description: 'Historia marítima, arquitectura, arqueología costera y pequeño acuario.',
      tip: 'El sábado de verano publica 11:00–14:00 y 17:00–20:00; verificadlo.',
      info: 'https://www.turismodevigo.org/en/galician-museum-sea'
    },
    marco: {
      name: 'MARCO Vigo', lat: 42.23652, lng: -8.72025, kind: 'Arte contemporáneo',
      description: 'Centro de arte en el antiguo edificio de los juzgados y prisión de Vigo.',
      tip: 'Consultad la exposición vigente y el horario del sábado.',
      info: 'https://www.marcovigo.com/'
    },
    castrelos: {
      name: 'Parque de Castrelos', lat: 42.2123827, lng: -8.7302256, kind: 'Parque sombreado',
      description: 'Jardines históricos, arbolado, río y el Pazo Quiñones de León.',
      tip: 'Buen descanso fresco y gratuito antes de ir al aeropuerto.',
      info: 'https://www.turismodevigo.org/'
    },
    baiona: {
      name: 'Baiona', lat: 42.11852, lng: -8.84927, kind: 'Villa marinera',
      description: 'Casco histórico, paseo marítimo, puerto y vistas hacia las Cíes.',
      tip: 'El paseo de Monte Boi es bonito pero largo; recortadlo según el calor.',
      info: 'https://www.turismo.gal/recurso/-/detalle/210506000024/baiona'
    },
    vigoPort: {
      name: 'Estación Marítima de Vigo', lat: 42.24124, lng: -8.72794, kind: 'Ferry',
      description: 'Salida habitual de barcos hacia las Illas Cíes.',
      tip: 'Llegad con la autorización de la Xunta y el billete del ferry ya emitidos.'
    },
    cies: {
      name: 'Illas Cíes', lat: 42.2225, lng: -8.899, kind: 'Parque nacional',
      description: 'Playas, paisaje atlántico y senderos insulares.',
      tip: 'Solo sirve para el último día si el barco de regreso llega a Vigo no más tarde de las 17:30.',
      info: 'https://autorizacionillasatlanticas.xunta.gal/'
    }
  };

  const commonLinks = {
    maps: (label, id) => ({ label, url: `https://www.google.com/maps/search/?api=1&query=${locations[id].lat},${locations[id].lng}` })
  };

  const days = [
    {
      id: 1, short: '18 ago', date: 'Martes 18 de agosto', color: '#3478c5',
      plans: [
        {
          id: 'A', type: 'Plan principal', title: 'Llegada y Ponte de Lima',
          summary: 'Una primera jornada equilibrada: recoger el coche, conocer el pueblo más emblemático del valle del Lima y llegar a la quinta sin prisas.',
          solves: ['Día normal', 'Primer contacto', 'Ritmo medio'],
          facts: { drive: '≈ 1 h 35 min', walk: '2–4 km', pace: 'Medio', reserve: 'No' },
          stopIds: ['vgo', 'ponteLima', 'quinta'], driveRoute: ['vgo', 'ponteLima', 'quinta'],
          schedule: [
            ['09:05 ES', 'Llegada a Vigo', 'Equipaje, coche de alquiler y comprobación de peajes/autorización transfronteriza.'],
            ['10:30 ES', 'Salida hacia Ponte de Lima', 'Al cruzar a Portugal el reloj retrocede una hora.'],
            ['10:20 PT', 'Ponte de Lima', 'Puente, Largo de Camões, centro y paseo del río. Entrad al Museu dos Terceiros si apetece una pausa cubierta.'],
            ['12:45 PT', 'Comida', 'Comed en el centro o junto al río; evitad alargar demasiado la sobremesa el primer día.'],
            ['15:15 PT', 'Check-in y descanso', 'Llegada a la quinta, compra básica y tarde libre en Ponte da Barca si queda energía.']
          ],
          practical: [
            ['Punto débil', 'Depende del horario real del vuelo y de la entrega del coche.'],
            ['Calor', 'El centro tiene cafés e interiores, pero el paseo del río es bastante abierto.'],
            ['Aparcamiento', 'Passeio 25 de Abril o aparcamientos al sur del río.'],
            ['Plan de recorte', 'Puente + Largo de Camões en 60–75 minutos.']
          ],
          links: [
            { label: 'Turismo Ponte de Lima', url: 'https://www.visitepontedelima.pt/' },
            commonLinks.maps('Abrir Ponte de Lima', 'ponteLima')
          ]
        },
        {
          id: 'B', type: 'Baja energía y calor', title: 'Llegar, descansar y disfrutar del río',
          summary: 'La alternativa que realmente protege el primer día: ir directos a la casa, comer y dejar la única visita para la fresca tarde de Ponte da Barca.',
          solves: ['Vuelo retrasado', 'Cansancio', 'Calor'],
          facts: { drive: '≈ 1 h 20 min', walk: '0–2 km', pace: 'Muy suave', reserve: 'No' },
          stopIds: ['vgo', 'quinta', 'ponteBarca', 'praiaBarca'], driveRoute: ['vgo', 'quinta', 'ponteBarca', 'quinta'],
          schedule: [
            ['09:05 ES', 'Llegada y coche', 'Sin añadir ninguna parada antes del alojamiento.'],
            ['10:30 ES', 'Trayecto directo a la quinta', 'Al entrar en Portugal se gana una hora de reloj.'],
            ['11:00 PT', 'Check-in, comida y descanso', 'Instalarse, comer cerca y recuperar energía.'],
            ['17:30 PT', 'Ponte da Barca', 'Paseo corto por el puente y el jardín; helado o café a la sombra.'],
            ['18:30 PT', 'Praia fluvial opcional', 'Baño o descanso en el césped según temperatura y caudal.']
          ],
          practical: [
            ['Por qué elegirlo', 'Es el único plan que absorbe de verdad un retraso de varias horas.'],
            ['Calor', 'La visita se desplaza a última hora y permite baño.'],
            ['Logística', 'Todo queda a menos de cinco minutos de la quinta.'],
            ['No lo elijáis si…', 'Todos llegan con energía y quieren aprovechar la mañana.']
          ],
          links: [commonLinks.maps('Ponte da Barca', 'ponteBarca')]
        },
        {
          id: 'C', type: 'Más historia y pueblos', title: 'Tui y Valença, dos países en un día',
          summary: 'Para quien prefiera un pueblo con más vida, una gran catedral, tiendas y frontera antes que el paseo tranquilo de Ponte de Lima.',
          solves: ['Poco interés en Ponte de Lima', 'Historia', 'Compras y cafés'],
          facts: { drive: '≈ 1 h 50 min', walk: '3–5 km', pace: 'Medio', reserve: 'No' },
          stopIds: ['vgo', 'tui', 'tuiCathedral', 'valenca', 'quinta'], driveRoute: ['vgo', 'tui', 'valenca', 'quinta'],
          schedule: [
            ['10:15 ES', 'Aeropuerto → Tui', 'Trayecto corto para empezar la visita sin una gran conducción inicial.'],
            ['10:45 ES', 'Casco histórico y Catedral', 'Catedral, plazas y miradores sobre el Miño.'],
            ['13:00 ES', 'Comida en Tui', 'Elegid terraza o interior según el calor.'],
            ['15:00 PT', 'Fortaleza de Valença', 'Al cruzar el puente el reloj retrocede una hora; murallas, tiendas y vistas hacia Tui.'],
            ['17:30 PT', 'Salida hacia la quinta', 'Llegada prevista con margen para instalarse y cenar cerca.']
          ],
          practical: [
            ['Ventaja', 'Mezcla patrimonio, pueblo con encanto, tiendas y gastronomía.'],
            ['Calor', 'La Catedral y los comercios dan pausas cubiertas, pero las murallas siguen expuestas.'],
            ['Frontera', 'España va una hora por delante de Portugal; cada hora del plan lleva la zona ES o PT.'],
            ['Aparcamiento', 'Usad un aparcamiento exterior en cada casco histórico.']
          ],
          links: [
            { label: 'Turismo de Tui', url: 'https://tui.gal/es/turismo' },
            { label: 'Catedral de Tui', url: 'https://www.catedraldetui.com/cultural-visit/' },
            { label: 'Visit Valença', url: 'https://visitvalenca.com/' }
          ]
        },
        {
          id: 'D', type: 'Lluvia y cultura', title: 'Viana y el barco hospital Gil Eannes',
          summary: 'Un comienzo más urbano y cubierto: un museo insólito dentro de un barco, comida en Viana y llegada tranquila a la quinta.',
          solves: ['Lluvia', 'Museos', 'Algo diferente'],
          facts: { drive: '≈ 2 h', walk: '2–4 km', pace: 'Medio', reserve: 'No' },
          stopIds: ['vgo', 'gilEannes', 'viana', 'quinta'], driveRoute: ['vgo', 'gilEannes', 'quinta'],
          schedule: [
            ['10:15 ES', 'Salida hacia Viana', 'Al entrar en Portugal el reloj retrocede una hora.'],
            ['10:20 PT', 'Navio Gil Eannes', 'Visita interior al barco hospital; calculad 75–90 minutos.'],
            ['12:15 PT', 'Comida en el centro', 'Praça da República y calles próximas.'],
            ['14:15 PT', 'Paseo corto por Viana', 'Centro, cafés y fachada del Lima según el tiempo.'],
            ['16:00 PT', 'Viana → quinta', 'Trayecto breve para hacer el check-in sin cansancio.']
          ],
          practical: [
            ['Por qué funciona', 'La visita principal es cubierta y tiene interés incluso con lluvia.'],
            ['Horario', 'La fundación anuncia 09:30–19:00; comprobadlo esa mañana.'],
            ['Movilidad', 'El barco tiene espacios estrechos y escaleras; consultad accesibilidad si hace falta.'],
            ['Recorte', 'Museo + comida y salida directa a la quinta.']
          ],
          links: [
            { label: 'Navio Gil Eannes', url: 'https://www.fundacaogileannes.pt/' },
            commonLinks.maps('Abrir el museo', 'gilEannes')
          ]
        }
      ]
    },
    {
      id: 2, short: '19 ago', date: 'Miércoles 19 de agosto', color: '#e27b35',
      plans: [
        {
          id: 'A', type: 'Plan principal', title: 'Sistelo y PR25 Passadiços',
          summary: 'La caminata familiar corta del viaje: aldea, pasarelas junto al Vez, comida y mirador de los socalcos.',
          solves: ['Naturaleza', 'Sendero fácil', 'Paisaje emblemático'],
          facts: { drive: '≈ 1 h 20 min', walk: '2–4 km', pace: 'Activo suave', reserve: 'No' },
          stopIds: ['quinta', 'sistelo', 'pr25', 'miradouro'], driveRoute: ['quinta', 'sistelo', 'miradouro', 'quinta'],
          walkLine: [[41.97324, -8.37415], [41.9709, -8.3751], [41.9669, -8.3728], [41.9696, -8.3697], [41.97324, -8.37415]],
          schedule: [
            ['08:30', 'Salida de la quinta', 'Madrugar reduce calor y facilita el aparcamiento en Sistelo.'],
            ['09:15', 'Sistelo', 'Paseo por la aldea y preparación de la ruta.'],
            ['09:45', 'PR25 Passadiços', 'Circular corta junto al río; ritmo tranquilo y paradas para fotos.'],
            ['11:15', 'Centro interpretativo y café', 'Recuperar antes de comer o alargar un poco la ribera.'],
            ['13:00', 'Comida', 'Sistelo o Arcos de Valdevez, según disponibilidad.'],
            ['16:00', 'Miradouro dos Socalcos', 'Parada corta en coche y regreso temprano.']
          ],
          practical: [
            ['Punto débil', 'Aparcamiento limitado y exposición solar al salir de la ribera.'],
            ['Calzado', 'Suela con agarre: madera, granito y zonas húmedas.'],
            ['No improvisar', 'PR25 corto no es la variante ampliada de 13 km que aparece en algunas rutas.'],
            ['Incendios', 'Confirmad riesgo y cierres locales antes de subir.']
          ],
          trail: {
            name: 'PR25 AVV · Passadiços do Sistelo', stats: ['≈ 2,4 km', '≈ 1 h', '+ 80 m', 'Fácil'],
            note: 'La referencia enlazada registra 2,37 km y unos 78 m de desnivel. No sigáis variantes ampliadas que abandonan el PR25 oficial.',
            url: 'https://www.wikiloc.com/hiking-trails/pr25-trilho-dos-passadicos-do-vez-172864072'
          },
          links: [
            { label: 'Sistelo · Visit Arcos', url: 'https://www.visitarcos.pt/pages/649/?geo_article_id=46' },
            { label: 'Ruta PR25 en Wikiloc', url: 'https://www.wikiloc.com/hiking-trails/pr25-trilho-dos-passadicos-do-vez-172864072' }
          ]
        },
        {
          id: 'B', type: 'Menos esfuerzo y agua', title: 'Ecovia do Vez y baño en Valeta',
          summary: 'Mantiene río y naturaleza, pero sustituye el desnivel y el aparcamiento difícil de Sistelo por un paseo llano, recortable y un baño.',
          solves: ['Calor', 'Poco fondo físico', 'Ritmos distintos'],
          facts: { drive: '≈ 1 h 10 min', walk: '2–6 km', pace: 'Suave', reserve: 'No' },
          stopIds: ['quinta', 'vilela', 'valeta', 'arcos'], driveRoute: ['quinta', 'vilela', 'valeta', 'quinta'],
          walkLine: [[41.92095, -8.44169], [41.9168, -8.4402], [41.9109, -8.439], [41.9053, -8.4358]],
          schedule: [
            ['09:30', 'Salida hacia Vilela', 'Trayecto corto y sin necesidad de madrugar tanto.'],
            ['10:00', 'Ponte Medieval de Vilela', 'Inicio de ida y vuelta por la Ecovia do Vez.'],
            ['10:15', 'Paseo a medida', 'Caminad 45–90 minutos y dad la vuelta cuando el grupo quiera.'],
            ['12:30', 'Arcos de Valdevez', 'Comida en el centro, muy cerca del río.'],
            ['15:30', 'Praia da Valeta', 'Baño, sombra o café; todos pueden hacer un plan diferente sin separarse.'],
            ['18:00', 'Regreso', 'Unos 15 minutos hasta la quinta.']
          ],
          practical: [
            ['Por qué funciona', 'La distancia es totalmente adaptable y el agua baja la sensación térmica.'],
            ['Lluvia fuerte', 'No es la mejor alternativa: las pasarelas pueden resbalar.'],
            ['Baño', 'Comprobad caudal, bandera y vigilancia.'],
            ['Comodidad', 'Arcos ofrece baños, cafés y comercios junto a la playa.']
          ],
          trail: {
            name: 'Ecovia do Vez desde Vilela', stats: ['2–6 km', '45 min–2 h', 'Casi llana', 'Ida y vuelta'],
            note: 'No intentéis completar la ecovia lineal. Desde Vilela, caminad junto al río y regresad por el mismo camino.',
            url: 'https://www.ecoviadovez.com/'
          },
          links: [
            { label: 'Ecovia do Vez', url: 'https://www.ecoviadovez.com/' },
            commonLinks.maps('Inicio en Vilela', 'vilela')
          ]
        },
        {
          id: 'C', type: 'Lluvia y curiosidad', title: 'Viana cultural sin senderismo',
          summary: 'Una jornada de ciudad y museo para lluvia intermitente o para quien no quiera caminar por montaña.',
          solves: ['Lluvia', 'Sin senderismo', 'Historia marítima'],
          facts: { drive: '≈ 1 h 25 min', walk: '2–5 km', pace: 'Medio', reserve: 'No' },
          stopIds: ['quinta', 'gilEannes', 'viana'], driveRoute: ['quinta', 'gilEannes', 'quinta'],
          schedule: [
            ['09:30', 'Salida hacia Viana', 'Carretera sencilla, unos 40 minutos.'],
            ['10:30', 'Navio Gil Eannes', 'Museo cubierto y muy diferente a las visitas rurales.'],
            ['12:15', 'Centro histórico', 'Praça da República y comercios antes de comer.'],
            ['13:30', 'Comida en Viana', 'Elegid un restaurante interior si sigue lloviendo.'],
            ['15:30', 'Tarde flexible', 'Museu do Traje, cafés o paseo del Lima si abre el cielo.'],
            ['18:00', 'Regreso a la quinta', 'Llegada con tarde suficiente para descansar.']
          ],
          practical: [
            ['Ventaja', 'Buena parte del día puede hacerse bajo techo.'],
            ['Movilidad', 'El barco incluye pasillos, escaleras y espacios de buque real.'],
            ['Aparcamiento', 'Dejad el coche en el entorno del puerto y no lo mováis.'],
            ['Si mejora el día', 'Añadid el funicular de Santa Luzia, no una caminata larga.']
          ],
          links: [
            { label: 'Navio Gil Eannes', url: 'https://www.fundacaogileannes.pt/' },
            { label: 'Turismo de Viana', url: 'https://www.cm-viana-castelo.pt/visitar/' }
          ]
        },
        {
          id: 'D', type: 'Lluvia persistente', title: 'Braga bajo techo',
          summary: 'La alternativa urbana más sólida si el monte tiene mal tiempo: catedral, museos, soportales y cafés, con visitas interiores de verdad.',
          solves: ['Lluvia fuerte', 'Cultura', 'Más opciones interiores'],
          facts: { drive: '≈ 1 h 40 min', walk: '3–6 km', pace: 'Medio', reserve: 'No' },
          stopIds: ['quinta', 'braga', 'bragaSe', 'biscainhos'], driveRoute: ['quinta', 'braga', 'quinta'],
          schedule: [
            ['09:15', 'Salida hacia Braga', 'Aparcad cerca del centro histórico.'],
            ['10:15', 'Sé y Tesouro-Museu', 'Visita cubierta antes del cierre de mediodía.'],
            ['12:30', 'Centro y comida', 'Arco da Porta Nova, calles peatonales y restaurante interior.'],
            ['14:15', 'Museu dos Biscainhos', 'Palacio barroco y, si escampa, jardín histórico.'],
            ['16:00', 'Palácio do Raio o café', 'Elegid una última visita según energía y horario.'],
            ['17:30', 'Regreso', 'Llegada a la quinta alrededor de las 18:30.']
          ],
          practical: [
            ['Por qué funciona', 'Hay varios interiores próximos y alternativas si uno está cerrado.'],
            ['Horarios', 'Biscainhos publica 10:00–12:30 y 14:00–17:30, de martes a domingo.'],
            ['Tráfico', 'No intentéis mover el coche entre museos.'],
            ['No lo elijáis si…', 'Solo hay nubes: Sistelo con tiempo fresco puede ser mejor.']
          ],
          links: [
            { label: 'Museos de Braga', url: 'https://www.cm-braga.pt/en/1201/conhecer/historia-e-patrimonio/museus' },
            { label: 'Museu dos Biscainhos', url: 'https://culturaportugal.gov.pt/pt/conhecer/local/mmp-locais/museu-dos-biscainhos/' }
          ]
        }
      ]
    },
    {
      id: 3, short: '20 ago', date: 'Jueves 20 de agosto', color: '#3b9b6c',
      plans: [
        {
          id: 'A', type: 'Plan principal', title: 'Soajo, Lindoso y el embalse',
          summary: 'Patrimonio rural y paisaje del parque: dos conjuntos de espigueiros, un castillo fronterizo y la presa del Alto Lindoso.',
          solves: ['Patrimonio rural', 'Paisaje', 'Circuito en coche'],
          facts: { drive: '≈ 1 h 30 min', walk: '2–4 km', pace: 'Medio', reserve: 'No' },
          stopIds: ['quinta', 'soajo', 'lindoso', 'altoLindoso'], driveRoute: ['quinta', 'soajo', 'lindoso', 'quinta'],
          schedule: [
            ['08:45', 'Salida hacia Soajo', 'Empezad pronto para ver la eira antes del calor fuerte.'],
            ['09:30', 'Soajo', 'Espigueiros, plaza y paseo muy corto por el pueblo.'],
            ['11:15', 'Lindoso', 'Castillo y eira; priorizad sombra y agua entre visitas.'],
            ['13:00', 'Comida', 'En Lindoso/Soajo o de regreso en Ponte da Barca, según reservas.'],
            ['15:00', 'Alto Lindoso', 'Parada breve solo si sigue apeteciendo paisaje y el calor lo permite.'],
            ['17:00', 'Regreso', 'Tarde libre o baño cerca de la quinta.']
          ],
          practical: [
            ['Punto débil', 'Los tres atractivos son exteriores, expuestos y de temática parecida.'],
            ['Interés del grupo', 'Si dos personas no conectan con espigueiros, cambiad al plan B.'],
            ['Calor', 'No trasladéis el plan a mediodía: el castillo no ofrece refugio real.'],
            ['Recorte', 'Elegid solo Soajo o Lindoso, no ambos por obligación.']
          ],
          links: [
            { label: 'Visit Arcos de Valdevez', url: 'https://www.visitarcos.pt/' },
            commonLinks.maps('Espigueiros de Soajo', 'soajo')
          ]
        },
        {
          id: 'B', type: 'Más encanto y variedad', title: 'Tui y Valença en lugar de espigueiros',
          summary: 'Un cambio completo de tema: dos cascos históricos, catedral, frontera, tiendas y buena comida para quien no se entusiasme con el patrimonio rural.',
          solves: ['Aburrimiento con espigueiros', 'Pueblo con encanto', 'Intereses variados'],
          facts: { drive: '≈ 2 h 15 min', walk: '4–7 km', pace: 'Medio', reserve: 'No' },
          stopIds: ['quinta', 'tui', 'tuiCathedral', 'valenca'], driveRoute: ['quinta', 'tui', 'valenca', 'quinta'],
          schedule: [
            ['09:15 PT', 'Salida hacia Tui', 'Al entrar en España el reloj avanza una hora.'],
            ['11:20 ES', 'Catedral y casco histórico', 'Visita interior, plazas y miradores hacia Portugal.'],
            ['13:30 ES', 'Comida en Tui', 'Reservad si queréis un restaurante concreto.'],
            ['15:30 PT', 'Valença', 'Al volver a Portugal se recupera una hora; fortaleza, tiendas y cafés.'],
            ['17:45 PT', 'Regreso a la quinta', 'Parada breve junto al Miño solo si todos tienen energía.']
          ],
          practical: [
            ['Por qué funciona', 'Cambia naturaleza rural por historia urbana, gastronomía y compras.'],
            ['Calor', 'Catedral, comercios y cafés permiten pausas; las murallas siguen al sol.'],
            ['Accesibilidad', 'Tui tiene cuestas y pavimento antiguo; planificad aparcamiento.'],
            ['Horario catedral', 'En verano publica 10:45–20:00 de lunes a sábado, sujeto a culto.']
          ],
          links: [
            { label: 'Catedral de Tui', url: 'https://www.catedraldetui.com/cultural-visit/' },
            { label: 'Visit Valença', url: 'https://visitvalenca.com/' }
          ]
        },
        {
          id: 'C', type: 'Calor o lluvia', title: 'Melgaço: cine, Alvarinho y frontera',
          summary: 'Una jornada cultural con interiores reales y desplazamientos cortos entre ellos; funciona tanto con mucho calor como con lluvia.',
          solves: ['Calor fuerte', 'Lluvia', 'Museos y gastronomía'],
          facts: { drive: '≈ 2 h 25 min', walk: '2–4 km', pace: 'Suave', reserve: 'No' },
          stopIds: ['quinta', 'cinemaMelgaco', 'melgaco', 'solarAlvarinho'], driveRoute: ['quinta', 'cinemaMelgaco', 'quinta'],
          schedule: [
            ['09:15', 'Salida hacia Melgaço', 'Trayecto largo pero directo por el valle del Miño.'],
            ['10:45', 'Museu de Cinema', 'Exposición permanente y temporal bajo techo.'],
            ['12:15', 'Centro y comida', 'Paseo corto por la muralla si la temperatura lo permite.'],
            ['14:15', 'Torre o Espaço Memória e Fronteira', 'Elegid un segundo museo según intereses.'],
            ['16:00', 'Solar do Alvarinho', 'Productos locales y cata opcional; conductor sin alcohol.'],
            ['17:15', 'Regreso', 'Llegada aproximada a las 18:30.']
          ],
          practical: [
            ['Por qué funciona', 'No sustituye sol por más sol: el núcleo del plan es interior.'],
            ['Museos', 'Verano: 09:30–13:00 y 14:00–18:00, de martes a domingo.'],
            ['Precio orientativo', 'La red de museos ofrece billete conjunto; verificad tarifa actual.'],
            ['Conducción', 'La carretera es más larga que el plan A, aunque con menos paradas.']
          ],
          links: [
            { label: 'Museus de Melgaço', url: 'https://discovermelgaco.pt/museus-monumentos/' },
            { label: 'Museu de Cinema', url: 'https://discovermelgaco.pt/museu-cinema-melgaco-jean-loup-passek/' },
            { label: 'Solar do Alvarinho', url: 'https://discovermelgaco.pt/solar-alvarinho/' }
          ]
        },
        {
          id: 'D', type: 'Día de calor y descanso', title: 'Ponte da Barca y Arcos, con dos zonas de baño',
          summary: 'El plan de mínimo esfuerzo: pueblos cercanos, río, sombra y libertad para que unos se bañen mientras otros pasean o se sientan en una terraza.',
          solves: ['Ola de calor', 'Cansancio', 'Grupo con ritmos distintos'],
          facts: { drive: '≈ 35 min', walk: '0–4 km', pace: 'Muy suave', reserve: 'No' },
          stopIds: ['quinta', 'ponteBarca', 'praiaBarca', 'arcos', 'valeta'], driveRoute: ['quinta', 'ponteBarca', 'arcos', 'quinta'],
          schedule: [
            ['10:00', 'Mañana lenta', 'Desayuno largo y descanso en la quinta.'],
            ['11:00', 'Ponte da Barca', 'Puente, jardín y baño temprano si ya hace calor.'],
            ['13:30', 'Comida', 'Ponte da Barca o Arcos, sin grandes desplazamientos.'],
            ['15:30', 'Descanso', 'Volved a la casa durante las horas más duras.'],
            ['18:00', 'Arcos y Praia da Valeta', 'Paseo, baño y cena temprana junto al río.']
          ],
          practical: [
            ['Por qué funciona', 'Reduce conducción, exposición y esfuerzo al mínimo.'],
            ['Flexibilidad', 'Se puede eliminar cualquiera de las dos villas sin romper el día.'],
            ['Baño', 'Comprobad siempre condiciones locales y vigilancia.'],
            ['No lo elijáis si…', 'El grupo quiere una excursión memorable de día completo.']
          ],
          links: [
            commonLinks.maps('Praia de Ponte da Barca', 'praiaBarca'),
            commonLinks.maps('Praia da Valeta', 'valeta')
          ]
        }
      ]
    },
    {
      id: 4, short: '21 ago', date: 'Viernes 21 de agosto', color: '#c95178',
      plans: [
        {
          id: 'A', type: 'Plan principal', title: 'Peneda-Gerês occidental',
          summary: 'La gran jornada de montaña: Porta do Mezio, santuario de Peneda y Lamas de Mouro atravesando el sector occidental del parque.',
          solves: ['Paisaje de montaña', 'Parque nacional', 'Día completo'],
          facts: { drive: '≈ 2 h 45 min', walk: '3–6 km', pace: 'Intenso', reserve: 'No' },
          stopIds: ['quinta', 'mezio', 'peneda', 'lamas'], driveRoute: ['quinta', 'mezio', 'peneda', 'lamas', 'quinta'],
          schedule: [
            ['08:15', 'Salida de la quinta', 'Agua, picnic de respaldo y depósito suficiente.'],
            ['08:50', 'Porta do Mezio', 'Consultad accesos, incendios y estado del parque.'],
            ['10:30', 'Carretera panorámica', 'Paradas solo en lugares seguros y habilitados.'],
            ['11:30', 'Santuário da Peneda', 'Recinto monumental; adaptad la escalinata al grupo.'],
            ['13:30', 'Comida', 'Reserva o picnic en zona autorizada y con sombra.'],
            ['15:30', 'Lamas de Mouro', 'Paseo breve por bosque y centro de interpretación.'],
            ['17:00', 'Regreso', 'Más de una hora de carretera; no apuréis hasta el anochecer.']
          ],
          practical: [
            ['Punto débil', 'Mucha carretera de montaña y santuario muy expuesto al sol.'],
            ['Calor/incendio', 'Si hay aviso elevado, no sustituyáis Peneda por otro castillo expuesto: elegid B o C.'],
            ['Comida', 'La oferta es dispersa; llevad plan de respaldo.'],
            ['Mareo', 'Las carreteras tienen curvas; preparad paradas y medicación habitual.']
          ],
          links: [
            { label: 'Porta do Mezio', url: 'https://portadomezio.pt/' },
            { label: 'Natural.pt', url: 'https://natural.pt/protected-areas/parque-nacional-peneda-geres' }
          ]
        },
        {
          id: 'B', type: 'Calor, lluvia o cansancio', title: 'Melgaço cultural y gastronómico',
          summary: 'Sustituye escalinatas, castillos al sol y carreteras encadenadas por una única villa con museo, historia y una visita gastronómica cubierta.',
          solves: ['Calor', 'Lluvia', 'Menos carretera de montaña'],
          facts: { drive: '≈ 2 h 30 min', walk: '2–5 km', pace: 'Suave', reserve: 'No' },
          stopIds: ['quinta', 'cinemaMelgaco', 'melgaco', 'solarAlvarinho'], driveRoute: ['quinta', 'cinemaMelgaco', 'quinta'],
          schedule: [
            ['09:00', 'Salida hacia Melgaço', 'Ruta por el valle; menos curvas que atravesar el parque.'],
            ['10:30', 'Museu de Cinema', 'Visita cubierta de 60–90 minutos.'],
            ['12:00', 'Muralla y torre opcionales', 'Solo si el tiempo acompaña; no son obligatorias.'],
            ['13:15', 'Comida en Melgaço', 'Gastronomía del Miño y pausa larga.'],
            ['15:30', 'Solar do Alvarinho', 'Productos locales, exposición y cata opcional.'],
            ['16:45', 'Segundo museo o regreso', 'Memória e Fronteira si queda interés; si no, vuelta tranquila.']
          ],
          practical: [
            ['Por qué funciona', 'La mayor parte del contenido puede hacerse bajo techo.'],
            ['Conductor', 'Nada de alcohol para quien conduzca de vuelta.'],
            ['Horarios', 'Los museos cierran al mediodía; respetad la secuencia.'],
            ['Movilidad', 'El centro es compacto y admite descansos frecuentes.']
          ],
          links: [
            { label: 'Red de museos', url: 'https://discovermelgaco.pt/museus-monumentos/' },
            { label: 'Solar do Alvarinho', url: 'https://discovermelgaco.pt/solar-alvarinho/' }
          ]
        },
        {
          id: 'C', type: 'Mal tiempo en montaña', title: 'Braga monumental y museos',
          summary: 'Una jornada urbana con suficiente contenido interior para que la lluvia o las nubes bajas del parque no arruinen el día.',
          solves: ['Niebla o lluvia', 'Museos', 'Ciudad y gastronomía'],
          facts: { drive: '≈ 1 h 40 min', walk: '4–7 km', pace: 'Medio', reserve: 'No' },
          stopIds: ['quinta', 'braga', 'bragaSe', 'biscainhos'], driveRoute: ['quinta', 'braga', 'quinta'],
          schedule: [
            ['09:00', 'Salida hacia Braga', 'Menos tiempo de coche que el circuito completo de Peneda.'],
            ['10:00', 'Sé y Tesouro-Museu', 'Primero los interiores que cierran al mediodía.'],
            ['12:15', 'Centro histórico', 'Calles peatonales, Arco da Porta Nova y comida.'],
            ['14:00', 'Museu dos Biscainhos', 'Palacio barroco; jardín solo si no llueve.'],
            ['16:00', 'Palácio do Raio o Museu D. Diogo', 'Elegid arte o arqueología según preferencias.'],
            ['17:30', 'Regreso a la quinta', 'Llegada estimada antes de las 19:00.']
          ],
          practical: [
            ['Por qué funciona', 'La ciudad ofrece recambios interiores si un museo falla.'],
            ['Viernes', 'Los museos principales deberían abrir, salvo incidencias o festivos.'],
            ['Aparcamiento', 'Usad un parking céntrico todo el día.'],
            ['Calor', 'También sirve con calor alto, alternando museo, comida y cafés.']
          ],
          links: [
            { label: 'Visit Braga', url: 'https://visitbraga.travel/' },
            { label: 'Museos municipales', url: 'https://www.cm-braga.pt/en/1201/conhecer/historia-e-patrimonio/museus' }
          ]
        },
        {
          id: 'D', type: 'Cambio total de ambiente', title: 'Pontevedra: plazas, soportales y museo',
          summary: 'Para quien quiera una ciudad viva en vez de otra jornada rural: casco peatonal, mercado, comida gallega y museo como refugio.',
          solves: ['Poco interés en montaña', 'Lluvia intermitente', 'Ciudad con ambiente'],
          facts: { drive: '≈ 2 h 30 min', walk: '4–8 km', pace: 'Medio', reserve: 'No' },
          stopIds: ['quinta', 'pontevedra', 'museoPontevedra'], driveRoute: ['quinta', 'pontevedra', 'quinta'],
          schedule: [
            ['09:00 PT', 'Salida hacia Pontevedra', 'Al entrar en España el reloj avanza una hora.'],
            ['11:30 ES', 'Mercado y casco histórico', 'Plazas da Leña, da Verdura y soportales.'],
            ['12:30 ES', 'Museo de Pontevedra', 'Edificio Castelao o exposición disponible.'],
            ['14:15 ES', 'Comida', 'Centro peatonal con muchas opciones y sobremesa tranquila.'],
            ['16:15 ES', 'Paseo a elección', 'Basílica, Alameda o cafés; recortad según el tiempo.'],
            ['18:00 ES', 'Regreso', 'Al cruzar a Portugal se gana una hora; llegada aproximada 18:30 PT.']
          ],
          practical: [
            ['Por qué funciona', 'Cambia por completo el tipo de día y ofrece vida urbana.'],
            ['Lluvia', 'Soportales y museo ayudan, aunque no todo el recorrido es cubierto.'],
            ['Peajes', 'Revisad el itinerario y el sistema de peajes de ida y vuelta.'],
            ['Horario', 'Consultad el Museo de Pontevedra la víspera.']
          ],
          links: [
            { label: 'Visit Pontevedra', url: 'https://www.visit-pontevedra.com/' },
            { label: 'Museo de Pontevedra', url: 'https://museo.depo.gal/' }
          ]
        }
      ]
    },
    {
      id: 5, short: '22 ago', date: 'Sábado 22 de agosto', color: '#755fc1',
      plans: [
        {
          id: 'A', type: 'Plan principal', title: 'Vigo: casco, O Castro y Samil',
          summary: 'Aprovechar el último día con una combinación de ciudad, mirador y playa, manteniendo margen amplio para devolver el coche.',
          solves: ['Conocer Vigo', 'Ciudad + costa', 'Vuelo tardío'],
          facts: { drive: '≈ 1 h 55 min', walk: '5–8 km', pace: 'Medio', reserve: 'No' },
          stopIds: ['quinta', 'vigoOld', 'castro', 'samil', 'vgo'], driveRoute: ['quinta', 'vigoOld', 'castro', 'samil', 'vgo'],
          schedule: [
            ['09:00 PT', 'Check-out', 'Coche cargado y salida hacia Vigo. Al entrar en España el reloj avanza una hora.'],
            ['11:15 ES', 'Casco Vello', 'Aparcad una vez: O Berbés, Praza da Constitución y puerto.'],
            ['13:30 ES', 'Comida', 'Centro o zona del puerto.'],
            ['15:30 ES', 'Monte do Castro', 'Subida en coche si hace calor o el grupo va cansado.'],
            ['17:00 ES', 'Samil', 'Paseo, café o playa; nada que obligue a ducharse a última hora.'],
            ['19:15 ES', 'Salida al aeropuerto', 'Repostar, devolver el coche a las 20:00 y vuelo a las 22:05.']
          ],
          practical: [
            ['Punto débil', 'El casco y O Castro pueden ser calurosos y requieren caminar.'],
            ['Equipaje', 'Dejadlo oculto en el maletero antes de llegar a la ciudad.'],
            ['Margen', 'No añadáis una parada después de las 18:30.'],
            ['Aparcamiento', 'Un parking céntrico para el casco; moved el coche solo hacia Castro/Samil.']
          ],
          links: [
            { label: 'Turismo de Vigo', url: 'https://www.turismodevigo.org/' },
            commonLinks.maps('Casco Vello', 'vigoOld')
          ]
        },
        {
          id: 'B', type: 'Lluvia', title: 'Vigo cubierto: Museo do Mar y MARCO',
          summary: 'Dos visitas interiores, comida en el centro y trayectos cortos; evita depender de miradores y playa si llueve.',
          solves: ['Lluvia', 'Museos', 'Sin playa'],
          facts: { drive: '≈ 2 h', walk: '2–5 km', pace: 'Medio', reserve: 'No' },
          stopIds: ['quinta', 'museoMar', 'marco', 'vgo'], driveRoute: ['quinta', 'museoMar', 'marco', 'vgo'],
          schedule: [
            ['09:00 PT', 'Salida hacia Vigo', 'Al cruzar a España el reloj avanza una hora.'],
            ['11:15 ES', 'Museo do Mar', 'Exposición marítima, arquitectura y pequeño acuario.'],
            ['13:15 ES', 'Comida', 'Alcabre o centro de Vigo.'],
            ['15:30 ES', 'MARCO y centro', 'Arte contemporáneo, cafés y compras bajo techo.'],
            ['18:15 ES', 'Merienda y salida', 'No apuréis una tercera visita.'],
            ['19:15 ES', 'Aeropuerto', 'Repostaje y devolución a las 20:00.']
          ],
          practical: [
            ['Por qué funciona', 'La parte central del día no depende del tiempo.'],
            ['Museo do Mar', 'El sábado de verano publica 11:00–14:00 y 17:00–20:00.'],
            ['MARCO', 'Verificad exposición y horario del sábado antes de salir.'],
            ['Equipaje', 'Parking vigilado y nada visible dentro del coche.']
          ],
          links: [
            { label: 'Museo do Mar', url: 'https://www.turismodevigo.org/en/galician-museum-sea' },
            { label: 'MARCO Vigo', url: 'https://www.marcovigo.com/' }
          ]
        },
        {
          id: 'C', type: 'Menos ciudad y más encanto', title: 'Baiona marinera antes del vuelo',
          summary: 'Una villa costera compacta para quien prefiera puerto, casco histórico y paseo junto al mar al centro urbano de Vigo.',
          solves: ['Poco interés en Vigo ciudad', 'Pueblo costero', 'Ritmo tranquilo'],
          facts: { drive: '≈ 2 h 20 min', walk: '3–7 km', pace: 'Medio', reserve: 'No' },
          stopIds: ['quinta', 'baiona', 'vgo'], driveRoute: ['quinta', 'baiona', 'vgo'],
          schedule: [
            ['09:00 PT', 'Salida hacia Baiona', 'Al entrar en España el reloj avanza una hora.'],
            ['11:30 ES', 'Casco histórico y puerto', 'Calles, paseo marítimo y réplica de la carabela si interesa.'],
            ['13:30 ES', 'Comida en Baiona', 'Marisco, pescado o menú más sencillo en el centro.'],
            ['15:30 ES', 'Monte Boi o playa', 'Recorred solo el tramo que apetezca; el circuito completo no es obligatorio.'],
            ['17:30 ES', 'Café y salida tranquila', 'Dejad Baiona como muy tarde a las 18:30.'],
            ['19:15 ES', 'Aeropuerto', 'Margen para repostar y devolver el coche.']
          ],
          practical: [
            ['Por qué funciona', 'Da sensación de excursión sin alejarse del aeropuerto.'],
            ['Calor', 'Brisa marina y cafés ayudan, pero el paseo de Monte Boi sigue al aire libre.'],
            ['Aparcamiento', 'En agosto puede llenarse: llegad antes del mediodía.'],
            ['Margen', 'Baiona está a unos 25–35 minutos del aeropuerto según tráfico.']
          ],
          links: [
            { label: 'Baiona · Turismo de Galicia', url: 'https://www.turismo.gal/recurso/-/detalle/210506000024/baiona' },
            commonLinks.maps('Abrir Baiona', 'baiona')
          ]
        },
        {
          id: 'D', type: 'Naturaleza especial', title: 'Illas Cíes, solo con regreso temprano',
          summary: 'El plan más memorable y también el menos flexible: naturaleza y playa en vez de ciudad, únicamente con autorización y ferry ya reservados.',
          solves: ['Preferencia por naturaleza', 'Playa', 'Experiencia especial'],
          facts: { drive: '≈ 1 h 50 min', walk: '3–10 km', pace: 'Activo', reserve: 'Obligatoria' },
          stopIds: ['quinta', 'vigoPort', 'cies', 'vgo'], driveRoute: ['quinta', 'vigoPort', 'vgo'],
          ferryLine: [[42.24124, -8.72794], [42.2225, -8.899]],
          schedule: [
            ['07:30 PT', 'Salida de la quinta', 'Check-out rápido; al entrar en España el reloj avanza una hora.'],
            ['10:30 ES', 'Embarque', 'Hora de ejemplo: seguid siempre la reserva real del ferry y llegad antes.'],
            ['11:15 ES', 'Cíes', 'Praia de Rodas y paseo corto; no intentéis el itinerario más largo.'],
            ['13:30 ES', 'Comida', 'Picnic respetando normas o restaurante reservado.'],
            ['16:30 ES', 'Ferry de regreso', 'Elegid una salida que llegue a Vigo antes de las 17:30.'],
            ['18:00 ES', 'Coche y aeropuerto', 'Recoger equipaje, repostar y devolver a las 20:00.']
          ],
          practical: [
            ['Condición imprescindible', 'Autorización de la Xunta y billetes de ferry confirmados.'],
            ['Riesgo', 'Si el regreso disponible llega después de las 17:30, descartad este plan.'],
            ['Equipaje', 'Usad un parking cubierto/vigilado y no dejéis objetos visibles.'],
            ['Tiempo marítimo', 'El ferry puede verse afectado por viento o estado de la mar.']
          ],
          trail: {
            name: 'Rodas y paseo corto', stats: ['3–6 km', '1–2 h', 'Fácil', 'Arena y sendero'],
            note: 'El último día no conviene subir al Faro de Cíes si eso compromete el ferry. Priorizad Rodas, Lago dos Nenos y una ruta corta.',
            url: 'https://illasatlanticas.gal/es/visita-el-parque/visita-cies'
          },
          links: [
            { label: 'Autorización de la Xunta', url: 'https://autorizacionillasatlanticas.xunta.gal/' },
            { label: 'Información del parque', url: 'https://illasatlanticas.gal/es/visita-el-parque/visita-cies' }
          ]
        }
      ]
    }
  ];

  window.TRIP_DATA = {
    locations,
    days,
    overview: {
      title: 'Norte de Portugal + Vigo',
      subtitle: 'Cinco jornadas con plan principal y tres alternativas útiles por día.',
      metrics: ['4 noches', '20 planes comparables', 'Base en Ponte da Barca']
    }
  };
})();
