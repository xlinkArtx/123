/* LinkArt — dados do site. Para adicionar um trabalho novo: copie a imagem para assets/<pasta>/ e acrescente uma linha em PORTFOLIO. */
window.LINKART = {
  config: {
    whatsapp: "258877264329",            // 87 726 4329
    whatsappLabel: "87 726 4329",
    email: "dariocarlos517@gmail.com",
    local: "Xai-Xai, Moçambique",
    instagram: "https://www.instagram.com/dario_carlos_0",
    tiktok: "https://vm.tiktok.com/ZS95StevCKHhr-inaMT/",
    site: "https://xlinkartx.github.io/123/",
    cvCount: 4,                          // mude para 60 quando juntar modelo-05.webp ... modelo-60.webp em assets/cvs/
    facebook: ""
  },
  /* Cartões 3D: frente e verso reais */
  cards: [
    { nome: "linkArt", papel: "Dario Carlos, Designer Gráfico e CEO", frente: "assets/cartoes/linkart-frente.webp", verso: "assets/cartoes/linkart-verso.webp" },
    { nome: "C.Studio", papel: "Dário Cumaio, CEO", frente: "assets/cartoes/cstudio-frente.webp", verso: "assets/cartoes/cstudio-verso.webp" },
    { nome: "AutoGui", papel: "Fernando Guilamba, Marketing e Vendas", frente: "assets/cartoes/autogui-frente.webp", verso: "assets/cartoes/autogui-verso.webp" },
    { nome: "Daniel Vaz", papel: "Daniel Vaz, CEO", frente: "assets/cartoes/danielvaz-frente.webp", verso: "assets/cartoes/danielvaz-verso.webp" }
  ],
  mockupsCartoes: [
    { t: "Cartão linkArt", s: "assets/cartoes/mockup-linkart.webp" },
    { t: "Cartão C.Studio", s: "assets/cartoes/mockup-cstudio.webp" },
    { t: "Cartão AutoGui", s: "assets/cartoes/mockup-autogui.webp" },
    { t: "Cartão Daniel Vaz", s: "assets/cartoes/mockup-danielvaz.webp" },
    { t: "Crachá JLC Estaleiro e Serviços", s: "assets/cartoes/cracha-jlc.webp" },
    { t: "Escaneia. Liga. Fecha negócio.", s: "assets/campanha/v3-escaneia-liga-fecha.webp" }
  ],
  /* Exposição de cartazes (carrossel 3D) */
  posters: [
    { t: "Shalom Infinity", s: "assets/cartazes/shalom-infinity.webp" },
    { t: "Jafar Drinks", s: "assets/cartazes/jafar-drinks.webp" },
    { t: "MobiliArte", s: "assets/cartazes/mobiliarte.webp" },
    { t: "Aura Azul", s: "assets/cartazes/aura-azul.webp" },
    { t: "Yogurt da Lara", s: "assets/cartazes/yogurt-da-lara.webp" },
    { t: "AutoGui, pickup à venda", s: "assets/cartazes/autogui-pickup.webp" },
    { t: "Bebidas geladas", s: "assets/cartazes/bebidas-geladas.webp" },
    { t: "Especiarias e temperos", s: "assets/cartazes/especiarias-temperos.webp" },
    { t: "linkArt, a tua marca merece brilhar", s: "assets/cartazes/linkart-poster.webp" },
    { t: "linkArt, nova marca, novos clientes", s: "assets/campanha/v4-nova-marca.webp" },
    { t: "linkArt, Dezembro é tempo de ligar a tua marca", s: "assets/campanha/v3-dezembro-ligar-marca.webp" },
    { t: "linkArt, o teu cartaz faz parar ou passar?", s: "assets/campanha/cartaz-faz-parar-ou-passar.webp" },
    { t: "linkArt, não é só cartão", s: "assets/campanha/nao-e-so-cartao.webp" }
  ],
  /* Carrossel "Cartaz que vende" (5 slides) */
  slides: [
    { t: "Slide 1: o teu cartaz faz parar ou passar?", s: "assets/carrossel/slide-1-faz-parar-ou-passar.webp" },
    { t: "Slide 2: cartaz fraco, cliente que passa", s: "assets/carrossel/slide-2-cartaz-fraco.webp" },
    { t: "Slide 3: 3 regras de um cartaz que vende", s: "assets/carrossel/slide-3-tres-regras.webp" },
    { t: "Slide 4: cartazes que já fizemos", s: "assets/carrossel/slide-4-cartazes-que-ja-fizemos.webp" },
    { t: "Slide 5: pede já o teu cartaz", s: "assets/carrossel/slide-5-pede-ja.webp" }
  ],
  /* Vídeos. cliente: deixar "" se não houver autorização para mostrar o nome */
  videos: [
    { t: "Anúncio para pizzaria", d: "12 segundos para abrir o apetite.", src: "assets/video/anuncio-pizzaria.mp4", poster: "assets/video/anuncio-pizzaria-poster.webp", audio: true, cliente: "" },
    { t: "Site-catálogo com encomenda no WhatsApp", d: "O cliente escolhe o tamanho e a mensagem segue já escrita.", src: "assets/video/site-catalogo-whatsapp.mp4", poster: "assets/video/site-catalogo-whatsapp-poster.webp", audio: true, cliente: "" },
    { t: "Cartão digital", d: "Contactos e QR code num só toque.", src: "assets/video/cartao-digital-demo.mp4", poster: "assets/video/cartao-digital-demo-poster.webp", audio: false, cliente: "" }
  ],
  /* Cenas do hero */
  cenas: [
    { id: "cartoes", dock: "Cartões", bg: "#0A1E5C", theme: "dark", ac: "#FF5A12" },
    { id: "cartazes", dock: "Cartazes", bg: "#FF5A12", theme: "orange", ac: "#FFFFFF" },
    { id: "logotipos", dock: "Logótipos", bg: "#FFF3E2", theme: "light", ac: "#FF5A12" },
    { id: "dezembro", dock: "Dezembro", bg: "#5A1650", theme: "violet", ac: "#FFB36B" },
    { id: "video", dock: "Vídeo", bg: "#05060A", theme: "dark", ac: "#FF5A12" }
  ],
  /* Série EmpregaLar (leque sobreposto) */
  fan: ["motorista","jardineiros","baba","cozinheiras","enfermagem"].map(n => ({ t: "EmpregaLar, " + n, s: "assets/social/empregalar-" + n + ".webp" })),
  categorias: [
    { id: "todos", nome: "Tudo" },
    { id: "cartoes", nome: "Cartões de visita" },
    { id: "cartazes", nome: "Cartazes" },
    { id: "social", nome: "Redes sociais" },
    { id: "convites", nome: "Convites e certificados" },
    { id: "logotipos", nome: "Logótipos" },
    { id: "campanhas", nome: "Campanhas" },
    { id: "video", nome: "Vídeo" }
  ],
  portfolio: [
    ...["linkart:linkArt","cstudio:C.Studio","autogui:AutoGui","danielvaz:Daniel Vaz"].map(x => { const [k,n]=x.split(":"); return { c:"cartoes", t:"Cartão de visita "+n, s:`assets/cartoes/mockup-${k}.webp` }; }),
    { c:"cartoes", t:"Crachá JLC Estaleiro e Serviços", s:"assets/cartoes/cracha-jlc.webp" },
    { c:"cartazes", t:"Shalom Infinity", s:"assets/cartazes/shalom-infinity.webp" },
    { c:"cartazes", t:"Jafar Drinks", s:"assets/cartazes/jafar-drinks.webp" },
    { c:"cartazes", t:"MobiliArte", s:"assets/cartazes/mobiliarte.webp" },
    { c:"cartazes", t:"Aura Azul", s:"assets/cartazes/aura-azul.webp" },
    { c:"cartazes", t:"Yogurt da Lara", s:"assets/cartazes/yogurt-da-lara.webp" },
    { c:"cartazes", t:"AutoGui, pickup à venda", s:"assets/cartazes/autogui-pickup.webp" },
    { c:"cartazes", t:"Bebidas geladas", s:"assets/cartazes/bebidas-geladas.webp" },
    { c:"cartazes", t:"Especiarias e temperos", s:"assets/cartazes/especiarias-temperos.webp" },
    { c:"cartazes", t:"linkArt, a tua marca merece brilhar", s:"assets/cartazes/linkart-poster.webp" },
    ...["motorista","jardineiros","baba","cozinheiras","enfermagem","manutencao","nutricionista","secretaria","agentes_servicos"].map(n => ({ c:"social", t:"EmpregaLar, "+n.replace("_"," "), s:`assets/social/empregalar-${n}.webp` })),
    { c:"social", t:"linkArt, o que faz o teu produto não vender", s:"assets/social/linkart-produto-vender.webp" },
    { c:"social", t:"linkArt, chama a atenção das pessoas", s:"assets/social/linkart-cartaz-flyer.webp" },
    { c:"social", t:"linkArt, o teu grande dia começa num convite", s:"assets/social/linkart-convite.webp" },
    { c:"social", t:"linkArt, a tua marca começa aqui", s:"assets/social/linkart-logotipo.webp" },
    { c:"convites", t:"Convite de casamento (azul)", s:"assets/convites/convite-casamento-azul.webp" },
    { c:"convites", t:"Convite de casamento (creme)", s:"assets/convites/convite-casamento-creme.webp" },
    { c:"convites", t:"Certificado de agradecimento e reconhecimento", s:"assets/convites/certificado-unisave.webp" },
    { c:"logotipos", t:"Decisões", s:"assets/logotipos/decisoes.webp" },
    { c:"logotipos", t:"Daniel Vaz", s:"assets/logotipos/daniel-vaz.webp" },
    { c:"logotipos", t:"linkArt", s:"assets/logotipos/linkart.webp" },
    { c:"logotipos", t:"AutoGui", s:"assets/logotipos/autogui.webp" },
    { c:"logotipos", t:"JLC Estaleiro e Serviços", s:"assets/logotipos/jlc.webp" },
    { c:"logotipos", t:"Sócrates Services", s:"assets/logotipos/socrates-services.webp" },
    { c:"campanhas", t:"Dezembro é tempo de ligar a tua marca", s:"assets/campanha/dezembro-hello.webp" },
    { c:"campanhas", t:"Nova marca, novos clientes", s:"assets/campanha/v4-nova-marca.webp" },
    { c:"campanhas", t:"Escaneia. Liga. Fecha negócio.", s:"assets/campanha/v3-escaneia-liga-fecha.webp" },
    { c:"campanhas", t:"A tua marca merece brilhar", s:"assets/campanha/v3-marca-merece-brilhar.webp" },
    { c:"campanhas", t:"Dezembro, grelha de trabalhos", s:"assets/campanha/v3-dezembro-ligar-marca.webp" },
    { c:"campanhas", t:"O teu cartaz faz parar ou passar?", s:"assets/campanha/cartaz-faz-parar-ou-passar.webp" },
    { c:"campanhas", t:"Não é só cartão", s:"assets/campanha/nao-e-so-cartao.webp" },
    ...[["slide-1-faz-parar-ou-passar","Cartaz que vende, 1/5"],["slide-2-cartaz-fraco","Cartaz que vende, 2/5"],["slide-3-tres-regras","Cartaz que vende, 3/5"],["slide-4-cartazes-que-ja-fizemos","Cartaz que vende, 4/5"],["slide-5-pede-ja","Cartaz que vende, 5/5"]].map(x => ({ c:"social", t:x[1], s:`assets/carrossel/${x[0]}.webp` })),
    { c:"video", t:"Anúncio para pizzaria", s:"assets/video/anuncio-pizzaria-poster.webp", v:"assets/video/anuncio-pizzaria.mp4" },
    { c:"video", t:"Site-catálogo com encomenda no WhatsApp", s:"assets/video/site-catalogo-whatsapp-poster.webp", v:"assets/video/site-catalogo-whatsapp.mp4" },
    { c:"video", t:"Cartão digital", s:"assets/video/cartao-digital-demo-poster.webp", v:"assets/video/cartao-digital-demo.mp4" }
  ],
  marcas: [
    { t:"Decisões", s:"assets/logotipos/decisoes.webp" },
    { t:"Daniel Vaz", s:"assets/logotipos/daniel-vaz.webp" },
    { t:"AutoGui", s:"assets/logotipos/autogui.webp" },
    { t:"JLC Estaleiro e Serviços", s:"assets/logotipos/jlc.webp" },
    { t:"Sócrates Services", s:"assets/logotipos/socrates-services.webp" }
  ]
};
