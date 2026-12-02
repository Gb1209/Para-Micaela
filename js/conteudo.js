/* =========================================================
   CONTEÚDO DO SITE
   ---------------------------------------------------------
   É AQUI que você muda os textos. Não precisa mexer em
   nenhum outro arquivo.

   Regras simples:
   - Troque só o que está entre as aspas "assim".
   - Mantenha as vírgulas no fim de cada linha.
   - Não apague as aspas.
   ========================================================= */

const CONTEUDO = {

  /* ---- NOME DELA (aparece na capa e no título) ---- */
  nome: "Micaela",

  /* ---- CAPA ---- */
  capa: {
    para: "Para",
    subtitulo: "Hice esto pensando en vos. Nada del otro mundo… pero es todo tuyo.",
    botao: "Abrir"
  },

  /* ---- NOSSA HISTÓRIA ----
     Cada item mostra um momento. Mantenha o formato. */
  historia: {
    etiqueta: "Capítulo 01",
    titulo: "Nuestra historia",
    subtitulo: "Tres momentos que explican por qué hice todo esto.",
    itens: [
      {
        quando: "Desde chicos",
        titulo: "La chica que yo miraba de lejos",
        texto: "Nos conocemos desde siempre. Durante años fuiste esa persona que aparecía y que yo miraba de reojo, sin animarme a nada. Linda, sí. Pero lejos."
      },
      {
        quando: "Cassino, RS",
        titulo: "La playa donde todo cambió",
        texto: "Ese viaje fue otra cosa. La playa, el viento, las caminatas, y esas charlas de madrugada en las que hablábamos de todo: de la vida, de lo que nos pasaba, de nada también. Ahí dejaste de ser \"la chica linda\" y pasaste a ser vos: la persona con la que quería seguir hablando."
      },
      {
        quando: "Ahora",
        titulo: "Y no paré más",
        texto: "Desde entonces encuentro excusas para escribirte. Un mensaje, un audio, cualquier cosa que me dé un poco más de vos."
      }
    ]
  },

  /* ---- LISTA: COISAS QUE VOCÊ GOSTA NELA ----
     Pode ter quantas quiser. Cada item tem um emoji,
     um título curto e o texto que abre ao tocar. */
  gostos: {
    etiqueta: "Capítulo 02",
    titulo: "Cosas que me gustan de vos",
    subtitulo: "Una lista incompleta, porque siempre aparece una más.",
    itens: [
      {
        emoji: "👀",
        titulo: "Tu mirada",
        texto: "Hay una forma en que me mirás que me desarma. Como si estuvieras leyendo algo que yo todavía no dije."
      },
      {
        emoji: "📸",
        titulo: "Cómo sacás fotos",
        texto: "No sé qué hacés, pero en tus fotos todo se ve mejor. Y como salís vos, ya empiezan con ventaja."
      },
      {
        emoji: "🗣️",
        titulo: "Cómo te expresás",
        texto: "La manera en que contás las cosas: con las manos, con pausas, con esa carita cuando algo no te cierra."
      },
      {
        emoji: "💬",
        titulo: "Tu forma de hablar",
        texto: "Podría escucharte hablar de cualquier cosa. En serio: de cualquier cosa."
      },
      {
        emoji: "🌎",
        titulo: "Tu acento",
        texto: "Ese acento que se te nota más cuando te emocionás. Me distrae, y me encanta que me distraiga."
      },
      {
        emoji: "🎙️",
        titulo: "Tu voz",
        texto: "No solo la de cuando cantás (aunque también). La de todos los días: la que me dice \"hola\" y me arregla la tarde."
      },
      {
        emoji: "✨",
        titulo: "Tus ojos",
        texto: "Tienen algo que hace que uno se quede mirando más de la cuenta. Y después no sabe dónde poner la cara."
      },
      {
        emoji: "😊",
        titulo: "Tu sonrisa",
        texto: "Esa que aparece antes de que digas algo gracioso, porque ya sabés que lo es. Y ahí ya me ganaste."
      }
    ]
  },

  /* ---- QUIZ: ESTO O AQUELLO ----
     Cada opção tem um "resposta": a mensagem que aparece
     quando ela toca nela. */
  quiz: {
    etiqueta: "Capítulo 03",
    titulo: "Esto o aquello",
    subtitulo: "No hay respuestas correctas. Solo quiero saber un poco más de vos.",
    perguntas: [
      {
        pergunta: "¿Un plan ideal para un martes cualquiera?",
        opcoes: [
          { texto: "Mate y charla hasta tarde", resposta: "Ese es exactamente el plan que me imagino con vos." },
          { texto: "Salir a caminar sin rumbo", resposta: "Caminar sin rumbo con vos ya tiene nombre: Cassino." }
        ]
      },
      {
        pergunta: "¿Cómo preferís que te hable?",
        opcoes: [
          { texto: "Audio largo", resposta: "Perfecto, porque tengo mil cosas para contarte." },
          { texto: "Mensaje de texto", resposta: "Entonces te escribo despacio, para que dure." }
        ]
      },
      {
        pergunta: "¿Madrugada o tarde?",
        opcoes: [
          { texto: "Madrugada", resposta: "Sabía. Ahí es cuando mejor hablamos." },
          { texto: "Tarde", resposta: "La tarde con vos también tiene su magia." }
        ]
      },
      {
        pergunta: "¿Playa o montaña?",
        opcoes: [
          { texto: "Playa", resposta: "Ya sabemos que la playa nos sienta bien." },
          { texto: "Montaña", resposta: "Frío, abrigo y vos. También peligroso." }
        ]
      },
      {
        pergunta: "¿Película o serie?",
        opcoes: [
          { texto: "Película", resposta: "Elijo la que vos quieras, aunque termine sin mirarla." },
          { texto: "Serie", resposta: "Una serie entera en un fin de semana. Acepto sin dudar." }
        ]
      },
      {
        pergunta: "¿Un abrazo largo o una mirada cómplice?",
        opcoes: [
          { texto: "Un abrazo largo", resposta: "De esos que ninguno de los dos suelta primero." },
          { texto: "Una mirada cómplice", resposta: "De esas que dicen todo sin decir nada." }
        ]
      }
    ]
  },

  /* ---- PERGUNTAS PARA ELA RESPONDER ----
     Ela responde no site e, no final, manda tudo pra você
     pelo WhatsApp (ou copia e cola). */
  perguntas: {
    etiqueta: "Capítulo 04",
    titulo: "Ahora te toca a vos",
    subtitulo: "Respondé lo que quieras. Cuando termines, me las podés mandar por WhatsApp.",
    itens: [
      { pergunta: "¿Qué es lo primero que te viene a la cabeza cuando pensás en Cassino?", dica: "La playa, el viento, algo que dije…" },
      { pergunta: "¿Cuál fue el momento en que te diste cuenta de que te gustaba hablarme?", dica: "Contame sin vergüenza…" },
      { pergunta: "¿Qué pensás cuando ves mi nombre en el celular?", dica: "Lo primero que se te venga." },
      { pergunta: "Si tuviéramos un día entero libres, ¿qué haríamos?", dica: "Desde lo más simple hasta lo más absurdo." },
      { pergunta: "¿Hay algo que querés preguntarme y nunca te animaste?", dica: "Ahora es el momento." },
      { pergunta: "Una canción que te haga acordar a nosotros", dica: "La que sea." }
    ],
    botao: "Mandarme todo por WhatsApp",
    botaoCopia: "Copiar respuestas",
    copiado: "Listo, se copió ✅",
    vazio: "Escribí al menos algo primero 🙈"
  },

  /* ---- CARTA ---- */
  carta: {
    etiqueta: "Capítulo 05",
    titulo: "Una carta",
    selo: "Abrir la carta",
    paragrafos: [
      "Si llegaste hasta acá, gracias. En serio.",
      "Nos conocemos desde chicos. Durante años fuiste esa persona que yo veía de lejos y pensaba \"qué linda es\". Nada más. Hasta Cassino.",
      "La playa, el viento, las caminatas sin rumbo, y esas charlas de madrugada en las que hablábamos de todo y ninguno de los dos quería cortar. Ahí me di cuenta de que no era solo la chica linda de siempre: eras vos. Y me gustaba hablar con vos más que con nadie.",
      "Desde entonces empecé a buscar excusas. Un mensaje, un audio, cualquier cosa. Y cada vez que contestás se me arregla el día, y ni te enterás.",
      "No te prometo nada enorme. Te prometo seguir teniendo ganas de saber de vos, de escucharte, de que me cuentes tus cosas.",
      "Y si algún día esto se vuelve una historia, quiero poder decir que empezó en una playa en Cassino y siguió con un sitio medio improvisado que hice para una gurisa que habla español.",
      "Cuidate. Y escribime cuando quieras: siempre voy a estar del otro lado."
    ]
  },

  /* ---- FINAL ---- */
  final: {
    titulo: "Fin (por ahora)",
    subtitulo: "Gracias por llegar hasta acá.",
    extra: "Ya sé, ya sé. Me quedé corto con la carta. Escribime y te digo el resto.",
    /* quantas vezes tocar no coração antes da mensagem secreta aparecer */
    toques: 4
  },

  /* ---- SAUDADE (última parte do site) ---- */
  saudade: {
    etiqueta: "Una última cosa",
    titulo: "Antes de que te vayas",
    paragrafos: [
      "Te voy a confesar algo: estos días te extrañé. Nada dramático. De esa forma tranquila en la que te acordás de alguien y te dan ganas de escribirle aunque no haya pasado nada.",
      "Me gusta tenerte cerca. Aunque sea por el celular, aunque sea a las dos de la mañana."
    ],
    pergunta: "¿Vos también me extrañás?",
    sim: "Sí, un poco",
    nao: "No",
    respostaTitulo: "Sabía 💗",
    respostaTexto: "Entonces estamos igual. Y ya tenemos excusa: en enero volvemos a Cassino. Guardate un día entero para mí.",
    provocacao: "Ese botón está roto 😌",
    /* quantas tentativas até aparecer a provocação */
    fugasParaProvocar: 3
  },

  /* ---- WHATSAPP ----
     Número com código do país, SÓ NÚMEROS.
     Brasil: 55 + DDD + número  ->  "5551999999999"
     Uruguai: 598 + número     ->  "59891234567"
     Se deixar vazio (""), o botão vira "copiar respostas". */
  whatsapp: "59899153332",

  /* Nome que aparece no cabeçalho da mensagem enviada */
  assinaturaMensagem: "Respuestas de Micaela 💌"
};
