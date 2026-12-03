/* ============================================================
   CONFIGURAÇÕES DO APLICATIVO ESTRATÉGIA E SORTE
   Só você (dono do repositório) pode alterar este arquivo.
   Depois de salvar no GitHub, todos os usuários recebem a
   mudança na próxima vez que abrirem o aplicativo.
   ============================================================ */
window.ES_CONFIG = {
  nome: "Estratégia e Sorte",
  marca: "RCMsistemas",
  versao: "1.5.0",

  /* Novidades mostradas UMA vez para cada usuário quando a versão muda.
     Ao publicar uma melhoria: aumente a "versao" acima e escreva aqui. */
  novidades: [
    "Valor de 1 jogo: vem automático e agora você pode digitar outro valor (fica salvo no seu aparelho). Para voltar ao automático, toque em Usar valor automático.",
    "Dezenas teimosinhas: você pode trocar dezenas do jogo teimosinho antes de gerar.",
    "Escolha quantos teimosinhos quer gerar, de 1 a 180.",
    "Nova conferência só dos teimosinhos, separada da conferência de Gerar jogos. Os teimosinhos ficam salvos para conferir depois do sorteio."
  ],

  /* Preço oficial da aposta simples (Caixa). É o valor AUTOMÁTICO que todos recebem
     ao abrir o app. Atualize aqui se a Caixa reajustar. O comprador pode digitar
     outro valor no app (fica salvo só no aparelho dele). */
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
