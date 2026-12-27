// ============================================================================
// VANTAGE ENGLISH — CAMBRIDGE CELTA + LEXICAL APPROACH + 6-MONTH FLUENCY DATA
// ============================================================================
// Módulo ES puro (cero build step, 100% compatible con GitHub Pages y PWA).
// Contiene:
//   1. SIX_MONTH_ROADMAP (24 semanas enfocadas en hablar y entender inglés real)
//   2. CAMBRIDGE_CURRICULUM_LEVELS (12 unidades U1–U12, 24 subniveles .1/.2,
//      teoría MFP + CCQs + Lexical Chunks + Connected Speech + 60 ejercicios interactivos)
//   3. TIKTOK_REELS_DB (16 micro-reels estilo TikTok con Regla de 3 Reproducciones)
//   4. TIKTOK_CREATORS (6 creadores reales recomendados para oído y shadowing)
// ============================================================================

export const SIX_MONTH_ROADMAP = [
  {
    month: 1,
    weeks: 'Sem 1–4',
    cefr: 'A1–A2',
    title: 'Desbloqueo Oral y Cero Traducción Literal',
    speakingGoal: 'Presentarte, hablar de tu rutina, contar qué hiciste ayer y pedir favores sin traducir del español.',
    listeningGoal: 'Reconocer preguntas rápidas con Do/Does/Did y uniones básicas ("whaddya", "didja").',
    unitIds: ['u1', 'u2'],
    oralCheckpointPrompt: 'Roleplay Mes 1: Conoces a un colega nuevo en Zoom. Preséntate, pregúntale por su rutina y cuéntale 2 cosas que hiciste ayer.'
  },
  {
    month: 2,
    weeks: 'Sem 5–8',
    cefr: 'A2–B1',
    title: 'Preposiciones Reales y Experiencias de Vida',
    speakingGoal: 'Eliminar calcos ("depend of", "I work here since") y hablar de proyectos vigentes y pasados.',
    listeningGoal: 'Entender "for/since" en habla rápida y contracciones "I\'ve / we\'ve / didn\'t".',
    unitIds: ['u3', 'u4'],
    oralCheckpointPrompt: 'Roleplay Mes 2: Cuenta cuánto tiempo llevas en tu trabajo o ciudad, qué habilidades tienes ("good at") y de qué depende un proyecto actual.'
  },
  {
    month: 3,
    weeks: 'Sem 9–12',
    cefr: 'B1',
    title: 'Sonido Ejecutivo y Phrasal Verbs Diarios',
    speakingGoal: 'Reemplazar inglés robótico por tono amable (Could/Would/Might) y 12 phrasal verbs esenciales.',
    listeningGoal: 'Captar reducciones nativas como "gonna", "wanna", "couldja" y "put it off".',
    unitIds: ['u5', 'u6'],
    oralCheckpointPrompt: 'Roleplay Mes 3: Pide reprogramar una reunión con tacto y explica que necesitas resolver ("figure out") un bloqueo y dar seguimiento ("follow up").'
  },
  {
    month: 4,
    weeks: 'Sem 13–16',
    cefr: 'B2',
    title: 'Resolución de Problemas y Reportes Claros',
    speakingGoal: 'Plantear hipótesis ("If I were/had"), defender soluciones y presentar avances con voz pasiva.',
    listeningGoal: 'Seguir una actualización de proyecto de 60 segundos a velocidad nativa.',
    unitIds: ['u7', 'u8'],
    oralCheckpointPrompt: 'Roleplay Mes 4: Explica un problema ocurrido esta semana, qué fue resuelto ("was resolved") y qué harías distinto si tuvieras más tiempo.'
  },
  {
    month: 5,
    weeks: 'Sem 17–20',
    cefr: 'B2+',
    title: 'Fluidez de Argumento y Conectores Naturales',
    speakingGoal: 'Conectar ideas contrastantes ("Although", "Despite", "However") y narrar decisiones pasadas con impacto presente.',
    listeningGoal: 'Distinguir matices de contraste, énfasis y entonación en debates y podcasts cortos.',
    unitIds: ['u9', 'u10'],
    oralCheckpointPrompt: 'Roleplay Mes 5: Compara dos opciones para un proyecto usando "Although" y "Despite", y reflexiona con un condicional mixto sobre una decisión pasada.'
  },
  {
    month: 6,
    weeks: 'Sem 21–24',
    cefr: 'B2–C1',
    title: 'Persuasión, Humor y Diplomacia Nativa',
    speakingGoal: 'Discrepar con elegancia, usar énfasis ("Not only...") y sostener conversaciones reales de 10+ minutos.',
    listeningGoal: 'Leer entre líneas (understatement británico vs entusiasmo estadounidense) sin subtítulos.',
    unitIds: ['u11', 'u12'],
    oralCheckpointPrompt: 'Roleplay Final Mes 6 (Certificación Oral): Discrepa diplomáticamente con un director que quiere lanzar sin pruebas y propón una estrategia persuasiva usando "Not only did...".'
  }
];

export const CAMBRIDGE_CURRICULUM_LEVELS = [
  {
    id: 'L1',
    title: 'Nivel 1 · Foundations (Cambridge Starter)',
    cefr: 'A1–A2',
    units: [
      {
        id: 'u1',
        code: 'U1',
        month: 1,
        title: 'Auxiliares y Rutinas Reales',
        mode: 'Interpersonal',
        trap: 'sujeto_omitido',
        sublevels: [
          { id: 'u1.1', code: 'U1.1', title: 'Do / Does y sujeto obligatorio (MFP)' },
          { id: 'u1.2', code: 'U1.2', title: 'Preguntas rápidas y connected speech' }
        ],
        cambridgeTheory: {
          contextLeadIn: 'A: "Hey, do you work from home on Fridays?"\nB: "Yeah, I do! It\'s way quieter than the office."',
          contextAudioEn: "Hey, do you work from home on Fridays? Yeah, I do! It's way quieter than the office.",
          meaningEs: 'En inglés, los verbos de acción (work, live, speak, agree) NO pueden hacer preguntas solos ni usar "am/is/are". Necesitan un "ayudante" invisible en afirmativo que aparece en preguntas y negativos: DO / DOES. Además, TODA oración necesita un sujeto explícito ("It is raining", nunca "Is raining").',
          teacherScriptEs: 'Bienvenido a la Unidad 1, método Cambridge. Imagina que los verbos de acción en inglés son como un motor que necesita llave de encendido para preguntar: esa llave es Do o Does. Si el sujeto es he, she o it, usamos Does. Y recuerda la regla de oro para hispanohablantes: en inglés jamás dejamos el sujeto vacío; siempre di It is, nunca solo Is. Ahora responde estas dos preguntas rápidas para comprobar que quedó clarísimo.',
          ccqs: [
            {
              questionEs: 'En la frase "Do you live near here?", ¿estamos hablando de un evento de ayer o de un hábito/estado actual?',
              options: ['Un hecho o rutina actual', 'Una acción que terminó ayer'],
              correct: 0,
              feedbackEs: 'Exacto. Do/Does habla de rutinas, hechos y estados en el presente.'
            },
            {
              questionEs: 'Si en español decimos "Está lloviendo", ¿en inglés podemos omitir el sujeto y decir solo "Is raining"?',
              options: ['No, siempre se pone "It" ("It\'s raining")', 'Sí, igual que en español'],
              correct: 0,
              feedbackEs: '¡Bien! En inglés el sujeto nunca se omite: siempre usamos It, I, you, he, she, we o they.'
            }
          ],
          formFormula: '[Do / Does] + [Sujeto] + [Verbo BASE] + complemento?',
          l1Contrast: {
            wrong: 'Are you live here? / I am agree. / Is very important.',
            right: 'Do you live here? / I agree. / It is very important.',
            whyEs: 'En español "estoy de acuerdo" lleva "estar", pero en inglés "agree" ya es el verbo de acción. Nunca mezcles to be + agree.'
          },
          lexicalChunks: [
            { en: 'I totally agree with you.', es: 'Estoy totalmente de acuerdo contigo.', phoneticHint: '/aɪ ˈtoʊtəli əˈɡriː wɪð ju/' },
            { en: 'Do you work from home?', es: '¿Trabajas desde casa?', phoneticHint: '/dʒə wɜːrk frəm hoʊm/' },
            { en: "It's worth a try.", es: 'Vale la pena intentarlo.', phoneticHint: '/ɪts wɜːrθ ə traɪ/' },
            { en: 'How often do you...? ', es: '¿Qué tan seguido tú...?', phoneticHint: '/haʊ ˈɒfən dʒə/' }
          ],
          pronunciation: {
            connectedSpeechTitle: 'Unión nativa: "Do you" → "D\'ya / Dʒə"',
            writtenEn: 'Do you live near here?',
            spokenFastEn: 'D\'ya live near here? /dʒə lɪv nɪr hɪr/',
            ipaOrTipEs: 'Los nativos comprimen "Do you" en un sonido cortito tipo "dya" o "dyu". No separes cada palabra como robot.',
            drillSentenceEn: 'Do you work remotely on Fridays? I totally agree it is quieter.'
          }
        },
        challenge: {
          q: '¿Cómo preguntas de forma natural si tu compañero vive cerca?',
          options: ['Are you live near here?', 'Do you live near here?', 'Live you near here?'],
          correct: 1,
          exp: 'Para verbos de acción en presente simple siempre usamos Do/Does.'
        },
        concept: {
          rule: 'Do / Does para acciones · Nunca omitas el sujeto ("It is...")',
          wrong: 'I am agree / Is raining today.',
          right: 'I agree / It is raining today.',
          audio: 'Do you work remotely on Fridays? Yes, it is much quieter at home.'
        },
        practice: [
          {
            type: 'spot_error', skill: 'errorDetection',
            prompt: 'Toca la palabra sobrante o incorrecta en este calco del español:',
            tokens: ['I', 'am', 'agree', 'with', 'your', 'plan.'],
            wrongIndex: 1,
            choices: ['(quitar "am")', 'do', 'totally'],
            correctChoice: '(quitar "am")',
            hint1: '"Agree" ya es verbo de acción principal.',
            exp: 'Nunca uses "am/is/are" antes de "agree". Lo correcto es "I agree with your plan."'
          },
          {
            type: 'word_order', skill: 'grammar',
            promptEs: 'Arma la pregunta natural: "¿Ella habla inglés en las reuniones?"',
            targetEn: 'Does she speak English in meetings?',
            distractors: ['Is', 'speaks'],
            hint1: 'Empieza con el auxiliar de 3ra persona.',
            exp: 'Con "Does", el verbo "speak" vuelve a forma base sin -s.'
          },
          {
            type: 'listen_decode', skill: 'reading',
            audioEn: 'Do you usually grab coffee before work?',
            fastHint: 'Escucha cómo "Do you" se reduce a "D\'ya".',
            promptEs: 'Escucha a velocidad real: ¿qué preguntó exactamente?',
            options: [
              '¿Usualmente tomas café antes del trabajo?',
              '¿Puedes comprar café para la oficina?',
              '¿Vas a cerrar la cafetería hoy?'
            ],
            correct: 0,
            hint1: 'Presta atención a "grab coffee" y "before work".',
            exp: '"Grab coffee" es la forma más natural de decir "tomar / pasar por un café".'
          },
          {
            type: 'mcq', skill: 'grammar',
            prompt: 'Completa sin omitir sujeto: "_____ very helpful to practice out loud."',
            options: ['Is', 'It is', 'Are'],
            correct: 1,
            hint1: 'En inglés nunca omitimos el sujeto "It".',
            exp: 'Siempre "It is very helpful..." (o "It\'s very helpful...").'
          },
          {
            type: 'shadow_speak', skill: 'speaking',
            targetEn: 'I totally agree with you, it is much quieter at home.',
            translationEs: 'Estoy totalmente de acuerdo contigo, es mucho más tranquilo en casa.',
            connectedTipEs: 'Une "agree with" y di "it\'s" rápido sin marcar una vocal extra.',
            hint1: 'Escucha primero a 1.0x y luego repítelo con el mismo ritmo.'
          }
        ],
        production: 'Describe en 1 o 2 frases en inglés tu rutina de la mañana (puedes usar dictado por voz).'
      },
      {
        id: 'u2',
        code: 'U2',
        month: 1,
        title: 'Narrando el Pasado sin Tropiezos',
        mode: 'Interpretivo',
        trap: 'auxiliares_pasado',
        sublevels: [
          { id: 'u2.1', code: 'U2.1', title: 'Did + verbo base vs Pasado Continuo' },
          { id: 'u2.2', code: 'U2.2', title: 'Unión "Did you" → "Didja" y terminación -ed' }
        ],
        cambridgeTheory: {
          contextLeadIn: 'A: "Did you see the client\'s message?"\nB: "Not yet—I was driving when they called."',
          contextAudioEn: "Did you see the client's message? Not yet, I was driving when they called.",
          meaningEs: 'Cuando usas "DID" o "DIDN\'T", ese auxiliar ya absorbe todo el tiempo pasado; el verbo principal regresa a su forma base ("Did you GO?", nunca "Did you went?"). Para contar una historia con suspenso, combina una acción de fondo (was/were + -ing) con un evento que la interrumpe (pasado simple).',
          teacherScriptEs: 'En la Unidad 2 dominamos el pasado natural. Piensa en Did como una esponja que absorbe el pasado: una vez que dices Did o didn\'t, el verbo principal vuelve a su forma normal. Nunca dupliques el pasado. Y al contar historias reales, usa el fondo con was más ing y el corte rápido en pasado simple. Además, escucha cómo los nativos dicen Didja en lugar de Did you.',
          ccqs: [
            {
              questionEs: 'En "Did you go to the meeting?", ¿cuál palabra lleva la marca del pasado?',
              options: ['Solo "Did" (por eso "go" va en base)', 'Las dos palabras ("Did" y "went")'],
              correct: 0,
              feedbackEs: 'Correcto. "Did" carga el pasado; el verbo principal queda limpio.'
            },
            {
              questionEs: 'En "I was cooking when he called", ¿qué acción empezó primero?',
              options: ['Cocinar ("was cooking")', 'Llamar ("called")'],
              correct: 0,
              feedbackEs: '¡Exacto! "was cooking" estaba en progreso cuando la llamada la interrumpió.'
            }
          ],
          formFormula: '[Did / Didn\'t] + [Sujeto] + [Verbo BASE] | [was/were + V-ing] + when + [Past Simple]',
          l1Contrast: {
            wrong: 'Did you went? / I didn\'t saw him. / I talked when he was calling.',
            right: 'Did you go? / I didn\'t see him. / I was talking when he called.',
            whyEs: 'En español ambos verbos se conjugan en pasado, pero en inglés el auxiliar "did" reemplaza la conjugación del verbo.'
          },
          lexicalChunks: [
            { en: 'Did you get a chance to...?', es: '¿Tuviste oportunidad de...?', phoneticHint: '/ˈdɪdʒə ɡɛt ə tʃæns tə/' },
            { en: 'I was just about to...', es: 'Justo estaba a punto de...', phoneticHint: '/aɪ wəz dʒʌst əˈbaʊt tə/' },
            { en: 'It completely slipped my mind.', es: 'Se me pasó por completo.', phoneticHint: '/ɪt kəmˈpliːtli slɪpt maɪ maɪnd/' },
            { en: 'What happened was...', es: 'Lo que pasó fue...', phoneticHint: '/wʌt ˈhæpənd wəz/' }
          ],
          pronunciation: {
            connectedSpeechTitle: 'Asimilación: "Did you" → "Didja" /ˈdɪdʒə/',
            writtenEn: 'Did you see the update?',
            spokenFastEn: 'Didja see th\'update? /ˈdɪdʒə siː ði ˈʌpdeɪt/',
            ipaOrTipEs: 'La "d" final de "did" se fusiona con la "y" de "you" formando un sonido "j" suave ("didja").',
            drillSentenceEn: 'Did you get a chance to call? I was just about to message you.'
          }
        },
        challenge: {
          q: 'Elige la pregunta correcta en pasado:',
          options: ['Did you went to the meeting?', 'Did you go to the meeting?', 'Went you to the meeting?'],
          correct: 1,
          exp: 'Con "Did", el verbo principal vuelve siempre a su forma base ("go").'
        },
        concept: {
          rule: 'Did + verbo base · Past Continuous + Past Simple',
          wrong: 'Did you saw the email? / I talked when he was calling.',
          right: 'Did you see the email? / I was talking when he called.',
          audio: 'Did you see the update? I was reviewing the report when my manager called.'
        },
        practice: [
          {
            type: 'spot_error', skill: 'errorDetection',
            prompt: 'Toca la palabra que duplica el pasado por error:',
            tokens: ['Did', 'you', 'went', 'to', 'the', 'office', 'yesterday?'],
            wrongIndex: 2,
            choices: ['go', 'gone', 'going'],
            correctChoice: 'go',
            hint1: '"Did" ya indica pasado.',
            exp: 'Siempre "Did you go...?" nunca "Did you went...?".'
          },
          {
            type: 'word_order', skill: 'grammar',
            promptEs: 'Arma la frase: "Estaba revisando el correo cuando me llamaste."',
            targetEn: 'I was checking the email when you called',
            distractors: ['did', 'calling'],
            hint1: 'Empieza con la acción larga en progreso.',
            exp: '"was checking" (fondo) + "when you called" (interrupción).'
          },
          {
            type: 'listen_decode', skill: 'reading',
            audioEn: 'Did you get a chance to read my note?',
            fastHint: 'Escucha cómo "Did you" suena a "Didja".',
            promptEs: 'Escucha sin leer: ¿qué preguntó el hablante?',
            options: [
              '¿Tuviste oportunidad de leer mi nota?',
              '¿Quieres cambiar la fecha de mi nota?',
              '¿Olvidaste escribir mi nota ayer?'
            ],
            correct: 0,
            hint1: '"Get a chance" = tener oportunidad / tiempo.',
            exp: '"Did you get a chance to...?" es oro puro para seguimiento diario.'
          },
          {
            type: 'mcq', skill: 'grammar',
            prompt: '"She _____ dinner when the lights _____ out."',
            options: ['cooked / were going', 'was cooking / went', 'cooking / went'],
            correct: 1,
            hint1: 'Acción continua + evento súbito.',
            exp: 'Was cooking (larga) / went out (corte repentino).'
          },
          {
            type: 'shadow_speak', skill: 'speaking',
            targetEn: 'I was just about to call you when your message arrived.',
            translationEs: 'Justo estaba a punto de llamarte cuando llegó tu mensaje.',
            connectedTipEs: 'Di "just about to" de corrido reduciendo "to" a /tə/.',
            hint1: 'Repite imitando el ritmo en bloques.'
          }
        ],
        production: 'Cuenta en 1 o 2 frases en inglés algo inesperado que te pasó esta semana.'
      }
    ]
  },
  {
    id: 'L2',
    title: 'Nivel 2 · Practical Fluency (Cambridge Core)',
    cefr: 'B1',
    units: [
      {
        id: 'u3',
        code: 'U3',
        month: 2,
        title: 'Preposiciones y Colocaciones Clave',
        mode: 'Interpersonal',
        trap: 'preposiciones_calco',
        sublevels: [
          { id: 'u3.1', code: 'U3.1', title: 'Colocaciones fijas (depend on, good at)' },
          { id: 'u3.2', code: 'U3.2', title: 'Make vs Do y Ask a question sin calcos' }
        ],
        cambridgeTheory: {
          contextLeadIn: 'A: "Are we launching tomorrow?"\nB: "It depends on the final test—and Sarah is really good at catching bugs."',
          contextAudioEn: "Are we launching tomorrow? It depends on the final test, and Sarah is really good at catching bugs.",
          meaningEs: 'En el Enfoque Léxico (Cambridge / Michael Lewis), las preposiciones NO se traducen una por una desde el español; se aprenden pegadas como matrimonio fijo: depend ON, good AT, married TO, listen TO, think ABOUT. Traducir "of" cada vez que piensas "de" es el error #1 de los hispanohablantes.',
          teacherScriptEs: 'En la Unidad 3 vamos a eliminar el error más común del español al inglés: las preposiciones calco. No traduzcas "de" como "of". Memoriza la pareja completa como si fuera una sola palabra: depend on, good at, married to, listen to, ask a question. Cuando tu cerebro guarda la pareja junta, hablas mucho más rápido y sin dudar.',
          ccqs: [
            {
              questionEs: 'Si una frase tiene un verbo después de "good at" (ej. explicar), ¿qué forma lleva ese verbo?',
              options: ['Gerundio (-ing): "good at explaining"', 'Infinitivo ("good at to explain")'],
              correct: 0,
              feedbackEs: 'Exacto. Después de una preposición (at, on, about, for) siempre va -ing.'
            },
            {
              questionEs: '¿Cuál combinación es correcta en inglés nativo?',
              options: ['It depends on the budget', 'It depends of the budget'],
              correct: 0,
              feedbackEs: '¡Excelente! "Depend" siempre va casado con "ON".'
            }
          ],
          formFormula: '[Adjetivo/Verbo] + [Preposición FIJA] + [Sustantivo / V-ing]',
          l1Contrast: {
            wrong: 'Depend of / Married with / Good in / Make a question',
            right: 'Depend on / Married to / Good at / Ask a question',
            whyEs: 'Son colocaciones léxicas fijas: cambiar la preposición suena inmediatamente extranjero aunque el vocabulario sea bueno.'
          },
          lexicalChunks: [
            { en: 'It depends on the timeline.', es: 'Depende del cronograma.', phoneticHint: '/ɪt dɪˈpɛndz ɒn ðə ˈtaɪmlaɪn/' },
            { en: "She's really good at it.", es: 'Ella es muy buena en eso.', phoneticHint: '/ʃiːz ˈrɪəli ɡʊd æt ɪt/' },
            { en: 'Can I ask you a quick question?', es: '¿Puedo hacerte una pregunta rápida?', phoneticHint: '/kæn aɪ æsk ju ə kwɪk ˈkwɛstʃən/' },
            { en: 'Let me think about it.', es: 'Déjame pensarlo.', phoneticHint: '/lɛt mi θɪŋk əˈbaʊt ɪt/' }
          ],
          pronunciation: {
            connectedSpeechTitle: 'Enlace suave: "depends on" /dɪˈpɛndz_ɒn/ y "good at" /ɡʊd_æt/',
            writtenEn: 'It depends on the client.',
            spokenFastEn: 'It depend-zon the client',
            ipaOrTipEs: 'La "s" final de "depends" vibra como /z/ y se pega directo a la "o" de "on" sin pausa.',
            drillSentenceEn: 'It depends on the budget, so let us make a quick decision today.'
          }
        },
        challenge: {
          q: '¿Cómo dices "depende del clima" en inglés natural?',
          options: ['It depends of the weather.', 'It depends on the weather.', 'It depends in the weather.'],
          correct: 1,
          exp: 'En inglés siempre es "depend on".'
        },
        concept: {
          rule: 'Colocaciones fijas (evita calcos del español)',
          wrong: 'Depend of / Married with / Make a question',
          right: 'Depend on / Married to / Ask a question',
          audio: "It really depends on the timeline, so let's make a decision today."
        },
        practice: [
          {
            type: 'spot_error', skill: 'errorDetection',
            prompt: 'Toca la preposición equivocada (calco del español):',
            tokens: ['It', 'depends', 'of', 'the', 'final', 'budget.'],
            wrongIndex: 2,
            choices: ['on', 'in', 'to'],
            correctChoice: 'on',
            hint1: 'En español decimos "de", pero en inglés cambia.',
            exp: '"Depend ON" es una colocación fija e inseparable.'
          },
          {
            type: 'word_order', skill: 'vocabulary',
            promptEs: 'Arma: "Ella es muy buena explicando temas complejos."',
            targetEn: 'She is very good at explaining complex topics',
            distractors: ['in', 'explain'],
            hint1: 'Recuerda: good + preposición de 2 letras + gerundio.',
            exp: 'Good at + verbo-ing ("explaining").'
          },
          {
            type: 'listen_decode', skill: 'reading',
            audioEn: 'Can I ask you a quick question before we wrap up?',
            fastHint: '"wrap up" = cerrar / terminar la reunión.',
            promptEs: 'Escucha a velocidad nativa: ¿qué pidió?',
            options: [
              'Hacer una pregunta rápida antes de terminar',
              'Enviar un documento después de almorzar',
              'Cancelar la llamada de mañana'
            ],
            correct: 0,
            hint1: 'Escucha "ask you" y "wrap up".',
            exp: '"Ask a question" (nunca "make a question") + "wrap up" = finalizar.'
          },
          {
            type: 'mcq', skill: 'vocabulary',
            prompt: 'Colocación natural (make vs do): "We need to _____ a decision after we _____ some research."',
            options: ['do / make', 'make / do', 'make / make'],
            correct: 1,
            hint1: 'Decisiones -> make; investigación -> do.',
            exp: 'Siempre "make a decision" y "do research".'
          },
          {
            type: 'shadow_speak', skill: 'speaking',
            targetEn: 'It really depends on the timeline, so let us think about it.',
            translationEs: 'Realmente depende del cronograma, así que pensémoslo.',
            connectedTipEs: 'Une "depends-on" y "think-about-it" como una sola melodía.',
            hint1: 'Enfócate en que "depends on" fluya sin corte.'
          }
        ],
        production: 'Escribe o dicta 1 o 2 frases usando "depend on" o "good at" sobre tu trabajo.'
      },
      {
        id: 'u4',
        code: 'U4',
        month: 2,
        title: 'Experiencias y Duración (Present Perfect)',
        mode: 'Interpersonal',
        trap: 'present_perfect_duracion',
        sublevels: [
          { id: 'u4.1', code: 'U4.1', title: 'Present Perfect + FOR vs SINCE (Línea de tiempo)' },
          { id: 'u4.2', code: 'U4.2', title: 'Cuándo SÍ usar Past Simple (yesterday, last year)' }
        ],
        cambridgeTheory: {
          contextLeadIn: 'A: "How long have you worked here?"\nB: "I\'ve worked here since 2022—almost four years!"',
          contextAudioEn: "How long have you worked here? I've worked here since 2022, almost four years!",
          meaningEs: 'En español decimos "Vivo aquí desde 2022" en presente simple, pero en inglés si algo empezó en el pasado y SIGUE pasando hoy, creamos un puente con Present Perfect (have/has + participio). Usa FOR para la duración total ("for 3 years") y SINCE para la fecha de inicio ("since 2022"). Si el tiempo ya terminó ("yesterday", "last week"), usa Past Simple.',
          teacherScriptEs: 'Esta es una de las reglas más importantes de Cambridge para saltar a B1. En inglés, Present Perfect es un puente entre el pasado y hoy. Si empezaste a trabajar en 2022 y sigues ahí hoy, no digas I work here since 2022; di I have worked here since 2022. Usa For para el total de tiempo, y Since para el punto exacto donde empezó.',
          ccqs: [
            {
              questionEs: 'Si digo "I have lived here for 5 years", ¿todavía vivo aquí hoy?',
              options: ['Sí, el puente sigue abierto hasta hoy', 'No, ya me mudé hace tiempo'],
              correct: 0,
              feedbackEs: '¡Correcto! Present Perfect conecta el pasado con el presente.'
            },
            {
              questionEs: '¿Qué palabra usas antes de "yesterday" o "last month"?',
              options: ['Past Simple ("I saw it yesterday")', 'Present Perfect ("I have seen it yesterday")'],
              correct: 0,
              feedbackEs: 'Exacto. Una fecha cerrada mata el puente y obliga a usar Past Simple.'
            }
          ],
          formFormula: '[Sujeto] + [have / has] + [Participio] + [FOR duración / SINCE inicio]',
          l1Contrast: {
            wrong: 'I work here since 2021. / I have seen him yesterday.',
            right: 'I have worked here since 2021. / I saw him yesterday.',
            whyEs: 'No traduzcas el presente español cuando hay "desde hace". Usa "have/has + participio".'
          },
          lexicalChunks: [
            { en: 'How long have you been...?', es: '¿Cuánto tiempo llevas...?', phoneticHint: '/haʊ lɒŋ hæv jə bɪn/' },
            { en: "I've been meaning to...", es: 'He tenido la intención de...', phoneticHint: '/aɪv bɪn ˈmiːnɪŋ tə/' },
            { en: 'I have never tried that.', es: 'Nunca he probado eso.', phoneticHint: '/aɪ hæv ˈnɛvər traɪd ðæt/' },
            { en: 'So far, everything looks great.', es: 'Hasta ahora todo se ve genial.', phoneticHint: '/soʊ fɑːr ˈɛvriθɪŋ lʊks ɡreɪt/' }
          ],
          pronunciation: {
            connectedSpeechTitle: 'Contracción natural: "I have" → "I\'ve" /aɪv/ · "have been" → /həv bɪn/',
            writtenEn: 'I have worked here for three years.',
            spokenFastEn: 'I\'ve worked here f\'r three years',
            ipaOrTipEs: 'Los nativos casi nunca dicen "I have" completo en charla casual; usan "I\'ve" y suavizan "for" a "f\'r".',
            drillSentenceEn: "I've lived here for five years, and I visited New York last summer."
          }
        },
        challenge: {
          q: '¿Cómo dices "Vivo aquí desde hace 3 años" en inglés?',
          options: ['I live here since 3 years.', 'I have lived here for 3 years.', 'I am living here since 3 years.'],
          correct: 1,
          exp: 'Para acciones que empezaron en el pasado y siguen hoy, usa Present Perfect + for/since.'
        },
        concept: {
          rule: 'Present Perfect (aún vigente) + FOR (duración) / SINCE (inicio)',
          wrong: 'I work here since 2021.',
          right: 'I have worked here since 2021.',
          audio: 'I have worked here for three years, and I visited Seattle last summer.'
        },
        practice: [
          {
            type: 'spot_error', skill: 'errorDetection',
            prompt: 'Toca la palabra incorrecta en este uso de duración:',
            tokens: ['We', 'have', 'worked', 'together', 'since', 'five', 'years.'],
            wrongIndex: 4,
            choices: ['for', 'from', 'ago'],
            correctChoice: 'for',
            hint1: '"Five years" es duración total, no fecha de inicio.',
            exp: 'Usa "FOR" con duraciones (five years) y "SINCE" con puntos de inicio (2021).'
          },
          {
            type: 'word_order', skill: 'grammar',
            promptEs: 'Arma: "He trabajado aquí desde 2022."',
            targetEn: 'I have worked here since 2022',
            distractors: ['for', 'am'],
            hint1: 'Present Perfect + since + año.',
            exp: 'Acción que inició en 2022 y sigue activa hoy.'
          },
          {
            type: 'listen_decode', skill: 'reading',
            audioEn: "I've been meaning to call you since Monday.",
            fastHint: 'Pon atención a "I\'ve been meaning to".',
            promptEs: 'Escucha: ¿qué quiso decir exactamente?',
            options: [
              'He tenido la intención de llamarte desde el lunes.',
              'Prometí visitarte el próximo lunes.',
              'Estuve ocupado todo el lunes pasado.'
            ],
            correct: 0,
            hint1: '"Have been meaning to" = llevar tiempo queriendo hacer algo.',
            exp: 'Una frase súper natural para disculparse amablemente por tardar en escribir.'
          },
          {
            type: 'mcq', skill: 'grammar',
            prompt: 'Elige la opción correcta con "yesterday":',
            options: ['I have seen that movie yesterday.', 'I saw that movie yesterday.', 'I see that movie yesterday.'],
            correct: 1,
            hint1: '"Yesterday" es un tiempo cerrado.',
            exp: 'Tiempo terminado = Past Simple ("saw").'
          },
          {
            type: 'shadow_speak', skill: 'speaking',
            targetEn: "I've worked here for three years, and so far it's been great.",
            translationEs: 'He trabajado aquí por tres años, y hasta ahora ha sido genial.',
            connectedTipEs: 'Contrae "I\'ve" e "it\'s" con naturalidad.',
            hint1: 'Evita pronunciar "I have" separado.'
          }
        ],
        production: 'Cuenta en 2 frases algo que llevas haciendo un tiempo (Present Perfect) y cuándo empezaste (Past Simple).'
      },
      {
        id: 'u5',
        code: 'U5',
        month: 3,
        title: 'Modales y Tono Ejecutivo',
        mode: 'Presentacional',
        trap: 'orden_adjetivos',
        sublevels: [
          { id: 'u5.1', code: 'U5.1', title: 'Suavizadores: Could, Would you mind + -ing' },
          { id: 'u5.2', code: 'U5.2', title: 'Diplomacia laboral US/UK y reducciones' }
        ],
        cambridgeTheory: {
          contextLeadIn: 'A: "Would you mind taking a quick look at these slides?"\nB: "Not at all! I might have a couple of suggestions."',
          contextAudioEn: "Would you mind taking a quick look at these slides? Not at all! I might have a couple of suggestions.",
          meaningEs: 'En inglés profesional, traducir órdenes directas ("Send me the file", "I want you to check this") suena agresivo. Los modales suaves (Could, Would, Might) actúan como un amortiguador de cortesía que abre puertas y genera cooperación inmediata.',
          teacherScriptEs: 'En el Mes 3 subimos tu sonido al nivel ejecutivo. Un error silencioso de los hispanohablantes es ser demasiado directos sin querer, diciendo Send me o I want you to. En inglés nativo usamos suavizadores: Could you, Would you mind más verbo con ing, y You might want to. Eso te hace sonar seguro y diplomático al instante.',
          ccqs: [
            {
              questionEs: 'Después de "Would you mind...", ¿cómo va el siguiente verbo?',
              options: ['Con -ing ("sending", "checking")', 'Con "to" ("to send")'],
              correct: 0,
              feedbackEs: 'Exacto. "Would you mind + V-ing" siempre lleva gerundio.'
            },
            {
              questionEs: 'Si alguien te pregunta "Would you mind helping me?" y SÍ quieres ayudar, ¿respondes "Yes" o "Not at all"?',
              options: ['"Not at all!" (para nada me molesta)', '"Yes, I mind" (sí me molesta)'],
              correct: 0,
              feedbackEs: '¡Clave cultural! "Not at all / No problem" significa "con gusto te ayudo".'
            }
          ],
          formFormula: '[Could you] + [V base]? | [Would you mind] + [V-ing]? | [You might want to] + [V base]',
          l1Contrast: {
            wrong: 'Send me the file now. / Would you mind to send it?',
            right: 'Could you send me the file? / Would you mind sending it?',
            whyEs: 'Suaviza la petición y respeta la regla gramatical de gerundio tras "mind".'
          },
          lexicalChunks: [
            { en: 'Would you mind taking a quick look?', es: '¿Te importaría echarle un vistazo rápido?', phoneticHint: '/wʊdʒə maɪnd ˈteɪkɪŋ ə kwɪk lʊk/' },
            { en: 'Could we reschedule for Thursday?', es: '¿Podríamos reprogramar para el jueves?', phoneticHint: '/kʊd wi riːˈskɛdʒuːl fər ˈθɜːrzdeɪ/' },
            { en: 'You might want to double-check.', es: 'Quizá te convenga revisar dos veces.', phoneticHint: '/jə maɪt ˈwɒnə ˈdʌbəl tʃɛk/' },
            { en: 'That would work much better for me.', es: 'Eso me quedaría mucho mejor.', phoneticHint: '/ðæt wʊd wɜːrk mʌtʃ ˈbɛtər fər mi/' }
          ],
          pronunciation: {
            connectedSpeechTitle: 'Fusión ejecutiva: "Would you" → "Wouldja" /ˈwʊdʒə/ · "want to" → "wanna"',
            writtenEn: 'Would you mind sending the link?',
            spokenFastEn: 'Wouldja mind sending the link?',
            ipaOrTipEs: 'La "d" de "would" + "y" de "you" = sonido suave "dj" ("wouldja"). Practícalo y sonarás súper fluido.',
            drillSentenceEn: 'Would you mind taking a quick look? That would work much better for me.'
          }
        },
        challenge: {
          q: '¿Cómo suena más amable y profesional pedir un archivo?',
          options: ['Send me the file now.', 'Could you please send me the file when you have a moment?', 'You must send me the file.'],
          correct: 1,
          exp: '"Could you..." suaviza peticiones en contextos laborales.'
        },
        concept: {
          rule: 'Suavizadores ejecutivos: Could, Would, Might',
          wrong: 'I want you to check this.',
          right: 'Would you mind taking a quick look at this?',
          audio: 'Could we reschedule our call for Thursday? That would work much better for me.'
        },
        practice: [
          {
            type: 'spot_error', skill: 'grammar',
            prompt: 'Toca la palabra errónea después de "Would you mind":',
            tokens: ['Would', 'you', 'mind', 'to', 'send', 'the', 'link?'],
            wrongIndex: 3,
            choices: ['sending', 'send', 'sent'],
            correctChoice: 'sending',
            hint1: 'Tras "mind" no va "to + verbo", va gerundio.',
            exp: 'Elimina "to" y usa gerundio: "Would you mind sending the link?"'
          },
          {
            type: 'word_order', skill: 'vocabulary',
            promptEs: 'Arma: "¿Podríamos reprogramar nuestra llamada para el jueves?"',
            targetEn: 'Could we reschedule our call for Thursday?',
            distractors: ['must', 'in'],
            hint1: 'Empieza con el modal cortés "Could".',
            exp: 'Tono diplomático perfecto para clientes y jefes.'
          },
          {
            type: 'listen_decode', skill: 'reading',
            audioEn: 'You might want to double check those numbers before the call.',
            fastHint: '"double check" = verificar con cuidado.',
            promptEs: 'Escucha: ¿qué te sugiere tu colega?',
            options: [
              'Que quizá convenga revisar dos veces esos números',
              'Que borres esos números de la presentación',
              'Que dupliques el presupuesto de la llamada'
            ],
            correct: 0,
            hint1: '"You might want to..." = recomendación amable.',
            exp: 'Es la forma diplomática nativa de decir "Deberías revisar esto".'
          },
          {
            type: 'mcq', skill: 'vocabulary',
            prompt: '"You _____ want to double-check those numbers."',
            options: ['might', 'must to', 'can to'],
            correct: 0,
            hint1: 'Sugerencia diplomática (sin "to" tras el modal).',
            exp: '"You might want to..." es súper natural y respetuoso.'
          },
          {
            type: 'shadow_speak', skill: 'speaking',
            targetEn: 'Would you mind taking a quick look at this proposal?',
            translationEs: '¿Te importaría echarle un vistazo rápido a esta propuesta?',
            connectedTipEs: 'Di "Wouldja mind" fluido y acentúa "quick look".',
            hint1: 'Entonación ascendente suave al final de la pregunta.'
          }
        ],
        production: 'Escribe o dicta un mensaje breve y cortés pidiendo mover una reunión.'
      },
      {
        id: 'u6',
        code: 'U6',
        month: 3,
        title: 'Phrasal Verbs Esenciales',
        mode: 'Interpersonal',
        trap: 'falsos_amigos',
        sublevels: [
          { id: 'u6.1', code: 'U6.1', title: 'Phrasal verbs separables en el día a día' },
          { id: 'u6.2', code: 'U6.2', title: 'Entonación y ritmo nativo con partículas' }
        ],
        cambridgeTheory: {
          contextLeadIn: 'A: "We ran out of time—should we put off the demo?"\nB: "Yeah, let\'s figure out the bug first and follow up tomorrow."',
          contextAudioEn: "We ran out of time, should we put off the demo? Yeah, let's figure out the bug first and follow up tomorrow.",
          meaningEs: 'Los hablantes de español preferimos verbos largos de raíz latina ("postpone", "resolve", "continue"), pero en conversación real los nativos usan casi siempre Phrasal Verbs ("put off", "figure out", "keep on"). Dominar solo 15 phrasal verbs desbloquea más del 70% de la charla diaria.',
          teacherScriptEs: 'En la Unidad 6 tienes el secreto para sonar realmente nativo: los Phrasal Verbs. Mientras los libros te enseñan postpone o cancel, en la calle y en las empresas dicen put off y call off. La partícula —como out, off o up— cambia todo el sentido y lleva el acento de voz. Recuerda: con pronombres como "it", va en medio: figure it out.',
          ccqs: [
            {
              questionEs: '¿Cuál es el orden correcto cuando usas el pronombre "it" con "figure out"?',
              options: ['"Figure it out" (en medio)', '"Figure out it" (al final)'],
              correct: 0,
              feedbackEs: 'Exacto. Con pronombres (it, them, him), siempre van en medio del phrasal verb separable.'
            },
            {
              questionEs: 'Si dices "We ran out of coffee", ¿queda café todavía?',
              options: ['No, se acabó por completo', 'Sí, queda bastante'],
              correct: 0,
              feedbackEs: '¡Correcto! "Run out of" significa quedarse sin existencias de algo (tiempo, café, batería).'
            }
          ],
          formFormula: '[Verbo simple] + [Partícula acentuada] | [Verbo] + [it / them] + [Partícula]',
          l1Contrast: {
            wrong: 'Let\'s postpone it and resolve it later. / Figure out it.',
            right: 'Let\'s put it off and figure it out later.',
            whyEs: 'No es que "postpone" sea incorrecto, pero usar phrasal verbs te hace entender y sonar como nativo.'
          },
          lexicalChunks: [
            { en: "We'll figure it out.", es: 'Lo resolveremos.', phoneticHint: '/wiːl ˈfɪɡjər ɪt aʊt/' },
            { en: "I'll follow up tomorrow.", es: 'Daré seguimiento mañana.', phoneticHint: '/aɪl ˈfɒloʊ ʌp təˈmɒroʊ/' },
            { en: 'Let\'s put it off until Monday.', es: 'Pospongámoslo hasta el lunes.', phoneticHint: '/lɛts pʊt ɪt ɒf ənˈtɪl ˈmʌndeɪ/' },
            { en: 'We ran out of time.', es: 'Se nos acabó el tiempo.', phoneticHint: '/wi ræn aʊt əv taɪm/' }
          ],
          pronunciation: {
            connectedSpeechTitle: 'Enlace consonante + vocal: "figure it out" → "fi-gyu-ri-dout"',
            writtenEn: 'Let us figure it out together.',
            spokenFastEn: 'Let\'s fig-yur-i-dout together',
            ipaOrTipEs: 'Las partículas ("out", "up", "off") llevan fuerza y las consonantes se pegan a la siguiente vocal.',
            drillSentenceEn: "Don't worry, we'll figure it out and follow up tomorrow morning."
          }
        },
        challenge: {
          q: 'Si un colega dice "Let\'s figure it out", ¿qué propone?',
          options: ['Cancelarlo', 'Resolverlo juntos', 'Posponerlo'],
          correct: 1,
          exp: '"Figure out" significa encontrar la solución.'
        },
        concept: {
          rule: 'Los nativos prefieren Phrasal Verbs sobre verbos latinos',
          wrong: 'We need to postpone the meeting and resolve the issue.',
          right: 'We need to put off the meeting and figure out the issue.',
          audio: "Don't worry, we'll figure it out together and follow up tomorrow."
        },
        practice: [
          {
            type: 'spot_error', skill: 'grammar',
            prompt: 'Toca la palabra incorrecta en el orden de este phrasal verb:',
            tokens: ['Don\'t', 'worry,', 'we', 'will', 'figure', 'out', 'it.'],
            wrongIndex: 5,
            choices: ['it out', 'up', 'off'],
            correctChoice: 'it out',
            hint1: 'Con pronombres como "it", el pronombre va en medio.',
            exp: 'Siempre "figure it out" (no "figure out it").'
          },
          {
            type: 'word_order', skill: 'vocabulary',
            promptEs: 'Arma: "Se nos acabó el tiempo para la llamada."',
            targetEn: 'We ran out of time for the call',
            distractors: ['off', 'away'],
            hint1: 'Expresión fija: run/ran + out + of + sustantivo.',
            exp: '"Ran out of time" = nos quedamos sin tiempo.'
          },
          {
            type: 'listen_decode', skill: 'reading',
            audioEn: "We had to put off the launch until Monday to figure it out.",
            fastHint: '"put off" = posponer; "launch" = lanzamiento.',
            promptEs: 'Escucha: ¿qué tuvieron que hacer?',
            options: [
              'Posponer el lanzamiento hasta el lunes para resolverlo',
              'Cancelar el lanzamiento para siempre',
              'Adelantar el lanzamiento al viernes'
            ],
            correct: 0,
            hint1: 'Escucha "put off" y "figure it out".',
            exp: 'Dos phrasal verbs de oficina en una sola oración real.'
          },
          {
            type: 'mcq', skill: 'vocabulary',
            prompt: 'Reemplaza "postpone": "Let\'s _____ the call until Friday."',
            options: ['put off', 'turn down', 'run out'],
            correct: 0,
            hint1: 'Dos palabras, empieza con put.',
            exp: 'Put off = posponer.'
          },
          {
            type: 'shadow_speak', skill: 'speaking',
            targetEn: "Don't worry, we will figure it out and follow up tomorrow.",
            translationEs: 'No te preocupes, lo resolveremos y daremos seguimiento mañana.',
            connectedTipEs: 'Encadena "figure-it-out" sin pausas bruscas.',
            hint1: 'Sube ligeramente la energía en "out" y "up".'
          }
        ],
        production: 'Usa "figure out" o "follow up" en una frase realista sobre tu día.'
      }
    ]
  },
  {
    id: 'L3',
    title: 'Nivel 3 · Professional & Academic (B2)',
    cefr: 'B2',
    units: [
      {
        id: 'u7',
        code: 'U7',
        month: 4,
        title: 'Condicionales para Resolver Problemas',
        mode: 'Presentacional',
        trap: 'auxiliares_pasado',
        sublevels: [
          { id: 'u7.1', code: 'U7.1', title: '2nd Conditional (hipótesis presentes)' },
          { id: 'u7.2', code: 'U7.2', title: '3rd Conditional y contracción "would\'ve"' }
        ],
        cambridgeTheory: {
          contextLeadIn: 'A: "If I were you, I\'d negotiate the deadline."\nB: "True! If we had tested it earlier, we would\'ve caught that issue."',
          contextAudioEn: "If I were you, I'd negotiate the deadline. True! If we had tested it earlier, we would've caught that issue.",
          meaningEs: 'Los condicionales te permiten razonar, negociar y analizar causas. La regla de oro es simétrica: la cláusula con "IF" NUNCA lleva "would". Usa 2nd Conditional (If + pasado, would + base) para escenarios hipotéticos hoy, y 3rd Conditional (If + had + participio, would have + participio) para imaginar cómo habría cambiado el pasado.',
          teacherScriptEs: 'En la Unidad 7 entramos a nivel B2 sólido con los condicionales. Grábate una regla sagrada: jamás pongas would en la misma mitad de la oración que If. Si imaginas una situación diferente ahora, usa pasado simple en el If y would en el resultado. Si hablas del pasado que ya no se puede cambiar, usa If I had más participio, y would have más participio.',
          ccqs: [
            {
              questionEs: '¿Puedes decir "If I would have more time, I would travel"?',
              options: ['No, "would" nunca va en la cláusula de "If"', 'Sí, suena más formal'],
              correct: 0,
              feedbackEs: '¡Correcto! Se dice "If I had more time, I would travel."'
            },
            {
              questionEs: 'En "If we had tested earlier, we would have caught the bug", ¿lo probamos temprano o no?',
              options: ['No, fue un arrepentimiento del pasado', 'Sí, sí lo probamos temprano'],
              correct: 0,
              feedbackEs: 'Exacto. El 3er condicional siempre habla de un pasado opuesto a lo que ocurrió.'
            }
          ],
          formFormula: '2nd: If + [Past Simple], [would + BASE] | 3rd: If + [had + PP], [would have + PP]',
          l1Contrast: {
            wrong: 'If I would have time, I would go. / If I was you...',
            right: 'If I had time, I would go. / If I were you...',
            whyEs: 'Evita duplicar "would". Además, "If I were you" es la expresión fija universal para dar consejos.'
          },
          lexicalChunks: [
            { en: 'If I were in your shoes...', es: 'Si yo estuviera en tu lugar...', phoneticHint: '/ɪf aɪ wɜːr ɪn jər ʃuːz/' },
            { en: 'If we had known earlier...', es: 'Si hubiéramos sabido antes...', phoneticHint: '/ɪf wi hæd noʊn ˈɜːrliər/' },
            { en: 'That would have saved us hours.', es: 'Eso nos habría ahorrado horas.', phoneticHint: '/ðæt wʊdəv seɪvd əs ˈaʊərz/' },
            { en: 'What would you do if...?', es: '¿Qué harías tú si...?', phoneticHint: '/wʌt wʊdʒə du ɪf/' }
          ],
          pronunciation: {
            connectedSpeechTitle: 'Reducción obligatoria al oído: "would have" → "would\'ve / woulda"',
            writtenEn: 'We would have caught that bug.',
            spokenFastEn: 'We woulda caught that bug /wi ˈwʊdə kɔːt/',
            ipaOrTipEs: 'Los nativos comprimen "would have" en /ˈwʊdəv/ o /ˈwʊdə/. Por eso cuesta entenderlo si esperas oír "have" completo.',
            drillSentenceEn: 'If we had tested it earlier, we would have saved a lot of time.'
          }
        },
        challenge: {
          q: 'Hipótesis en el presente: "If I _____ you, I would negotiate."',
          options: ['am', 'were', 'would be'],
          correct: 1,
          exp: 'En el Second Conditional se usa "were" para hipótesis.'
        },
        concept: {
          rule: '2nd Conditional (hipótesis) vs 3rd Conditional (pasado irreal)',
          wrong: 'If I would have time, I would go.',
          right: 'If I had time, I would go.',
          audio: 'If we had tested the feature earlier, we would have caught that bug.'
        },
        practice: [
          {
            type: 'spot_error', skill: 'grammar',
            prompt: 'Toca la palabra prohibida dentro de la cláusula con "If":',
            tokens: ['If', 'we', 'would', 'have', 'more', 'time,', 'we', 'would', 'travel.'],
            wrongIndex: 2,
            choices: ['had', 'has', 'have'],
            correctChoice: 'had',
            hint1: 'La parte con "If" jamás lleva "would".',
            exp: 'Lo correcto es "If we had more time, we would travel."'
          },
          {
            type: 'word_order', skill: 'grammar',
            promptEs: 'Arma: "Si yo fuera tú, hablaría con el cliente."',
            targetEn: 'If I were you I would talk to the client',
            distractors: ['am', 'with'],
            hint1: 'Consejo fijo: If I were you...',
            exp: 'Recuerda también: "talk TO the client" (no "with").'
          },
          {
            type: 'listen_decode', skill: 'reading',
            audioEn: 'If he had called earlier, I would have helped him right away.',
            fastHint: 'Escucha cómo "would have" se reduce a "would\'ve".',
            promptEs: 'Escucha: ¿qué ocurrió realmente?',
            options: [
              'Él no llamó temprano, así que no pudo ayudarlo',
              'Él llamó temprano y ya quedó resuelto',
              'Él llamará mañana para pedir ayuda'
            ],
            correct: 0,
            hint1: 'Es 3er condicional: imagina un pasado opuesto.',
            exp: '"Right away" = de inmediato.'
          },
          {
            type: 'mcq', skill: 'grammar',
            prompt: '"If we _____ the budget, we would expand the team."',
            options: ['have', 'had', 'would have'],
            correct: 1,
            hint1: '2nd Conditional: If + pasado simple.',
            exp: 'Had + would expand.'
          },
          {
            type: 'shadow_speak', skill: 'speaking',
            targetEn: 'If we had tested earlier, we would have caught that bug.',
            translationEs: 'Si hubiéramos probado antes, habríamos detectado ese fallo.',
            connectedTipEs: 'Di "would\'ve" rápido como una sola sílaba débil pegada a "we".',
            hint1: 'Enfócate en la fluidez rítmica.'
          }
        ],
        production: 'Escribe o dicta una hipótesis profesional usando "If I had more time...".'
      },
      {
        id: 'u8',
        code: 'U8',
        month: 4,
        title: 'Voz Pasiva y Presentaciones',
        mode: 'Presentacional',
        trap: 'orden_adjetivos',
        sublevels: [
          { id: 'u8.1', code: 'U8.1', title: 'Pasiva simple y perfecta para reportes' },
          { id: 'u8.2', code: 'U8.2', title: 'Frases de transición en reuniones' }
        ],
        cambridgeTheory: {
          contextLeadIn: 'A: "What\'s the status of the report?"\nB: "It has been approved and will be sent out this afternoon."',
          contextAudioEn: "What's the status of the report? It has been approved and will be sent out this afternoon.",
          meaningEs: 'La voz pasiva pone el foco en el RESULTADO o el OBJETO en lugar de quién hizo la acción. Es esencial en informes técnicos, correos corporativos y presentaciones cuando no importa (o no quieres culpar a) la persona exacta.',
          teacherScriptEs: 'En la Unidad 8 aprendes a sonar objetivo y ejecutivo con la voz pasiva. Fórmula universal: verbo To Be en el tiempo que necesites, más el participio pasado. Si pasó ayer, was resolved. Si acaba de pasar y importa ahora, has been approved. Es la estructura favorita de los reportes internacionales.',
          ccqs: [
            {
              questionEs: 'En "The issue was resolved last night", ¿saber quién lo resolvió es obligatorio?',
              options: ['No, lo importante es el resultado', 'Sí, siempre se debe poner la persona'],
              correct: 0,
              feedbackEs: 'Exacto. La pasiva brilla cuando el foco está en el resultado.'
            },
            {
              questionEs: '¿Es correcto decir "The update released yesterday" si la actualización no se lanzó sola?',
              options: ['No, falta "was": "was released"', 'Sí, suena igual'],
              correct: 0,
              feedbackEs: 'Correcto. Un objeto que recibe la acción necesita "to be + participio".'
            }
          ],
          formFormula: '[Objeto] + [am/is/are | was/were | has been | will be] + [Participio]',
          l1Contrast: {
            wrong: 'The report approved yesterday. / English speaks everywhere.',
            right: 'The report was approved yesterday. / English is spoken everywhere.',
            whyEs: 'En español usamos "se habla / se aprobó", pero en inglés no existe ese "se": usamos voz pasiva.'
          },
          lexicalChunks: [
            { en: 'The issue has been resolved.', es: 'El problema ha sido resuelto.', phoneticHint: '/ði ˈɪʃuː hæz bɪn rɪˈzɒlvd/' },
            { en: 'It will be shared shortly.', es: 'Se compartirá en breve.', phoneticHint: '/ɪt wɪl bi ʃɛərd ˈʃɔːrtli/' },
            { en: 'As mentioned earlier...', es: 'Como se mencionó antes...', phoneticHint: '/æz ˈmɛnʃənd ˈɜːrliər/' },
            { en: 'It is expected to launch...', es: 'Se espera que se lance...', phoneticHint: '/ɪt ɪz ɪkˈspɛktɪd tə lɔːntʃ/' }
          ],
          pronunciation: {
            connectedSpeechTitle: 'Ritmo de "has been" → /həz bɪn/ y "-ed" final limpio (/t/ o /d/)',
            writtenEn: 'The report has been approved.',
            spokenFastEn: 'The report\'s been approved',
            ipaOrTipEs: 'En "approved" la "e" no suena como sílaba extra: se dice /əˈpruːvd/, no "a-pru-ved".',
            drillSentenceEn: 'The quarterly report has been approved and will be sent out today.'
          }
        },
        challenge: {
          q: 'Enfoque en el resultado: "The new app _____ by 10,000 users."',
          options: ['is using', 'is used', 'used'],
          correct: 1,
          exp: 'Voz pasiva: to be + participio pasado.'
        },
        concept: {
          rule: 'Usa voz pasiva para sonar objetivo en reportes',
          wrong: 'The update released yesterday.',
          right: 'The update was released yesterday.',
          audio: 'The quarterly report has been approved and will be shared this afternoon.'
        },
        practice: [
          {
            type: 'spot_error', skill: 'grammar',
            prompt: 'Toca la palabra incorrecta en este reporte pasivo:',
            tokens: ['The', 'server', 'issue', 'did', 'resolved', 'last', 'night.'],
            wrongIndex: 3,
            choices: ['was', 'has', 'is'],
            correctChoice: 'was',
            hint1: 'La voz pasiva usa verbo "to be", no "did".',
            exp: 'Siempre "was resolved" para un evento terminado en pasado.'
          },
          {
            type: 'word_order', skill: 'grammar',
            promptEs: 'Arma: "El informe ha sido aprobado hoy."',
            targetEn: 'The report has been approved today',
            distractors: ['was', 'approve'],
            hint1: 'Present Perfect Passive: has + been + participio.',
            exp: 'Excelente para actualizaciones de estado.'
          },
          {
            type: 'listen_decode', skill: 'reading',
            audioEn: 'As mentioned earlier, the update will be sent out shortly.',
            fastHint: '"shortly" = muy pronto / en breve.',
            promptEs: 'Escucha el anuncio de reunión: ¿qué informa?',
            options: [
              'Que la actualización se enviará muy pronto',
              'Que se canceló la actualización mencionada',
              'Que ya se envió la semana pasada'
            ],
            correct: 0,
            hint1: 'Escucha "will be sent out".',
            exp: '"Will be + participio" = futuro pasivo súper profesional.'
          },
          {
            type: 'mcq', skill: 'grammar',
            prompt: '"English _____ all over the world."',
            options: ['speaks', 'is spoken', 'is speaking'],
            correct: 1,
            hint1: '"Se habla inglés" = voz pasiva.',
            exp: 'Always "is spoken".'
          },
          {
            type: 'shadow_speak', skill: 'speaking',
            targetEn: 'The issue has been resolved and will be shared shortly.',
            translationEs: 'El problema ha sido resuelto y se compartirá en breve.',
            connectedTipEs: 'Cuida no agregar una vocal al final de "resolved" (/rɪˈzɒlvd/).',
            hint1: 'Imagina que le das el reporte a tu director.'
          }
        ],
        production: 'Redacta o dicta 1 o 2 frases estilo reporte de avance usando voz pasiva.'
      },
      {
        id: 'u9',
        code: 'U9',
        month: 5,
        title: 'Conectores y Fluidez Natural',
        mode: 'Interpretivo',
        trap: 'falsos_amigos',
        sublevels: [
          { id: 'u9.1', code: 'U9.1', title: 'Although vs Despite vs However' },
          { id: 'u9.2', code: 'U9.2', title: 'Cohesión ejecutiva y pausas estratégicas' }
        ],
        cambridgeTheory: {
          contextLeadIn: 'A: "Despite the tight deadline, we delivered on time!"\nB: "Nice! Although the client had doubts, they loved the result."',
          contextAudioEn: "Despite the tight deadline, we delivered on time! Nice! Although the client had doubts, they loved the result.",
          meaningEs: 'Los conectores de contraste dan fluidez de nivel B2/C1. La regla es mecánica y clarísima: ALTHOUGH va seguido de oración completa (sujeto + verbo). DESPITE va seguido de sustantivo o verbo-ing (NUNCA sujeto + verbo). HOWEVER inicia una frase nueva seguida de coma.',
          teacherScriptEs: 'En la Unidad 9 conectamos tus ideas como un hablante avanzado. Muchos dicen Despite it was late, pero eso es error de gramática. Regla sencilla: Although abre una oración completa con sujeto y verbo. Despite solo acepta un sustantivo o un verbo con ing, por ejemplo Despite the delay o Despite being tired. Y However va después de un punto y lleva coma.',
          ccqs: [
            {
              questionEs: '¿Cuál va seguido de sujeto + verbo ("it was raining")?',
              options: ['Although ("Although it was raining")', 'Despite ("Despite it was raining")'],
              correct: 0,
              feedbackEs: 'Exacto. Although + cláusula completa.'
            },
            {
              questionEs: '¿Qué pones después de "Despite"?',
              options: ['Sustantivo o verbo -ing ("Despite the rain / being tired")', 'Una oración con sujeto + verbo'],
              correct: 0,
              feedbackEs: '¡Impecable! Despite + sustantivo o gerundio.'
            }
          ],
          formFormula: 'Although + [S + V] | Despite + [Sustantivo / V-ing] | ... . However, [S + V]',
          l1Contrast: {
            wrong: 'Despite it was late, we finished. / Although the delay...',
            right: 'Although it was late, we finished. / Despite the delay...',
            whyEs: 'En español "a pesar de que" permite verbo, pero en inglés "despite" exige sustantivo o -ing.'
          },
          lexicalChunks: [
            { en: 'Despite the tight deadline...', es: 'A pesar de la fecha límite ajustada...', phoneticHint: '/dɪˈspaɪt ðə taɪt ˈdɛdlaɪn/' },
            { en: 'Even though it was tough...', es: 'Aunque fue difícil...', phoneticHint: '/ˈiːvən ðoʊ ɪt wəz tʌf/' },
            { en: 'However, we should keep in mind...', es: 'Sin embargo, debemos tener en cuenta...', phoneticHint: '/haʊˈɛvər wi ʃʊd kiːp ɪn maɪnd/' },
            { en: 'On the other hand...', es: 'Por otro lado...', phoneticHint: '/ɒn ði ˈʌðər hænd/' }
          ],
          pronunciation: {
            connectedSpeechTitle: 'Acento y pausa: "However, [pausa corta] ..." · "Even though" /ˈiːvən ðoʊ/',
            writtenEn: 'Although it was late, we finished on time.',
            spokenFastEn: 'Although it was late, [beat] we finished on time',
            ipaOrTipEs: 'Los buenos oradores hacen una micro-pausa justo después de la cláusula de contraste para que el argumento impacte.',
            drillSentenceEn: 'Despite the delay, we delivered on time. However, we should review the plan.'
          }
        },
        challenge: {
          q: 'Conector de contraste + sustantivo: "_____ the rain, we went out."',
          options: ['Although', 'Despite', 'However'],
          correct: 1,
          exp: '"Despite" va seguido de sustantivo o gerundio.'
        },
        concept: {
          rule: 'Although + oración completa · Despite + sustantivo/gerundio',
          wrong: 'Despite it was late, we finished.',
          right: 'Although it was late, we finished. / Despite the delay, we finished.',
          audio: 'Although the deadline was tight, we delivered on time. Moreover, the client loved it.'
        },
        practice: [
          {
            type: 'spot_error', skill: 'grammar',
            prompt: 'Toca el conector equivocado antes de la oración completa:',
            tokens: ['Despite', 'it', 'was', 'late,', 'we', 'finished', 'everything.'],
            wrongIndex: 0,
            choices: ['Although', 'However', 'Because'],
            correctChoice: 'Although',
            hint1: '"it was late" tiene sujeto + verbo.',
            exp: 'Con sujeto + verbo se usa "Although" (o "Even though").'
          },
          {
            type: 'word_order', skill: 'grammar',
            promptEs: 'Arma: "A pesar de estar cansada, ella brilló en la entrevista."',
            targetEn: 'Despite being tired she nailed the interview',
            distractors: ['Although', 'of'],
            hint1: 'Recuerda: "Despite" NUNCA lleva "of".',
            exp: 'Despite + -ing ("being tired"). "Nail" = hacerlo increíble.'
          },
          {
            type: 'listen_decode', skill: 'reading',
            audioEn: 'Even though the meeting ran long, we made solid progress.',
            fastHint: '"ran long" = se extendió más de lo planeado.',
            promptEs: 'Escucha: ¿cuál es el mensaje principal?',
            options: [
              'Aunque la reunión se alargó, logramos un buen avance',
              'La reunión fue muy corta y no avanzamos',
              'Decidimos cancelar la reunión por falta de avance'
            ],
            correct: 0,
            hint1: '"Even though" = aunque (versión hablada muy común).',
            exp: '"Make solid progress" = avanzar con solidez.'
          },
          {
            type: 'mcq', skill: 'vocabulary',
            prompt: 'Para decir "Sin embargo," al iniciar una nueva oración:',
            options: ['Despite,', 'However,', 'Although,'],
            correct: 1,
            hint1: 'Conector formal seguido de coma.',
            exp: 'However, ...'
          },
          {
            type: 'shadow_speak', skill: 'speaking',
            targetEn: 'Despite the tight deadline, we delivered on time.',
            translationEs: 'A pesar del plazo ajustado, entregamos a tiempo.',
            connectedTipEs: 'Haz una pausa breve en la coma y resalta "on time".',
            hint1: 'Pronuncia "despite" con estrés en la segunda sílaba.'
          }
        ],
        production: 'Conecta dos ideas contrastantes sobre tu semana usando "Although" o "Despite".'
      },
      {
        id: 'u10',
        code: 'U10',
        month: 5,
        title: 'Condicionales Mixtos e Hipótesis',
        mode: 'Presentacional',
        trap: 'auxiliares_pasado',
        sublevels: [
          { id: 'u10.1', code: 'U10.1', title: 'Pasado irreal con impacto presente' },
          { id: 'u10.2', code: 'U10.2', title: 'Inversión formal ("Had I known...")' }
        ],
        cambridgeTheory: {
          contextLeadIn: 'A: "If I had started learning English earlier, I\'d be fluent now!"\nB: "True—and had I known about this method, I would\'ve saved years."',
          contextAudioEn: "If I had started learning English earlier, I'd be fluent now! True, and had I known about this method, I would've saved years.",
          meaningEs: 'El condicional mixto conecta una decisión del PASADO (If + had + participio) con una consecuencia que vive HOY (would + verbo base, ahora). Es la herramienta reina para reflexionar estratégicamente en entrevistas, coaching y liderazgo.',
          teacherScriptEs: 'En la Unidad 10 combinamos tiempos como los nativos de nivel C1. Cuando una decisión del pasado cambia tu realidad de hoy, mezclas el tercer condicional con el segundo: If I had studied earlier, I would be fluent now. Fíjate que al final NO decimos would have been, porque hablamos de ahora mismo. Y si quieres sonar brillante en un correo formal, cambia If I had known por Had I known.',
          ccqs: [
            {
              questionEs: 'En "If I had taken that job, I would live in Madrid now", ¿el resultado está en el pasado o en el presente?',
              options: ['En el presente ("now")', 'En el pasado'],
              correct: 0,
              feedbackEs: 'Exacto. Por eso usamos "would live" (no "would have lived").'
            },
            {
              questionEs: '¿Qué significa la forma ejecutiva "Had I known earlier..."?',
              options: ['"If I had known earlier..." (si hubiera sabido antes)', '"Because I knew earlier..."'],
              correct: 0,
              feedbackEs: '¡Nivel C1 desbloqueado! "Had I known" es elegante y muy respetado.'
            }
          ],
          formFormula: 'If + [had + PP (pasado)], [would + BASE (ahora)] | Formal: Had + S + PP, ...',
          l1Contrast: {
            wrong: 'If I took that job, I would live there now.',
            right: 'If I had taken that job, I would live there now.',
            whyEs: 'La condición ocurrió en el pasado, por eso exige "had + participio".'
          },
          lexicalChunks: [
            { en: 'Had I known earlier...', es: 'De haberlo sabido antes...', phoneticHint: '/hæd aɪ noʊn ˈɜːrliər/' },
            { en: 'I would be in a better spot now.', es: 'Estaría en una mejor posición ahora.', phoneticHint: '/aɪ wʊd bi ɪn ə ˈbɛtər spɒt naʊ/' },
            { en: 'Looking back on it...', es: 'Viéndolo en retrospectiva...', phoneticHint: '/ˈlʊkɪŋ bæk ɒn ɪt/' },
            { en: 'We would be leading the market.', es: 'Estaríamos liderando el mercado.', phoneticHint: '/wi wʊd bi ˈliːdɪŋ ðə ˈmɑːrkɪt/' }
          ],
          pronunciation: {
            connectedSpeechTitle: 'Ritmo C1: "If I\'d" /ɪf_aɪd/ y "I\'d be" /aɪd bi/',
            writtenEn: 'If I had known, I would be there right now.',
            spokenFastEn: 'If I\'d known, I\'d be there right now',
            ipaOrTipEs: 'Comprimir "had" y "would" en "\'d" te ayuda a mantener velocidad nativa sin trabarte.',
            drillSentenceEn: 'If we had invested earlier, we would be leading the market right now.'
          }
        },
        challenge: {
          q: 'Pasado que afecta el presente: "If I had studied medicine, I _____ a doctor now."',
          options: ['would have been', 'would be', 'am'],
          correct: 1,
          exp: 'Condicional mixto: If + Past Perfect, would + base (ahora).'
        },
        concept: {
          rule: 'Conecta decisiones pasadas con consecuencias presentes',
          wrong: 'If I took that job, I would live in Madrid now.',
          right: 'If I had taken that job, I would be living in Madrid now.',
          audio: 'If we had invested earlier, we would be leading the market right now.'
        },
        practice: [
          {
            type: 'spot_error', skill: 'grammar',
            prompt: 'Toca la parte incorrecta del resultado en el PRESENTE:',
            tokens: ['If', 'she', 'hadn\'t', 'missed', 'the', 'flight,', 'she', 'would', 'have', 'here', 'now.'],
            wrongIndex: 8,
            choices: ['be', 'been', 'was'],
            correctChoice: 'be',
            hint1: '"Now" indica presente → would + verbo base.',
            exp: '"She would be here now."'
          },
          {
            type: 'word_order', skill: 'grammar',
            promptEs: 'Arma: "De haberlo sabido antes, te habría dicho."',
            targetEn: 'Had I known earlier I would have told you',
            distractors: ['If', 'did'],
            hint1: 'Usa la inversión formal empezando con "Had".',
            exp: '"Had I known..." suena brillante en nivel ejecutivo.'
          },
          {
            type: 'listen_decode', skill: 'reading',
            audioEn: 'Looking back on it, if we had started earlier, we would be done by now.',
            fastHint: '"be done by now" = ya habríamos terminado.',
            promptEs: 'Escucha: ¿qué concluye el hablante?',
            options: [
              'Que si hubieran empezado antes, ya estarían terminados ahora',
              'Que terminarán justo a tiempo mañana',
              'Que no debieron empezar ese proyecto'
            ],
            correct: 0,
            hint1: 'Escucha "if we had started earlier" + "now".',
            exp: 'Ejemplo perfecto de reflexión estratégica.'
          },
          {
            type: 'mcq', skill: 'grammar',
            prompt: '"If we had invested earlier, we _____ leading the market today."',
            options: ['would be', 'would have been', 'will be'],
            correct: 0,
            hint1: '"Today" = consecuencia actual.',
            exp: 'Would be leading.'
          },
          {
            type: 'shadow_speak', skill: 'speaking',
            targetEn: 'If we had invested earlier, we would be leading the market now.',
            translationEs: 'Si hubiéramos invertido antes, estaríamos liderando el mercado ahora.',
            connectedTipEs: 'Mantén un tono reflexivo y firme en "leading the market".',
            hint1: 'Marca el contraste entre "earlier" y "now".'
          }
        ],
        production: 'Escribe o dicta una reflexión usando un condicional mixto sobre una decisión pasada.'
      }
    ]
  },
  {
    id: 'L4',
    title: 'Nivel 4 · Executive Nuance (C1)',
    cefr: 'C1',
    units: [
      {
        id: 'u11',
        code: 'U11',
        month: 6,
        title: 'Énfasis, Inversión y Persuasión',
        mode: 'Presentacional',
        trap: 'orden_adjetivos',
        sublevels: [
          { id: 'u11.1', code: 'U11.1', title: 'Inversión negativa (Not only did..., Rarely...)' },
          { id: 'u11.2', code: 'U11.2', title: 'Cleft sentences ("What matters most is...")' }
        ],
        cambridgeTheory: {
          contextLeadIn: 'A: "How did the launch go?"\nB: "Not only did we finish on time, but we also cut costs by 20%."',
          contextAudioEn: "How did the launch go? Not only did we finish on time, but we also cut costs by twenty percent.",
          meaningEs: 'En presentaciones clave y liderazgo, abrir con "Not only...", "Never..." o "Rarely..." invierte el orden a forma de pregunta (Auxiliar + Sujeto) para capturar la atención del público inmediatamente. También puedes enfocar tu idea con "What matters most is...".',
          teacherScriptEs: 'Bienvenido al último mes hacia tu fluidez ejecutiva. Para sonar persuasivo como un CEO o conferencista en inglés, usa dos herramientas: la inversión negativa —por ejemplo, Not only did we finish on time— donde después de Not only va auxiliar y sujeto como pregunta; y las frases de enfoque como What matters most is.',
          ccqs: [
            {
              questionEs: '¿Qué orden va justo después de "Not only" al inicio de la oración?',
              options: ['Orden de pregunta: auxiliar + sujeto ("did we finish")', 'Orden normal ("we finished")'],
              correct: 0,
              feedbackEs: 'Exacto. La inversión genera énfasis inmediato.'
            },
            {
              questionEs: '¿Se usa la inversión en cualquier charla informal de café?',
              options: ['No, se reserva para énfasis fuerte o presentaciones', 'Sí, en todas las frases'],
              correct: 0,
              feedbackEs: 'Correcto. Úsala estratégicamente cuando quieras destacar un logro o advertencia.'
            }
          ],
          formFormula: 'Not only + [did/have/do] + [S] + [V], but [S] also ... | What matters most is ...',
          l1Contrast: {
            wrong: 'Not only we finished on time... / Never I have seen...',
            right: 'Not only did we finish on time... / Never have I seen...',
            whyEs: 'En español el adverbio al inicio no cambia el orden del auxiliar; en inglés sí.'
          },
          lexicalChunks: [
            { en: 'Not only did it work, but...', es: 'No solo funcionó, sino que...', phoneticHint: '/nɒt ˈoʊnli dɪd ɪt wɜːrk/' },
            { en: 'What matters most is...', es: 'Lo que más importa es...', phoneticHint: '/wʌt ˈmætərz moʊst ɪz/' },
            { en: 'Rarely do I see...', es: 'Rara vez veo...', phoneticHint: '/ˈrɛərli du aɪ siː/' },
            { en: 'The bottom line is...', es: 'En conclusión / el punto clave es...', phoneticHint: '/ðə ˈbɒtəm laɪn ɪz/' }
          ],
          pronunciation: {
            connectedSpeechTitle: 'Énfasis retórico: fuerza en "NOT only" y subida antes de "but"',
            writtenEn: 'Not only did the strategy cut costs, it boosted retention.',
            spokenFastEn: 'NOT only did the strategy cut costs — [beat] it boosted retention.',
            ipaOrTipEs: 'Sube ligeramente el volumen en "NOT" y haz una pausa dramática antes de la segunda mitad.',
            drillSentenceEn: 'Not only did the strategy cut costs, but it also boosted user retention.'
          }
        },
        challenge: {
          q: 'Énfasis ejecutivo: "Not only _____ on time, but we also beat the target."',
          options: ['we finished', 'did we finish', 'finished we'],
          correct: 1,
          exp: 'Tras "Not only" al inicio, invertimos auxiliar + sujeto.'
        },
        concept: {
          rule: 'Inversión negativa para discursos de alto impacto',
          wrong: 'Never I have seen such great teamwork.',
          right: 'Never have I seen such great teamwork.',
          audio: 'Not only did the strategy cut costs, but it also boosted user retention.'
        },
        practice: [
          {
            type: 'spot_error', skill: 'grammar',
            prompt: 'Toca la palabra en orden incorrecto tras "Never":',
            tokens: ['Never', 'I', 'have', 'seen', 'such', 'great', 'teamwork.'],
            wrongIndex: 1,
            choices: ['have I', 'do I', 'had I'],
            correctChoice: 'have I',
            hint1: 'Adverbio negativo al inicio → invierte auxiliar + sujeto.',
            exp: '"Never have I seen..." es la estructura correcta.'
          },
          {
            type: 'word_order', skill: 'grammar',
            promptEs: 'Arma: "Lo que más importa es hablar claro."',
            targetEn: 'What matters most is speaking clearly',
            distractors: ['that', 'speak'],
            hint1: 'Cleft sentence con "What matters most is...".',
            exp: 'Foco ejecutivo directo y memorable.'
          },
          {
            type: 'listen_decode', skill: 'reading',
            audioEn: 'The bottom line is that consistency beats intensity every single time.',
            fastHint: '"The bottom line" = lo esencial / conclusión final.',
            promptEs: 'Escucha: ¿cuál es la conclusión?',
            options: [
              'Que la constancia siempre le gana a la intensidad',
              'Que solo estudiar 3 horas seguidas funciona',
              'Que es mejor descansar toda la semana'
            ],
            correct: 0,
            hint1: 'Escucha "consistency beats intensity".',
            exp: 'Una frase poderosa para cualquier cierre de presentación.'
          },
          {
            type: 'mcq', skill: 'grammar',
            prompt: '"Rarely _____ such a clear explanation."',
            options: ['I hear', 'do I hear', 'I do hear'],
            correct: 1,
            hint1: 'Inversión tras "Rarely".',
            exp: 'Rarely do I hear...'
          },
          {
            type: 'shadow_speak', skill: 'speaking',
            targetEn: 'Not only did it work, but it also saved us hours.',
            translationEs: 'No solo funcionó, sino que también nos ahorró horas.',
            connectedTipEs: 'Haz una pequeña pausa antes de "but it also".',
            hint1: 'Usa tono de cierre exitoso en una junta.'
          }
        ],
        production: 'Escribe o dicta una frase persuasiva usando "Not only..." o "What matters most is...".'
      },
      {
        id: 'u12',
        code: 'U12',
        month: 6,
        title: 'Pragmática, Humor y Registro Nativo',
        mode: 'Interpersonal',
        trap: 'pronunciacion_ritmo',
        sublevels: [
          { id: 'u12.1', code: 'U12.1', title: 'Discrepar con elegancia (Fair point, though...)' },
          { id: 'u12.2', code: 'U12.2', title: 'Understatement UK vs entusiasmo US' }
        ],
        cambridgeTheory: {
          contextLeadIn: 'A: "I think we should launch without testing."\nB: "I see where you\'re coming from, though we might want to weigh the risks first."',
          contextAudioEn: "I think we should launch without testing. I see where you're coming from, though we might want to weigh the risks first.",
          meaningEs: 'En inglés avanzado no solo importa QUÉ dices, sino CÓMO lees entre líneas. Los británicos suavizan las críticas con "understatement" ("That\'s quite interesting" = tengo dudas; "Not bad" = ¡me encantó!). En negocios globales, primero valida al otro ("Fair point") antes de discrepar ("though another angle is...").',
          teacherScriptEs: 'Llegaste a la Unidad 12: maestría pragmática. Aquí entiendes el idioma invisible entre nativos. Si alguien en EE.UU. dice Awesome, es normal. Si alguien en Reino Unido dice Not bad at all, en realidad le encantó. Y para discrepar sin chocar en reuniones internacionales, aplica la fórmula oro: valida primero con Fair point o I see where you\'re coming from, y luego añade tu alternativa con though.',
          ccqs: [
            {
              questionEs: 'Si un jefe británico responde "That\'s quite an interesting idea", ¿seguro la aprobará hoy?',
              options: ['No necesariamente; suele esconder dudas diplomáticas', 'Sí, le fascinó completamente'],
              correct: 0,
              feedbackEs: 'Exacto. Reconocer el "understatement" evita malentendidos culturales.'
            },
            {
              questionEs: '¿Qué paso va primero al discrepar en una junta en inglés?',
              options: ['Validar el punto del otro ("Fair point, though...")', 'Decir "You are wrong" directamente'],
              correct: 0,
              feedbackEs: '¡Impecable! Así mantienes autoridad y colaboración.'
            }
          ],
          formFormula: '[Validación: Fair point / I see where you\'re coming from] + [though] + [Alternativa]',
          l1Contrast: {
            wrong: 'No, your idea is wrong. / I am not agree with that.',
            right: "I see where you're coming from, though I'd suggest another angle.",
            whyEs: 'Suaviza la fricción cultural sin perder claridad ni firmeza profesional.'
          },
          lexicalChunks: [
            { en: "I see where you're coming from.", es: 'Entiendo de dónde viene tu punto.', phoneticHint: '/aɪ siː wɛər jər ˈkʌmɪŋ frɒm/' },
            { en: 'Fair point, though...', es: 'Buen punto, aunque...', phoneticHint: '/fɛər pɔɪnt ðoʊ/' },
            { en: "Let's weigh the risks first.", es: 'Evaluemos los riesgos primero.', phoneticHint: '/lɛts weɪ ðə rɪsks fɜːrst/' },
            { en: 'With all due respect...', es: 'Con todo respeto (firme)...', phoneticHint: '/wɪð ɔːl djuː rɪˈspɛkt/' }
          ],
          pronunciation: {
            connectedSpeechTitle: 'Entonación diplomática: suave y descendente en "Fair point" + pausa',
            writtenEn: 'Fair point, though another way to look at it is...',
            spokenFastEn: 'Fair point, [beat] though another way ta look at it is...',
            ipaOrTipEs: 'Evita pronunciar "though" con "th" española dura; vibra suave la lengua entre los dientes (/ðoʊ/).',
            drillSentenceEn: "I see where you're coming from, though we might want to weigh the risks first."
          }
        },
        challenge: {
          q: 'Si un británico dice "That\'s quite an interesting idea", en oficina suele significar:',
          options: ['Le encantó', 'Tiene dudas o no le convence del todo', 'Quiere implementarla ya'],
          correct: 1,
          exp: 'El "understatement" británico suaviza el desacuerdo.'
        },
        concept: {
          rule: 'Leer entre líneas: tono diplomático US vs UK',
          wrong: 'Your idea is bad.',
          right: "I see where you're coming from, though I wonder if we could explore another angle.",
          audio: "I see where you're coming from, though we might want to weigh the risks first."
        },
        practice: [
          {
            type: 'spot_error', skill: 'vocabulary',
            prompt: 'Toca la palabra incorrecta en esta frase diplomática:',
            tokens: ['I', 'see', 'where', 'you', 'are', 'going', 'from.'],
            wrongIndex: 5,
            choices: ['coming', 'running', 'living'],
            correctChoice: 'coming',
            hint1: 'Expresión fija: "I see where you\'re _____ from."',
            exp: 'Siempre "coming from" (= entiendo tu punto de vista).'
          },
          {
            type: 'word_order', skill: 'vocabulary',
            promptEs: 'Arma: "Buen punto, aunque deberíamos revisar los riesgos."',
            targetEn: 'Fair point though we should review the risks',
            distractors: ['wrong', 'must'],
            hint1: 'Empieza validando al otro.',
            exp: 'Fórmula elegante y firme para liderar reuniones.'
          },
          {
            type: 'listen_decode', skill: 'reading',
            audioEn: "Honestly, that's not bad at all, nicely done!",
            fastHint: 'Tono británico de elogio real.',
            promptEs: 'Escucha al gerente británico: ¿qué quiso decir?',
            options: [
              'Que hizo un trabajo excelente',
              'Que está bastante mal y debe rehacerlo',
              'Que no revisó todavía el archivo'
            ],
            correct: 0,
            hint1: '"Not bad at all" en UK = muy bien.',
            exp: 'Celebración genuina en estilo británico.'
          },
          {
            type: 'mcq', skill: 'vocabulary',
            prompt: 'Para discrepar con elegancia en una reunión:',
            options: ['You are wrong.', 'Fair point, though another way to look at it is...', 'No way.'],
            correct: 1,
            hint1: 'Valida primero, luego ofrece alternativa.',
            exp: '"Fair point, though..." es oro puro en reuniones.'
          },
          {
            type: 'shadow_speak', skill: 'speaking',
            targetEn: "I see where you're coming from, though I think we should wait.",
            translationEs: 'Entiendo tu punto, aunque creo que deberíamos esperar.',
            connectedTipEs: 'Suaviza la transición en "though" sin alzar la voz.',
            hint1: 'Practica sonar sereno, firme y empático.'
          }
        ],
        production: 'Responde diplomáticamente a un colega que propone lanzar un producto sin probarlo.'
      }
    ]
  }
];

// ============================================================================
// TIKTOK REAL LISTENING & SHADOWING LAB (16 MICRO-REELS + 6 CREADORES REALES)
// ============================================================================
export const TIKTOK_REELS_DB = [
  {
    id: 'tt1',
    category: 'Connected Speech',
    hookTitle: '⚡ Por qué no entiendes "Whaddya gonna do?"',
    creatorStyle: 'Estilo Connected Speech · 30s',
    audioEn: 'What are you going to do about it tonight?',
    writtenFormalEn: 'What are you going to do about it tonight?',
    soundsLikeEn: '"Whaddya gonna do \'bout it tonight?"',
    meaningEs: '¿Qué vas a hacer al respecto esta noche?',
    blindOptions: [
      '¿Qué vas a hacer al respecto esta noche?',
      '¿Dónde vas a cenar esta noche?',
      '¿Cuándo vas a comprar el boleto?'
    ],
    blindCorrect: 0,
    duetPromptEn: 'Hey, the client moved the meeting up! What are you going to do about it?',
    duetReplyEn: "I'm gonna update the slides right now and keep you posted.",
    funTipEs: 'En inglés real casi nadie pronuncia "going to" separado. Al oírlo, entrena tu oído para traducir "gonna" = futuro planeado.'
  },
  {
    id: 'tt2',
    category: 'Stop Saying X',
    hookTitle: '🛑 Deja de decir "I understand" todo el tiempo',
    creatorStyle: 'Estilo Stop Saying X · 25s',
    audioEn: 'Got it, that makes total sense to me.',
    writtenFormalEn: 'Got it, that makes total sense to me.',
    soundsLikeEn: '"Gadit! That makes total sense t\'me."',
    meaningEs: '¡Entendido! Tiene todo el sentido para mí.',
    blindOptions: [
      '¡Entendido! Tiene todo el sentido para mí.',
      'Lo olvidé, ¿puedes repetirlo mañana?',
      'No estoy seguro si entendí el precio.'
    ],
    blindCorrect: 0,
    duetPromptEn: 'So we test the app today and launch on Monday. Clear?',
    duetReplyEn: 'Got it, that makes total sense to me.',
    funTipEs: 'Cambiar "I understand" por "Got it", "Fair enough" o "Makes sense" te hace sonar 10x más natural al instante.'
  },
  {
    id: 'tt3',
    category: 'Connected Speech',
    hookTitle: '🍔 El clásico viral: "Jeet yet?" (¿Ya comiste?)',
    creatorStyle: 'Estilo Calle US · 20s',
    audioEn: 'Did you eat yet? No, did you?',
    writtenFormalEn: 'Did you eat yet? No, did you?',
    soundsLikeEn: '"Jeet yet? No, ju?"',
    meaningEs: '¿Ya comiste? No, ¿y tú?',
    blindOptions: [
      '¿Ya comiste? No, ¿y tú?',
      '¿Ya saliste? No, todavía.',
      '¿Me llamaste? No, ayer.'
    ],
    blindCorrect: 0,
    duetPromptEn: 'Hey! Did you eat yet?',
    duetReplyEn: "Not yet, I'm down to grab lunch right now.",
    funTipEs: '"Did you eat" fusiona d+y en /dʒ/ y se come la pausa → suena literalmente "Jeet yet?".'
  },
  {
    id: 'tt4',
    category: 'Slang & Trabajo',
    hookTitle: '💼 Qué significa "My plate is full" en reuniones',
    creatorStyle: 'Estilo Corporate English · 35s',
    audioEn: "I'd love to help, but my plate is completely full this week.",
    writtenFormalEn: "I would love to help, but my plate is completely full this week.",
    soundsLikeEn: '"I\'d love t\'help, but my plate\'s completely full this week."',
    meaningEs: 'Me encantaría ayudar, pero estoy hasta el tope de trabajo esta semana.',
    blindOptions: [
      'Me encantaría ayudar, pero no tengo tiempo esta semana.',
      'Gracias, ya terminé de almorzar en la oficina.',
      'Claro, te mando la propuesta mañana temprano.'
    ],
    blindCorrect: 0,
    duetPromptEn: 'Hey, could you take over this extra report by Friday?',
    duetReplyEn: "I'd love to help, but my plate is full this week.",
    funTipEs: 'Es la manera elegante y sin culpa de decir "no tengo espacio" en el trabajo.'
  },
  {
    id: 'tt5',
    category: 'Stop Saying X',
    hookTitle: '🛑 Cambia "I\'m sorry" por "My bad" (en cosas leves)',
    creatorStyle: 'Estilo Real Spoken · 20s',
    audioEn: 'Oh, my bad! I sent you the old version by mistake.',
    writtenFormalEn: 'Oh, my bad! I sent you the old version by mistake.',
    soundsLikeEn: '"Oh my bad! I sencha th\'old version by mistake."',
    meaningEs: '¡Uy, mala mía! Te mandé la versión vieja por error.',
    blindOptions: [
      '¡Mala mía! Te envié la versión vieja por error.',
      'Lo siento, perdí la computadora en el taxi.',
      '¡Buen trabajo con esa nueva versión!'
    ],
    blindCorrect: 0,
    duetPromptEn: 'Hey, I think this PDF is from last month.',
    duetReplyEn: 'Oh, my bad! Let me send you the right one right now.',
    funTipEs: '"My bad" es súper ligero y relajado para errores pequeños entre colegas o amigos.'
  },
  {
    id: 'tt6',
    category: 'Dueto Roleplay',
    hookTitle: '☕ Dueto en cafetería americana rápida',
    creatorStyle: 'Estilo Dueto POV · 35s',
    audioEn: 'Could I grab a medium iced latte to go, please?',
    writtenFormalEn: 'Could I get a medium iced latte to go, please?',
    soundsLikeEn: '"Could I grabba medium iced latte t\'go, please?"',
    meaningEs: '¿Me das un latte helado mediano para llevar, por favor?',
    blindOptions: [
      'Pedir un café helado mediano para llevar',
      'Pedir la cuenta en un restaurante elegante',
      'Preguntar dónde queda el baño'
    ],
    blindCorrect: 0,
    duetPromptEn: 'Hi there! What can I get started for you today?',
    duetReplyEn: 'Could I grab a medium iced latte to go, please?',
    funTipEs: 'En EE.UU. casi nunca dicen "I want a coffee"; usan "Can I get...?" o "Could I grab...?".'
  },
  {
    id: 'tt7',
    category: 'Connected Speech',
    hookTitle: '🎧 "Lemme" y "Gimme" en 15 segundos',
    creatorStyle: 'Estilo Pronunciation Hack · 20s',
    audioEn: 'Let me check that and give me two minutes.',
    writtenFormalEn: 'Let me check that and give me two minutes.',
    soundsLikeEn: '"Lemme check that an\' gimme two minutes."',
    meaningEs: 'Déjame revisar eso y dame dos minutos.',
    blindOptions: [
      'Déjame revisar eso y dame dos minutos.',
      'Escúchame ahora y termina en diez minutos.',
      'Llámame en dos horas cuando llegues.'
    ],
    blindCorrect: 0,
    duetPromptEn: 'Are the final numbers ready for the client?',
    duetReplyEn: 'Let me check that and give me two minutes.',
    funTipEs: 'Escuchar "lemme / gimme" es normal en todos lados (incluso en oficinas de EE.UU.).'
  },
  {
    id: 'tt8',
    category: 'Slang & Trabajo',
    hookTitle: '🚀 Qué es "Heads up" en Slack o WhatsApp',
    creatorStyle: 'Estilo Tech Workplace · 25s',
    audioEn: 'Just a quick heads up, the call starts ten minutes late.',
    writtenFormalEn: 'Just a quick heads up, the call starts ten minutes late.',
    soundsLikeEn: '"Just a quick hed-zup, the call starts ten minutes late."',
    meaningEs: 'Solo un aviso rápido: la llamada empieza diez minutos tarde.',
    blindOptions: [
      'Aviso preventivo: la llamada empieza 10 min tarde.',
      'La llamada se adelantó 10 minutos.',
      '¡Felicidades por dirigir la llamada!'
    ],
    blindCorrect: 0,
    duetPromptEn: 'Should we join the video call right now?',
    duetReplyEn: 'Quick heads up, it starts ten minutes late.',
    funTipEs: 'Una de las frases más útiles en equipos internacionales.'
  },
  {
    id: 'tt9',
    category: 'Stop Saying X',
    hookTitle: '🛑 Deja de decir "Very tired" → di "I\'m wiped out"',
    creatorStyle: 'Estilo Upgrade Vocab · 25s',
    audioEn: "After that long week, I'm completely wiped out.",
    writtenFormalEn: "After that long week, I am completely wiped out.",
    soundsLikeEn: '"After that long week, I\'m completely wip-dout."',
    meaningEs: 'Después de esa semana tan larga, estoy completamente agotado.',
    blindOptions: [
      'Después de esa semana, estoy completamente agotado.',
      'Después de esa semana, estoy súper emocionado.',
      'No dormí nada pero quiero salir a correr.'
    ],
    blindCorrect: 0,
    duetPromptEn: 'Hey, are you coming out tonight or staying home?',
    duetReplyEn: "To be honest, I'm completely wiped out.",
    funTipEs: 'Otras alternativas virales a "very tired": "exhausted", "beat" o "running on empty".'
  },
  {
    id: 'tt10',
    category: 'Dueto Roleplay',
    hookTitle: '✈️ Dueto en aeropuerto: pedir cambio de asiento',
    creatorStyle: 'Estilo Travel POV · 30s',
    audioEn: 'Is there any chance I could switch to a window seat?',
    writtenFormalEn: 'Is there any chance I could switch to a window seat?',
    soundsLikeEn: '"Iz there any chance I could switch t\'a window seat?"',
    meaningEs: '¿Habría posibilidad de cambiarme a un asiento de ventana?',
    blindOptions: [
      '¿Puedo cambiarme a un asiento de ventana?',
      '¿A qué hora sale el último vuelo?',
      '¿Dónde recojo mi maleta facturada?'
    ],
    blindCorrect: 0,
    duetPromptEn: 'Good morning! Here is your boarding pass, seat 18B.',
    duetReplyEn: 'Is there any chance I could switch to a window seat?',
    funTipEs: '"Is there any chance I could...?" abre casi cualquier puerta en hoteles y aeropuertos.'
  },
  {
    id: 'tt11',
    category: 'Connected Speech',
    hookTitle: '🇬🇧 "Cuppa" y "Innit" — truco rápido británico',
    creatorStyle: 'Estilo UK Street · 25s',
    audioEn: 'Fancy a cup of tea? It is pretty chilly today, isn\'t it?',
    writtenFormalEn: "Do you want a cup of tea? It is pretty chilly today, isn't it?",
    soundsLikeEn: '"Fancy a cuppa? Pretty chilly t\'day, innit?"',
    meaningEs: '¿Te apetece una taza de té? Hace bastante fresco hoy, ¿verdad?',
    blindOptions: [
      '¿Te apetece un té? Hace fresco hoy, ¿no?',
      '¿Quieres ir a correr bajo el sol hoy?',
      '¿Compraste café en la esquina esta mañana?'
    ],
    blindCorrect: 0,
    duetPromptEn: 'Fancy a quick cup of tea before the meeting?',
    duetReplyEn: "Sounds great, thanks! It's pretty chilly today.",
    funTipEs: 'En Reino Unido "Fancy...?" significa "¿Se te antoja...?" y "chilly" es fresco agradable/frío.'
  },
  {
    id: 'tt12',
    category: 'Slang & Trabajo',
    hookTitle: '⏱️ Qué significa "I\'ll keep you posted"',
    creatorStyle: 'Estilo Office Native · 20s',
    audioEn: "We're still waiting on approval, I'll keep you posted.",
    writtenFormalEn: "We are still waiting on approval, I will keep you posted.",
    soundsLikeEn: '"We\'re still waitin\' on approval, I\'ll keep ya posted."',
    meaningEs: 'Seguimos esperando aprobación, te mantendré al tanto.',
    blindOptions: [
      'Seguimos esperando aprobación, te mantendré al tanto.',
      'Ya nos aprobaron, así que vamos a celebrar.',
      'Publicaré la foto en redes sociales hoy.'
    ],
    blindCorrect: 0,
    duetPromptEn: 'Any news from the vendor yet?',
    duetReplyEn: "Still waiting, I'll keep you posted.",
    funTipEs: 'No tiene nada que ver con publicar en redes: en inglés real es "te aviso cualquier novedad".'
  },
  {
    id: 'tt13',
    category: 'Stop Saying X',
    hookTitle: '🛑 Cambia "I think yes" por "I guess so" / "Definitely"',
    creatorStyle: 'Estilo Anti-Spanglish · 25s',
    audioEn: "I think so! Actually, that works even better for us.",
    writtenFormalEn: "I think so! Actually, that works even better for us.",
    soundsLikeEn: '"I think so! Ac-shully, that works even better for us."',
    meaningEs: '¡Creo que sí! De hecho, eso nos funciona todavía mejor.',
    blindOptions: [
      '¡Creo que sí! De hecho, eso nos funciona mejor.',
      'Creo que no es posible hacerlo así.',
      'Actualmente trabajamos en otro proyecto.'
    ],
    blindCorrect: 0,
    duetPromptEn: 'Should we move the demo to Tuesday morning?',
    duetReplyEn: 'I think so, that works even better for us.',
    funTipEs: 'Jamás digas "I think yes" ni "I think no". Siempre es "I think so" / "I don\'t think so".'
  },
  {
    id: 'tt14',
    category: 'Connected Speech',
    hookTitle: '🔥 Por qué "Could have" suena igual a "Coulda"',
    creatorStyle: 'Estilo Fast Listening · 25s',
    audioEn: 'You could have told me earlier, we would have fixed it!',
    writtenFormalEn: 'You could have told me earlier, we would have fixed it!',
    soundsLikeEn: '"Ya coulda told me earlier, we woulda fixed it!"',
    meaningEs: '¡Me lo pudiste haber dicho antes, lo habríamos arreglado!',
    blindOptions: [
      'Me lo pudiste decir antes y lo habríamos arreglado.',
      'No creo que sea necesario arreglarlo hoy.',
      'Gracias por avisarme con tanta anticipación.'
    ],
    blindCorrect: 0,
    duetPromptEn: 'Sorry, the app has been acting weird since yesterday.',
    duetReplyEn: 'You could have told me earlier, we would have fixed it!',
    funTipEs: 'Entrenar "coulda / woulda / shoulda" dispara tu comprensión de series y TikTok al 200%.'
  },
  {
    id: 'tt15',
    category: 'Dueto Roleplay',
    hookTitle: '🤝 Dueto: Small Talk de 10 segundos antes de una llamada',
    creatorStyle: 'Estilo Dueto Zoom · 30s',
    audioEn: "Can't complain! Just been a busy week so far. How about you?",
    writtenFormalEn: "I cannot complain! It has just been a busy week so far. How about you?",
    soundsLikeEn: '"Can\'t complain! Just been a busy week so far. How \'bout you?"',
    meaningEs: '¡No me puedo quejar! Solo ha sido una semana ocupada. ¿Y tú?',
    blindOptions: [
      'Sin quejas, semana ocupada. ¿Y tú qué tal?',
      'Estoy muy molesto con los retrasos de esta semana.',
      'Hoy no trabajo porque estoy de vacaciones.'
    ],
    blindCorrect: 0,
    duetPromptEn: "Hey! Good to see you. How's your week going?",
    duetReplyEn: "Can't complain, just a busy week so far. How about you?",
    funTipEs: 'La respuesta más natural para romper el hielo al inicio de cualquier videollamada.'
  },
  {
    id: 'tt16',
    category: 'Slang & Trabajo',
    hookTitle: '🎯 Qué quiere decir "No-brainer" en negocios',
    creatorStyle: 'Estilo Idioms Virales · 20s',
    audioEn: 'With that price, upgrading right now is a total no-brainer.',
    writtenFormalEn: 'With that price, upgrading right now is a total no-brainer.',
    soundsLikeEn: '"With that price, upgradin\' right now is a total no-brainer."',
    meaningEs: 'Con ese precio, actualizar ahora es una decisión obvia y fácil.',
    blindOptions: [
      'Una decisión súper obvia y fácil de tomar',
      'Una idea terrible y muy arriesgada',
      'Algo muy complicado de entender'
    ],
    blindCorrect: 0,
    duetPromptEn: 'The annual plan is half the price of monthly. Should we switch?',
    duetReplyEn: "Yeah, honestly that's a total no-brainer.",
    funTipEs: 'Un modismo buenísimo para sonar confiado y natural en inglés.'
  }
];

export const TIKTOK_CREATORS = [
  {
    handle: '@englishteacherclaire',
    name: 'English Teacher Claire',
    specialty: 'Connected Speech & Reducciones',
    tip: 'Ideal para entender cómo se pegan las palabras ("whaddya", "gonna", "didja").',
    url: 'https://www.tiktok.com/@englishteacherclaire'
  },
  {
    handle: '@jforrestenglish',
    name: 'J. Forrest English',
    specialty: 'Inglés Real de Oficina y Vida Diaria',
    tip: 'Excelente para reemplazar frases de libro por modismos que sí usan los nativos.',
    url: 'https://www.tiktok.com/@jforrestenglish'
  },
  {
    handle: '@confident_english_kirsty',
    name: 'Kirsty · Shadowing',
    specialty: 'Shadowing y Ritmo Hablado',
    tip: 'Usa la Regla de las 3 Reproducciones: escucha, lee subtítulos y repite encima de su voz.',
    url: 'https://www.tiktok.com/@confident_english_kirsty'
  },
  {
    handle: '@etjenglish',
    name: 'ETJ English (UK)',
    specialty: 'Pronunciación Británica y Mecánica Vocal',
    tip: 'Te muestra exactamente dónde colocar la lengua y los labios para sonar natural.',
    url: 'https://www.tiktok.com/@etjenglish'
  },
  {
    handle: '@bbclearningenglish',
    name: 'BBC Learning English',
    specialty: 'Micro-clips de Noticias y Vocabulario',
    tip: 'Videos de 60 segundos con expresiones actuales, pronunciación clara y humor británico.',
    url: 'https://www.tiktok.com/@bbclearningenglish'
  },
  {
    handle: '@carolinakowanz',
    name: 'Carolina Kowanz',
    specialty: 'Pronunciación para Hispanohablantes',
    tip: 'Explicaciones claras en español e inglés sobre los sonidos que más nos cuestan.',
    url: 'https://www.tiktok.com/@carolinakowanz'
  }
];
