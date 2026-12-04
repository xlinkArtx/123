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
    { t: "Crachá JLC Estaleiro e Serviços", s: "assets/cartoes/cracha-jlc.webp" }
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
    { t: "linkArt, a tua marca merece brilhar", s: "assets/cartazes/linkart-poster.webp" }
  ],
  /* Série EmpregaLar (leque sobreposto) */
  fan: ["motorista","jardineiros","baba","cozinheiras","enfermagem"].map(n => ({ t: "EmpregaLar, " + n, s: "assets/social/empregalar-" + n + ".webp" })),
  categorias: [
    { id: "todos", nome: "Tudo" },
    { id: "cartoes", nome: "Cartões de visita" },
    { id: "cartazes", nome: "Cartazes" },
    { id: "social", nome: "Redes sociais" },
    { id: "convites", nome: "Convites e certificados" },
    { id: "logotipos", nome: "Logótipos" }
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
    { c:"logotipos", t:"Sócrates Services", s:"assets/logotipos/socrates-services.webp" }
  ],
  marcas: [
    { t:"Decisões", s:"assets/logotipos/decisoes.webp" },
    { t:"Daniel Vaz", s:"assets/logotipos/daniel-vaz.webp" },
    { t:"AutoGui", s:"assets/logotipos/autogui.webp" },
    { t:"JLC Estaleiro e Serviços", s:"assets/logotipos/jlc.webp" },
    { t:"Sócrates Services", s:"assets/logotipos/socrates-services.webp" }
  ]
};
