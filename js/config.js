/**
 * ============================================================================
 * PANEL DE PERSONALIZACIÓN — EL MAPA DE NUESTROS RECUERDOS
 * ============================================================================
 */

window.ADVENTURE_CONFIG = {
  recipientName: "Lari",
  senderName: "Tu compañero de aventuras",
  title: "El mapa de nuestros recuerdos",
  footerDedication: "Hecho con amor para recorrer nuestra historia una vez más",

  intro: {
    subtitle: "Hay historias que merecen ser recorridas una vez más...",
    text:
      "Preparé algo para vos. Pero para encontrarlo, vas a tener que seguir algunas pistas, " +
      "recordar nuestros lugares y recuperar pequeños fragmentos de nuestra historia.",
    buttonText: "Comenzar aventura"
  },

  backgrounds: {
    hero: "assets/backgrounds/patagonia-hero.jpg",
    parchment: "assets/backgrounds/parchment-texture.jpg"
  },

  music: {
    enabled: true,
    youtubeId: "E-0JNRDzltc",
    unlockYoutubeId: "PsLXAIN-fxo",
    unlockClipDurationMs: 5500,
    finalYoutubeId: "rdB13lFexNk",
    src: "assets/music/ambiente.mp3",
    volume: 45,
    enableSoundEffects: true
  },

  errorMessages: [
    "Esa fecha todavía no abre este recuerdo. Volvé a mirar la pista con calma.",
    "Mmm, parece que no es esa fecha. Tomate un respiro y pensá en ese momento.",
    "Casi, pero no es la fecha correcta (recordá el formato DD/MM/AAAA)."
  ],

  stations: [
    {
      id: 1,
      order: 1,
      name: "Recuerdo 1: Nuestra gran aventura",
      clueType: "Recuerdo de viaje",
      clue:
        "Hemos hechos muchos viajecitos en estos años. Me gusta tanto compartir aventuras de todo tipo con vos, " +
        "sos la mejor compañera para las aventuras. En particular hay un viaje que es el más especial para mí, porque " +
        "conocimos lugares muy locos y distintos. La primer pista de esta búsqueda del tesoro, la vas a encontrar " +
        "en el alimento predilecto de los roedores hegemónicos que se me movían histriónicamente por todos lados, " +
        "en el lugar donde nos sacamos esta fotito :)",
      hint: "La fecha está escondida en un frasco con este alimento que nos encanta tener a granel y tu compañera de la resi Carla vende.",
      image: "assets/clues/recuerdo-1.jpg",
      imageCaption: "El lugar de nuestra primera pista",
      isMysteryImage: false,
      code: "20/08/2024",
      successMessage:
        "¡Primer recuerdo desbloqueado! Cada kilómetro recorrido juntos vale oro."
    },
    {
      id: 2,
      order: 2,
      name: "Recuerdo 2: La piecita en La Plata",
      clueType: "Recuerdo compartido",
      clue:
        "Además de ser muy hermosa esta imagen de pimenturri posando encuadrada en el marco de la ventana de " +
        "nuestra piecita en La Plata, es también el ejemplo perfecto de una de las cosas con las que renegábamos " +
        "tanto antes de mudarnos. ¿Qué cosa tardaba años en secarse y quedaba con olor a humedad?",
      hint: "Específicamente está en una prenda que te gusta usar acartonada.",
      image: "assets/clues/recuerdo-2.jpg",
      imageCaption: "Pimenturri en la ventana de La Plata",
      isMysteryImage: false,
      code: "01/08/2023",
      successMessage:
        "¡Exacto! Qué lindo recordar hasta esas cosas de nuestra piecita en La Plata."
    },
    {
      id: 3,
      order: 3,
      name: "Recuerdo 3: Nuestros recitales",
      clueType: "Recuerdo compartido",
      clue:
        "Dentro de las aventuras que me encanta compartir con vos, el top 5 lo encabezan los recitales. " +
        "Me gusta mucho verte disfrutar tanto y hacer pogo y perdernos entre la gente transpirada para volvernos a encontrar. " +
        "Especialmente aquella vez que apareciste entre la multitud después de haber encontrado milagrosamente mi...",
      hint: "Algo que nos gusta que sea de horma ancha y con drop cero ;)",
      image: "assets/clues/recuerdo-3.jpg",
      imageCaption: "Recuerdo 3",
      isMysteryImage: false,
      code: "24/04/2022",
      successMessage: "¡Tercer recuerdo desbloqueado! Qué hermoso pogo y qué suerte encontrarnos siempre."
    },
    {
      id: 4,
      order: 4,
      name: "Recuerdo 4: Chapadmalal y Mardel",
      clueType: "Recuerdo de viaje",
      clue:
        "En los viajes, no todo es diversión, incluso a veces te podés dar cuenta que el amigo con el que viajás " +
        "es bastante enojón y mala onda. Pero bueno, hasta de esas experiencias se pueden aprender cosas. " +
        "Además, conocimos Chapa, nos reímos mucho con Ailu y conociste el casino de Mardel. " +
        "La fecha de esta pista la vas a encontrar en el alimento predilecto del animal que estamos mimando en la foto :)",
      hint: "Hace muy bien para la vista dicen, sino ¿cuándo viste un conejo usando anteojos?",
      image: "assets/clues/recuerdo-4.jpg",
      imageCaption: "Recuerdo 4",
      isMysteryImage: false,
      code: "19-02-2023",
      successMessage: "¡Cuarto recuerdo desbloqueado! Con vos hasta los viajes complicados terminan en risas."
    },
    {
      id: 5,
      order: 5,
      name: "Recuerdo 5: El cerro y nuestra promesa",
      clueType: "Recuerdo final",
      clue:
        "¡Bien, llegaste al final! Ya estás a un pasito de tu regalito que espero te guste, porque quizás inventé todo esto " +
        "para sumarle al regalito porque no lo creía tan lindo, quién sabe jeje. En fin, volviendo a lo que nos compete, " +
        "ya te he dicho muchas veces que quiero pasar toda la vida con vos, y la manera que se me ocurrió transmitírtelo " +
        "de otra forma fue cuando te pedí casamiento. Pero además de ser una de las fechas y senderos que tienen un lugar VIP " +
        "en el palco de mi memoria, pasó algo muy particular arriba del cerro que fue una breve charla que tuvimos con un chabón " +
        "de Turquía, donde él nos convidó unos ricos dátiles porque le dimos de probar...",
      hint: "Lo que más disfruto de compartir con vos, sobre todo si es acompañado de una linda charla.",
      image: "assets/clues/recuerdo-5.jpg",
      imageCaption: "Recuerdo 5",
      isMysteryImage: false,
      code: "07/08/2024",
      successMessage: "¡Completaste todos los recuerdos! El cofre del tesoro acaba de abrirse para vos."
    }
  ],

  reward: {
    heading: "FELICITACIONES ENCONTRASTE TODAS LAS FECHAS :)",
    message: "El regalito está escondido en ... (se moría) ahre",
    turnPageText: "En el bolsillo de tu campera ♥",
    turnPageLoveNote: "Te amo mucho, qué lindo es compartir la vida con vos :)"
  },

  letter: {
    date: "Neuquén, Patagonia — Hoy y siempre",
    greeting: "Querida Lari,",
    paragraphs: [
      "[TEXTO DE EJEMPLO EDITABLE] Si llegaste hasta acá es porque recorriste cada pista con la misma sonrisa con la que me alegrás los días.",
      "Quise armar este pequeño mapa porque siento que nuestra historia merece celebrarse como una gran aventura: con montañas por subir, lagos tranquilos donde descansar y momentos que siempre queremos volver a visitar.",
      "Gracias por caminar a mi lado, por tu ternura, por las risas compartidas y por hacer de cada lugar común un recuerdo inolvidable.",
      "Ojalá sigamos sumando muchas más estaciones en este mapa que recién empieza."
    ],
    signature: "Con todo mi amor,\nTu compañero de aventuras"
  },

  album: {
    title: "Nuestros recuerdos",
    photos: [
      {
            "src": "assets/photos/album-75.jpg",
            "date": "17 de Febrero, 2022",
            "caption": "Un momento más de nuestra historia ♥"
      },
      {
            "src": "assets/photos/album-01.jpg",
            "date": "28 de Febrero, 2022",
            "caption": "Un momento más de nuestra historia ♥"
      },
      {
            "src": "assets/photos/album-02.jpg",
            "date": "28 de Febrero, 2022",
            "caption": "Un momento más de nuestra historia ♥"
      },
      {
            "src": "assets/photos/album-36.jpg",
            "date": "28 de Febrero, 2022",
            "caption": "Un momento más de nuestra historia ♥"
      },
      {
            "src": "assets/photos/album-37.jpg",
            "date": "7 de Marzo, 2022",
            "caption": "Un momento más de nuestra historia ♥"
      },
      {
            "src": "assets/photos/album-38.jpg",
            "date": "19 de Marzo, 2022",
            "caption": "Un momento más de nuestra historia ♥"
      },
      {
            "src": "assets/photos/album-39.jpg",
            "date": "14 de Abril, 2022",
            "caption": "Un momento más de nuestra historia ♥"
      },
      {
            "src": "assets/photos/album-03.jpg",
            "date": "23 de Abril, 2022",
            "caption": "Un momento más de nuestra historia ♥"
      },
      {
            "src": "assets/photos/album-04.jpg",
            "date": "24 de Abril, 2022",
            "caption": "Un momento más de nuestra historia ♥"
      },
      {
            "src": "assets/photos/album-05.jpg",
            "date": "14 de Mayo, 2022",
            "caption": "Un momento más de nuestra historia ♥"
      },
      {
            "src": "assets/photos/album-40.jpg",
            "date": "9 de Junio, 2022",
            "caption": "Un momento más de nuestra historia ♥"
      },
      {
            "src": "assets/photos/album-06.jpg",
            "date": "18 de Junio, 2022",
            "caption": "Un momento más de nuestra historia ♥"
      },
      {
            "src": "assets/photos/album-07.jpg",
            "date": "18 de Junio, 2022",
            "caption": "Un momento más de nuestra historia ♥"
      },
      {
            "src": "assets/photos/album-41.jpg",
            "date": "19 de Junio, 2022",
            "caption": "Un momento más de nuestra historia ♥"
      },
      {
            "src": "assets/photos/album-08.jpg",
            "date": "10 de Julio, 2022",
            "caption": "Un momento más de nuestra historia ♥"
      },
      {
            "src": "assets/photos/album-09.jpg",
            "date": "10 de Julio, 2022",
            "caption": "Un momento más de nuestra historia ♥"
      },
      {
            "src": "assets/photos/album-10.jpg",
            "date": "10 de Julio, 2022",
            "caption": "Un momento más de nuestra historia ♥"
      },
      {
            "src": "assets/photos/album-11.jpg",
            "date": "10 de Julio, 2022",
            "caption": "Un momento más de nuestra historia ♥"
      },
      {
            "src": "assets/photos/album-12.jpg",
            "date": "11 de Julio, 2022",
            "caption": "Un momento más de nuestra historia ♥"
      },
      {
            "src": "assets/photos/album-13.jpg",
            "date": "11 de Julio, 2022",
            "caption": "Un momento más de nuestra historia ♥"
      },
      {
            "src": "assets/photos/album-14.jpg",
            "date": "11 de Julio, 2022",
            "caption": "Un momento más de nuestra historia ♥"
      },
      {
            "src": "assets/photos/album-15.jpg",
            "date": "15 de Julio, 2022",
            "caption": "Un momento más de nuestra historia ♥"
      },
      {
            "src": "assets/photos/album-16.jpg",
            "date": "2 de Septiembre, 2022",
            "caption": "Un momento más de nuestra historia ♥"
      },
      {
            "src": "assets/photos/album-42.jpg",
            "date": "17 de Octubre, 2022",
            "caption": "Un momento más de nuestra historia ♥"
      },
      {
            "src": "assets/photos/album-76.jpg",
            "date": "24 de Octubre, 2022",
            "caption": "Un momento más de nuestra historia ♥"
      },
      {
            "src": "assets/photos/album-43.jpg",
            "date": "26 de Octubre, 2022",
            "caption": "Un momento más de nuestra historia ♥"
      },
      {
            "src": "assets/photos/album-44.jpg",
            "date": "26 de Octubre, 2022",
            "caption": "Un momento más de nuestra historia ♥"
      },
      {
            "src": "assets/photos/album-45.jpg",
            "date": "26 de Octubre, 2022",
            "caption": "Un momento más de nuestra historia ♥"
      },
      {
            "src": "assets/photos/album-46.jpg",
            "date": "26 de Octubre, 2022",
            "caption": "Un momento más de nuestra historia ♥"
      },
      {
            "src": "assets/photos/album-47.jpg",
            "date": "26 de Octubre, 2022",
            "caption": "Un momento más de nuestra historia ♥"
      },
      {
            "src": "assets/photos/album-77.jpg",
            "date": "26 de Octubre, 2022",
            "caption": "Un momento más de nuestra historia ♥"
      },
      {
            "src": "assets/photos/album-78.jpg",
            "date": "26 de Octubre, 2022",
            "caption": "Un momento más de nuestra historia ♥"
      },
      {
            "src": "assets/photos/album-17.jpg",
            "date": "22 de Noviembre, 2022",
            "caption": "Un momento más de nuestra historia ♥"
      },
      {
            "src": "assets/photos/album-18.jpg",
            "date": "22 de Noviembre, 2022",
            "caption": "Un momento más de nuestra historia ♥"
      },
      {
            "src": "assets/photos/album-19.jpg",
            "date": "22 de Noviembre, 2022",
            "caption": "Un momento más de nuestra historia ♥"
      },
      {
            "src": "assets/videos/video-01.mp4",
            "type": "video",
            "date": "30 de Diciembre, 2022",
            "caption": "Un recuerdo en movimiento ♥"
      },
      {
            "src": "assets/photos/album-20.jpg",
            "date": "30 de Diciembre, 2022",
            "caption": "Un momento más de nuestra historia ♥"
      },
      {
            "src": "assets/photos/album-21.jpg",
            "date": "30 de Diciembre, 2022",
            "caption": "Un momento más de nuestra historia ♥"
      },
      {
            "src": "assets/photos/album-22.jpg",
            "date": "30 de Diciembre, 2022",
            "caption": "Un momento más de nuestra historia ♥"
      },
      {
            "src": "assets/photos/album-23.jpg",
            "date": "30 de Diciembre, 2022",
            "caption": "Un momento más de nuestra historia ♥"
      },
      {
            "src": "assets/photos/album-24.jpg",
            "date": "30 de Diciembre, 2022",
            "caption": "Un momento más de nuestra historia ♥"
      },
      {
            "src": "assets/photos/album-25.jpg",
            "date": "30 de Diciembre, 2022",
            "caption": "Un momento más de nuestra historia ♥"
      },
      {
            "src": "assets/photos/album-26.jpg",
            "date": "8 de Enero, 2023",
            "caption": "Un momento más de nuestra historia ♥"
      },
      {
            "src": "assets/photos/album-79.jpg",
            "date": "21 de Febrero, 2023",
            "caption": "Un momento más de nuestra historia ♥"
      },
      {
            "src": "assets/photos/album-80.jpg",
            "date": "21 de Febrero, 2023",
            "caption": "Un momento más de nuestra historia ♥"
      },
      {
            "src": "assets/photos/album-81.jpg",
            "date": "21 de Febrero, 2023",
            "caption": "Un momento más de nuestra historia ♥"
      },
      {
            "src": "assets/photos/album-27.jpg",
            "date": "15 de Octubre, 2023",
            "caption": "Un momento más de nuestra historia ♥"
      },
      {
            "src": "assets/photos/album-28.jpg",
            "date": "21 de Noviembre, 2023",
            "caption": "Un momento más de nuestra historia ♥"
      },
      {
            "src": "assets/photos/album-29.jpg",
            "date": "21 de Noviembre, 2023",
            "caption": "Un momento más de nuestra historia ♥"
      },
      {
            "src": "assets/photos/album-30.jpg",
            "date": "21 de Noviembre, 2023",
            "caption": "Un momento más de nuestra historia ♥"
      },
      {
            "src": "assets/photos/album-31.jpg",
            "date": "22 de Noviembre, 2023",
            "caption": "Un momento más de nuestra historia ♥"
      },
      {
            "src": "assets/photos/album-32.jpg",
            "date": "22 de Noviembre, 2023",
            "caption": "Un momento más de nuestra historia ♥"
      },
      {
            "src": "assets/photos/album-74.jpg",
            "date": "9 de Mayo, 2024",
            "caption": "Un momento más de nuestra historia ♥"
      },
      {
            "src": "assets/photos/album-48.jpg",
            "date": "29 de Julio, 2024",
            "caption": "Un momento más de nuestra historia ♥"
      },
      {
            "src": "assets/photos/album-49.jpg",
            "date": "2 de Agosto, 2024",
            "caption": "Un momento más de nuestra historia ♥"
      },
      {
            "src": "assets/photos/album-50.jpg",
            "date": "3 de Agosto, 2024",
            "caption": "Un momento más de nuestra historia ♥"
      },
      {
            "src": "assets/photos/album-51.jpg",
            "date": "3 de Agosto, 2024",
            "caption": "Un momento más de nuestra historia ♥"
      },
      {
            "src": "assets/photos/album-52.jpg",
            "date": "5 de Agosto, 2024",
            "caption": "Un momento más de nuestra historia ♥"
      },
      {
            "src": "assets/photos/album-53.jpg",
            "date": "5 de Agosto, 2024",
            "caption": "Un momento más de nuestra historia ♥"
      },
      {
            "src": "assets/photos/album-54.jpg",
            "date": "6 de Agosto, 2024",
            "caption": "Un momento más de nuestra historia ♥"
      },
      {
            "src": "assets/photos/album-55.jpg",
            "date": "6 de Agosto, 2024",
            "caption": "Un momento más de nuestra historia ♥"
      },
      {
            "src": "assets/photos/album-56.jpg",
            "date": "6 de Agosto, 2024",
            "caption": "Un momento más de nuestra historia ♥"
      },
      {
            "src": "assets/photos/album-57.jpg",
            "date": "6 de Agosto, 2024",
            "caption": "Un momento más de nuestra historia ♥"
      },
      {
            "src": "assets/photos/album-58.jpg",
            "date": "6 de Agosto, 2024",
            "caption": "Un momento más de nuestra historia ♥"
      },
      {
            "src": "assets/photos/album-59.jpg",
            "date": "6 de Agosto, 2024",
            "caption": "Un momento más de nuestra historia ♥"
      },
      {
            "src": "assets/photos/album-60.jpg",
            "date": "7 de Agosto, 2024",
            "caption": "Un momento más de nuestra historia ♥"
      },
      {
            "src": "assets/photos/album-61.jpg",
            "date": "7 de Agosto, 2024",
            "caption": "Un momento más de nuestra historia ♥"
      },
      {
            "src": "assets/videos/video-02.mp4",
            "type": "video",
            "date": "13 de Agosto, 2024",
            "caption": "Un recuerdo en movimiento ♥"
      },
      {
            "src": "assets/photos/album-62.jpg",
            "date": "17 de Agosto, 2024",
            "caption": "Un momento más de nuestra historia ♥"
      },
      {
            "src": "assets/photos/album-63.jpg",
            "date": "18 de Agosto, 2024",
            "caption": "Un momento más de nuestra historia ♥"
      },
      {
            "src": "assets/photos/album-64.jpg",
            "date": "19 de Agosto, 2024",
            "caption": "Un momento más de nuestra historia ♥"
      },
      {
            "src": "assets/photos/album-65.jpg",
            "date": "19 de Agosto, 2024",
            "caption": "Un momento más de nuestra historia ♥"
      },
      {
            "src": "assets/videos/video-03.mp4",
            "type": "video",
            "date": "20 de Agosto, 2024",
            "caption": "Un recuerdo en movimiento ♥"
      },
      {
            "src": "assets/photos/album-66.jpg",
            "date": "23 de Agosto, 2024",
            "caption": "Un momento más de nuestra historia ♥"
      },
      {
            "src": "assets/photos/album-67.jpg",
            "date": "23 de Agosto, 2024",
            "caption": "Un momento más de nuestra historia ♥"
      },
      {
            "src": "assets/photos/album-68.jpg",
            "date": "16 de Febrero, 2026",
            "caption": "Un momento más de nuestra historia ♥"
      },
      {
            "src": "assets/photos/album-69.jpg",
            "date": "18 de Febrero, 2026",
            "caption": "Un momento más de nuestra historia ♥"
      },
      {
            "src": "assets/photos/album-70.jpg",
            "date": "7 de Abril, 2026",
            "caption": "Un momento más de nuestra historia ♥"
      },
      {
            "src": "assets/photos/album-71.jpg",
            "date": "29 de Mayo, 2026",
            "caption": "Un momento más de nuestra historia ♥"
      },
      {
            "src": "assets/photos/album-72.jpg",
            "date": "6 de Junio, 2026",
            "caption": "Un momento más de nuestra historia ♥"
      },
      {
            "src": "assets/photos/album-73.jpg",
            "date": "12 de Julio, 2026",
            "caption": "Un momento más de nuestra historia ♥"
      },
      {
            "src": "assets/photos/album-33.jpg",
            "date": "Nuestro recuerdo",
            "caption": "Un momento más de nuestra historia ♥"
      },
      {
            "src": "assets/photos/album-34.jpg",
            "date": "Nuestro recuerdo",
            "caption": "Un momento más de nuestra historia ♥"
      },
      {
            "src": "assets/photos/album-35.jpg",
            "date": "Nuestro recuerdo",
            "caption": "Un momento más de nuestra historia ♥"
      }
],
    closingTitle: "Y esto recién empieza...",
    closingMessage:
      "Gracias por ser mi lugar favorito en el mundo. Te amo hoy y en cada aventura que nos espere.",
    closingSign: "Siempre juntos ♥"
  }
};
