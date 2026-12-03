/* ============================================================
   CONFIGURAÇÕES DO APLICATIVO ESTRATÉGIA E SORTE
   Só você (dono do repositório) pode alterar este arquivo.
   Depois de salvar no GitHub, todos os usuários recebem a
   mudança na próxima vez que abrirem o aplicativo.
   ============================================================ */
window.ES_CONFIG = {
  nome: "Estratégia e Sorte",
  marca: "RCMsistemas",
  versao: "1.7.3",

  /* Novidades mostradas UMA vez para cada usuário quando a versão muda.
     Ao publicar uma melhoria: aumente a "versao" acima e escreva aqui. */
  novidades: [
    "LotoFácil: GERAR DEZENAS funciona como um sorteio. A cada toque aparecem dezenas diferentes.",
    "LotoFácil: em Os três quadros juntos, GERAR JOGO soma as dezenas sorteadas nos três quadros e monta um jogo de 15. Depois escolha a quantidade e toque em GERAR JOGO.",
    "LotoFácil: a conferência agora se chama CONFERIDOR DE JOGOS."
  ],

  /* Preço oficial da aposta simples (Caixa). É o valor AUTOMÁTICO que todos recebem
     ao abrir o app. Atualize aqui se a Caixa reajustar. O comprador pode digitar
     outro valor no app (fica salvo só no aparelho dele). */
  precos: { mega: 6.00, loto: 3.50 },
  precosConferidos: "02/12/2026",

  /* Link para quem quer comprar: a página de compra com Pix (comprar.html).
     Deixe "" para esconder o link na tela de login. */
  linkCompra: "https://ricardo695.github.io/estrategia-e-sorte/comprar.html",
  textoCompra: "Quero comprar meu acesso",

  /* WhatsApp para o comprador enviar o código do aparelho.
     Ex.: "https://wa.me/5511999999999". Deixe "" para esconder o botão. */
  whatsappAtivacao: "https://wa.me/5591992408878",

  /* Texto de contato mostrado quando a pessoa esquece a senha ou troca de aparelho. */
  contatoSuporte: "Fale com o suporte pelo WhatsApp (91) 99240-8878.",

  /* Página de compra (comprar.html).
     preco: valor do acesso em reais (0 = a pessoa digita o valor no banco).
     O QR Code (pix-qr.svg) e o "copia e cola" abaixo são gerados juntos:
     se mudar o preço ou a chave, peça para gerar de novo os dois. */
  venda: {
    preco: 0,
    descricao: "Acesso ao aplicativo Estratégia e Sorte (Mega Sena e LotoFácil)",
    chavePix: "63.851.268/0001-57",
    tipoChave: "CNPJ",
    pixCopiaECola: "00020126360014br.gov.bcb.pix0114638512680001575204000053039865802BR5918ESTRATEGIA E SORTE6005BELEM62070503***63049D64"
  },

  /* Endereço do seu repositório (usado no painel de administração). */
  github: "https://github.com/Ricardo695/estrategia-e-sorte",

  /* Tentativas de senha erradas antes de bloquear, e minutos de bloqueio. */
  maxTentativas: 5,
  minutosBloqueio: 5
};
