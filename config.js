/* ============================================================
   CONFIGURAÇÕES DO APLICATIVO ESTRATÉGIA E SORTE
   Só você (dono do repositório) pode alterar este arquivo.
   Depois de salvar no GitHub, todos os usuários recebem a
   mudança na próxima vez que abrirem o aplicativo.
   ============================================================ */
window.ES_CONFIG = {
  nome: "Estratégia e Sorte",
  marca: "RCMsistemas",
  versao: "1.3.0",

  /* Novidades mostradas UMA vez para cada usuário quando a versão muda.
     Ao publicar uma melhoria: aumente a "versao" acima e escreva aqui. */
  novidades: [
    "LotoFácil: novo Fechamento com garantia matemática de 14 pontos (ou 13) quando as 15 sorteadas estão entre as suas 16 a 19 dezenas.",
    "O fechamento mostra a quantidade de jogos, o custo total e como ele teria se saído nos últimos concursos.",
    "Os jogos do fechamento vão direto para Gerar jogos e para a Conferência."
  ],

  /* Preço oficial da aposta simples (Caixa). Atualize se a Caixa reajustar. */
  precos: { mega: 6.00, loto: 3.50 },
  precosConferidos: "02/12/2026",

  /* Link para quem quer comprar ou recuperar acesso.
     Ex.: "https://wa.me/5511999999999" (WhatsApp) ou a página de vendas.
     Deixe "" para esconder o link na tela de login. */
  linkCompra: "",
  textoCompra: "Quero comprar meu acesso",

  /* WhatsApp para o comprador enviar o código do aparelho.
     Ex.: "https://wa.me/5511999999999". Deixe "" para esconder o botão. */
  whatsappAtivacao: "",

  /* Texto de contato mostrado quando a pessoa esquece a senha ou troca de aparelho. */
  contatoSuporte: "Fale com quem vendeu o seu acesso.",

  /* Endereço do seu repositório (usado no painel de administração). */
  github: "https://github.com/Ricardo695/estrategia-e-sorte",

  /* Tentativas de senha erradas antes de bloquear, e minutos de bloqueio. */
  maxTentativas: 5,
  minutosBloqueio: 5
};
