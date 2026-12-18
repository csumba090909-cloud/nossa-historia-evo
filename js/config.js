// ✏️ Edite somente este arquivo para personalizar o site.
const CONFIG = {
  nomes: ["Gabriel", "Renatta"],           // o primeiro nome assina as cartas
  frase: "Cada segundo com você vira memória.",

  // Formato AAAA-MM-DDTHH:MM. Ajuste o ANO e, se quiser, o horário.
  primeiroBeijo: "2026-06-10T00:00",
  namoro: "2026-06-17T00:00",

  fotoCapa: "./assets/fotos/foto-01.jpg",
  musica: "./assets/audio/musica.mp3",

  capitulos: [
    { foto: "./assets/fotos/foto-02.jpg", data: "10/06", titulo: "O primeiro beijo", legenda: "O mundo ficou em silêncio para a gente se ouvir." },
    { foto: "./assets/fotos/foto-03.jpg", data: "Um dia qualquer", titulo: "Risadas sem motivo", legenda: "Os dias comuns são os que mais quero repetir." },
    { foto: "./assets/fotos/foto-04.jpg", data: "Presente", titulo: "Cesta, abraço e sorriso", legenda: "O melhor presente continua sendo o seu sorriso." },
    { foto: "./assets/fotos/foto-05.jpg", data: "Passeio", titulo: "Na estrada", legenda: "Qualquer caminho serve, desde que seja ao seu lado." },
    { foto: "./assets/fotos/foto-06.jpg", data: "Passeio", titulo: "Lado a lado", legenda: "Com pressa ou com calma, eu escolho seguir junto." },
    { foto: "./assets/fotos/foto-07.jpg", data: "Selfie", titulo: "Nosso universo brilha", legenda: "Até o cenário combinou: com você, o meu universo brilha." }
  ],
  cliques: [
    { foto: "./assets/fotos/foto-08.jpg", data: "Detalhe", titulo: "Seu sorriso", legenda: "Meu lugar preferido de olhar." },
    { foto: "./assets/fotos/foto-09.jpg", data: "Detalhe", titulo: "Seu olhar", legenda: "Até num trajeto comum, você me faz desacelerar." },
    { foto: "./assets/fotos/foto-10.jpg", data: "Detalhe", titulo: "Seu estilo", legenda: "Cada detalhe seu tem personalidade, e eu amo todos." },
    { foto: "./assets/fotos/foto-11.jpg", data: "Espontânea", titulo: "Pausa para descansar", legenda: "Você no meu ombro, eu fazendo pose: dupla perfeita." },
    { foto: "./assets/fotos/foto-12.jpg", data: "Espontânea", titulo: "Bobeiras", legenda: "Com filtro ou sem filtro, eu sou feliz com você." },
    { foto: "./assets/fotos/foto-13.jpg", data: "Passeio", titulo: "Com o Freddy", legenda: "Com a turma e um urso gigante, tudo vira festa." }
  ],
  cartas: [
    { titulo: "Abra quando sentir saudade", texto: "Se você está lendo isto com saudade, saiba que ela mora aqui também. Fecha os olhos e lembra do nosso último abraço: ele continua valendo até o próximo." },
    { titulo: "Abra num dia difícil", texto: "Você não precisa dar conta de tudo hoje. Respira. Eu acredito em você até nas horas em que você esquece de acreditar, e estou do seu lado." },
    { titulo: "Abra no nosso mesversário", texto: "Mais um mês escolhendo você. O que começou com um beijo virou o meu jeito favorito de contar o tempo. Obrigado por cada dia, inclusive os bagunçados." },
    { titulo: "Abra quando quiser sorrir", texto: "Lembra da Babi, do guarda-chuva e do cano estourado? Sorri: a gente ainda vai ter muita história engraçada para contar." },
    { titulo: "Abra quando precisar de um abraço", texto: "Vem cá. Imagina o meu abraço mais apertado agora, e fica o tempo que precisar." },
    { titulo: "Abra antes de dormir", texto: "Hoje acabou, e você deu conta. Descansa tranquila: amanhã eu escolho você de novo." }
  ],
  frasesAmor: [
    "Com você, até o dia mais comum ganha cor.",
    "Eu não preciso de pressa: o meu lugar favorito é onde você está.",
    "Você é a minha calma e a minha alegria ao mesmo tempo.",
    "Amar você é a decisão mais fácil que eu já tomei.",
    "Se o amor tem endereço, o meu é o seu abraço.",
    "Todo dia eu escolho você de novo, e sempre com o mesmo sorriso.",
    "Você transformou o meu \"talvez\" em \"com certeza\".",
    "O melhor do meu dia é saber que você existe."
  ],
  frasesForca: [
    "Você é mais forte do que imagina. Respira e segue, um passo de cada vez.",
    "Dias difíceis passam, e você já superou todos os que apareceram até aqui.",
    "Não precisa ser perfeita. Precisa ser você, e isso já basta.",
    "Seus sonhos têm o tamanho certo: grandes. Continue.",
    "Descansar também é avançar. Cuide de você com carinho.",
    "Cada pequena conquista conta. Estou orgulhoso de você.",
    "Acredite no seu tempo: florescer não tem prazo.",
    "Se der medo, vá com medo mesmo. Eu estou torcendo por você daqui."
  ],
  promessas: [
    "Ouvir você de verdade, mesmo quando o assunto for difícil.",
    "Comemorar cada conquista sua como se fosse minha.",
    "Estar por perto nos dias bons e, principalmente, nos ruins.",
    "Continuar te surpreendendo com os pequenos detalhes.",
    "Fazer da nossa história a minha parte favorita da vida."
  ],
  // 🎵 Para cada música: titulo, artista e dedicatoria são exibidos.
  // capa/audio/link são opcionais. "busca" (opcional) é o texto usado na busca automática da capa/trecho. Sem eles, o site tenta buscar a capa e um trecho de 30s automaticamente.
  musicas: [
    { titulo: "Linha do Equador", artista: "Djavan", busca: "Linha do Equador Djavan", dedicatoria: "Porque o mundo é grande, mas o meu norte é você.", capa: "", audio: "", link: "" },
    { titulo: "Ma Meilleure Ennemie", artista: "Stromae & Pomme", dedicatoria: "Para lembrar que a gente é dupla até nas brigas bobas.", capa: "", audio: "", link: "" },
    { titulo: "She's My Collar", artista: "Gorillaz feat. Kali Uchis", dedicatoria: "Pelo seu jeito único, que nenhuma playlist explica.", capa: "", audio: "", link: "" },
    { titulo: "She", artista: "Tyler, The Creator · Goblin", busca: "She Goblin Tyler, The Creator", dedicatoria: "Porque toda vez que penso em você, essa música toca na minha cabeça.", capa: "", audio: "", link: "" },
    { titulo: "Lonely Day", artista: "System of a Down", dedicatoria: "Para os dias em que você precisar lembrar que não está sozinha.", capa: "", audio: "", link: "" }
  ],
  motivos: [
    "Porque você faz um dia comum parecer especial.",
    "Porque o seu riso desarma qualquer mau humor.",
    "Porque com você eu posso ser exatamente quem sou.",
    "Porque você lembra dos detalhes que eu nem percebi ter contado.",
    "Porque o seu abraço tem gosto de casa.",
    "Porque você me faz querer ser alguém melhor.",
    "Porque até o silêncio ao seu lado é bom.",
    "Porque você cuida de quem ama sem pedir nada em troca.",
    "Porque o seu sorriso de aparelho é o meu favorito do mundo."
  ],
  linhaDoTempo: [
    { data: "1º dia de aula", titulo: "Engenharia Elétrica", texto: "Primeiro olhar: o cabelo, o estilo, e eu já reparando demais." },
    { data: "O corredor", titulo: "A blusa", texto: "Você derrubou a blusa e sumiu. Eu guardei e esperei para devolver: nossa primeira conversa." },
    { data: "Vôlei", titulo: "O grupo e a Babi", texto: "Implicâncias no WhatsApp e a bola mais amada do mundo." },
    { data: "29/05", titulo: "Cinema: Backrooms", texto: "A faísca que fez a amizade nunca mais parar de conversar." },
    { data: "10/06", titulo: "Primeiro Beijo", texto: "Desenhos no braço e um beijo debaixo do guarda-chuva, no ponto de ônibus." },
    { data: "15/06", titulo: "Digital Circus", texto: "Mais uma sessão juntos, e a conexão só crescendo." },
    { data: "17/06", titulo: "Início do Namoro", texto: "O dia em que viramos “nós”." },
    { data: "19/07", titulo: "O pedido aos seus pais", texto: "O compromisso mais bonito que eu já assumi." },
    { data: "Futuro", titulo: "Nossos planos", texto: "Conquistas que vamos comemorar juntos." }
  ],
  mensagemFinal: "A melhor parte da nossa história é que ela está só começando. Eu te amo.",

  // ✨ Evolução (js/evolucao.js)
  senhaEntrada: "1706", // use null para abrir direto pelo botão
  dicaSenha: "Dica: o dia em que viramos “nós” (DDMM).",
  msg10: "Hoje é dia 10: mais um mês desde o nosso primeiro beijo ♥",
  msg17: "Hoje é dia 17: feliz mesversário de namoro, meu amor ♥",
  cartaLacrada: [
    "Renatta, desde o primeiro dia de aula eu reparei em você, e a blusa no corredor foi só a desculpa para chegar perto.",
    "Hoje, entre desenhos no braço, filmes, risadas e gincanas, eu sei que escolhi a melhor história para viver.",
    "Obrigado por ser a minha calma, a minha bagunça e o meu lugar preferido."
  ],
  raspadinha: "Você é o meu melhor acaso. Quer sair comigo no próximo fim de semana? ♥",
  quiz: [
    { p: "Qual era o nome da nossa bola de vôlei?", o: ["Babi", "Bia", "Bolinha", "Vivi"], c: 0, elogio: "Babi! A mascote oficial do nosso time." },
    { p: "O que a Renatta derrubou no corredor?", o: ["A mochila", "A blusa", "O caderno", "A garrafa"], c: 1, elogio: "A blusa! O começo de tudo." },
    { p: "Quem estourou o cano e nos prendeu na comunidade?", o: ["Professor Carlos", "O zelador", "Professor Álvaro", "O Roblox"], c: 2, elogio: "Professor Álvaro, o herói involuntário da nossa história." },
    { p: "Quem ganhou a corrida na gincana do DNJ?", o: ["Renatta", "Gabriel", "Deu empate", "Ninguém terminou"], c: 1, elogio: "O Gabriel! (Ele vai lembrar disso para sempre.)" },
    { p: "Qual filme vimos no cinema em 29/05?", o: ["Toy Story", "Jogos Vorazes", "Backrooms", "Digital Circus"], c: 2, elogio: "Backrooms, onde a faísca acendeu." }
  ],
  quizSegredo: "Gabarito completo! Você conhece cada capítulo. Prêmio: um beijo na bochecha, cobrado pessoalmente ♥",
  vales: [
    { id: "jantar", titulo: "Vale Jantar Especial", detalhe: "Feito por mim, com direito a sobremesa." },
    { id: "filme", titulo: "Vale Maratona de Filmes", detalhe: "Você escolhe os filmes e a pipoca é por minha conta." },
    { id: "massagem", titulo: "Vale Massagem Relaxante", detalhe: "Para os dias em que o mundo pesar." },
    { id: "passeio", titulo: "Vale Escolha Livre do Passeio", detalhe: "Você escolhe aonde a gente vai." }
  ],
  segredo: "Promessa secreta: todo ano, no dia 17 de junho, eu volto a te pedir em namoro. ♥"
};
