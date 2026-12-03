/* ============================================================
   CONFIGURAÇÕES DO APLICATIVO ESTRATÉGIA E SORTE
   Só você (dono do repositório) pode alterar este arquivo.
   Depois de salvar no GitHub, todos os usuários recebem a
   mudança na próxima vez que abrirem o aplicativo.
   ============================================================ */
window.ES_CONFIG = {
  nome: "Estratégia e Sorte",
  marca: "RCMsistemas",
  versao: "1.6.0",

  /* Novidades mostradas UMA vez para cada usuário quando a versão muda.
     Ao publicar uma melhoria: aumente a "versao" acima e escreva aqui. */
  novidades: [
    "Novo quadro Menos saíram + Podem sair: junta as dezenas desses dois quadros, gera de 1 a 180 jogos sem repetir e tem conferência própria.",
    "Gerar jogos: agora você escolhe de 1 a 80 jogos, montados a partir do Meu jogo (seus números, Sugestão ou Mistura). Novo botão Limpar jogos.",
    "Dezenas teimosinhas: novo botão Limpar jogos teimosinhos.",
    "Conferências já vêm com o último concurso e a data do sorteio, e o quadro de pontos (15, 14, 13, 12 e 11) fica fixo enquanto você rola os jogos.",
    "Os jogos gerados ficam salvos no aparelho para conferir depois do sorteio."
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
