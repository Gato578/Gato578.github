// Sincronizar las letras con la canción
var audio = document.querySelector("audio");
var lyrics = document.querySelector("#lyrics");

// Array de objetos que contiene cada línea y su tiempo de aparición en segundos
var lyricsData = [
  { text: "Tan buenos recuerdos de cuando gané", time: 32 },
  { text: "Con una pelota tu amor", time: 35 },
  { text: "Y el día que nos unimos", time: 40},
  { text: "En aquellas fiestas del Sol", time: 43},
  {text: "Toma mi mano", time: 47},
  { text: "Huye conmigo", time: 50},

  { text: "Vamos juntitos al mar", time:51},
  { text: "Si no nos aceptan", time: 55},
  { text:"Nos vamos, princesa", time: 57 },
  { text:"Allá donde no exista el mal", time: 100 },
  {text:"Como Luna mueves la marea", time:104 },
  {text:"Me atraes y me llevas", time:107 },
  {text:"Me arropas y me das tu calor", time: 109 },

  {text:"Me abriste las puertas de tu corazón", time: 113 },
  {text:"hoy quisiera decirte mi amor", time: 119},
  {text:"Que te quedes aquí y", time: 122},
  {text:"Nunca te apartes de mi, quiero vivir", time: 126 },
  {text:"Por siempre junto a ti", time: 131 },
  {text:"De los males huir", time: 134  },
  {text:"Hasta el fin", time: 137 },

  {text:"Toma mi mano que algún día",time: 154 },
  {text:"El Sol se va a ocultar",time: 157 },
  {text:"Ámame ahora",time: 202 },
  {text:"Paremos las horas",time: 203 },
  {text:"Surcando las olas del mar",time: 206 },

  {text:"Como Luna mueves la marea",time: 211 },
  {text:"Me atraes y me llevas",time: 215 },
  {text:"Me arropas y me das tu calor",time: 216 },
  {text:"Me abriste las puertas de tu corazón",time: 219 },
  {text:"Y hoy quisiera decirte mi amor",time: 225 },

  {text:"Que te quedes aquí",time: 228 },
  {text:"Nunca te apartes de mi quiero vivir",time: 231 },
  {text:"Por siempre junto a ti",time: 237 },
  {text:"De los males huir",time: 241 },
  {text:"Hasta el fin",time: 243 },

  {text:"Y en esta arena nicoyana",time: 316 },
  {text:"Sentados en la playa",time: 318 },
  {text:"Al fondo ya se oculta el Sol",time: 320 },
  {text:"Siento una flecha en mi corazón",time: 326 },
  {text:"Veo tu cara",time: 329 },

  {text:"Se quiebra mi voz",time: 232 },
  {text:"Abrazados frente al mar",time: 334 },
  {text:"No podría imaginar un mejor final",time: 339 },
  {text:"Que el mar oculte al Sol",time: 343 },
  {text:"Y se apague igual",time: 347 },
  {text: "Nuestro amor",time: 355 },

];

// Animar las letras
function updateLyrics() {
  var time = Math.floor(audio.currentTime);
  var currentLine = lyricsData.find(
    (line) => time >= line.time && time < line.time + 3
  );

  if (currentLine) {
    // Calcula la opacidad basada en el tiempo en la línea actual
    var fadeInDuration = 0.1; // Duración del efecto de aparición en segundos
    var opacity = Math.min(1, (time - currentLine.time) / fadeInDuration);

    // Aplica el efecto de aparición
    lyrics.style.opacity = opacity;
    lyrics.innerHTML = currentLine.text;
  } else {
    // Restablece la opacidad y el contenido si no hay una línea actual
    lyrics.style.opacity = 0;
    lyrics.innerHTML = "";
  }
}

setInterval(updateLyrics, 1000);

//funcion titulo
// Función para ocultar el título después de 216 segundos
function ocultarTitulo() {
  var titulo = document.querySelector(".titulo");
  titulo.style.animation =
    "fadeOut 3s ease-in-out forwards"; /* Duración y función de temporización de la desaparición */
  setTimeout(function () {
    titulo.style.display = "none";
  }, 3000); // Espera 3 segundos antes de ocultar completamente
}

// Llama a la función después de 216 segundos (216,000 milisegundos)
setTimeout(ocultarTitulo, 216000);