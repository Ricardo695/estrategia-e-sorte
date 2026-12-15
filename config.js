/* ============================================================
   CONFIGURAÇÕES DO APLICATIVO ESTRATÉGIA E SORTE
   Só você (dono do repositório) pode alterar este arquivo.
   Depois de salvar no GitHub, todos os usuários recebem a
   mudança na próxima vez que abrirem o aplicativo.
   ============================================================ */
window.ES_CONFIG = {
  nome: "Estratégia e Sorte",
  marca: "RCMsistemas",
  versao: "2.6.7",

  /* Nuvem (Supabase) para sincronizar os jogos entre computador e celular.
     Estes dois valores são públicos: a proteção está nas regras do banco,
     que só deixam cada conta ver e mexer nos próprios jogos. */
  supabaseUrl: "https://gjmfaseiklrnfglwurdg.supabase.co",
  supabaseKey: "sb_publishable_lSy7kwolcRXEldR83wF82Q_te6AWH2g",

  /* Novidades mostradas UMA vez para cada usuário quando a versão muda.
     Ao publicar uma melhoria: aumente a "versao" acima e escreva aqui. */
  novidades: [
    "O botão COPIAR E APOSTAR NO SITE DA CAIXA ganhou as cores azul e laranja.",
    "Administração: novo botão Mensagem para os clientes, para o dono trocar a mensagem de boas-vindas quando quiser.",
    "Mensagem de boas-vindas para cada cliente, explicando como o aplicativo ajuda a montar os jogos.",
    "No topo do aplicativo aparece até quando vai o seu acesso e quantos dias faltam.",
    "Logo abaixo de Escolha o concurso aparece a data do próximo sorteio da Mega Sena e da LotoFácil, com o número do concurso e o prêmio estimado.",
    "Administração: nova validade de 1 semana e a lista de todos os acessos, com nome, validade, situação e aparelho de cada um.",
    "Novo botão ATUALIZAR AGORA, ao lado da frase da nuvem: traz na hora os jogos do outro aparelho e o concurso mais novo. O app também passou a achar sozinho o concurso novo mesmo quando a fonte de resultados está atrasada.",
    "Sincronização: os jogos, Minhas dezenas e o MEU JOGO ficam guardados na nuvem, na sua conta. O que você fizer no computador aparece no celular, e vice-versa.",
    "Mega Sena: painel novo, igual ao da LotoFácil e com as regras da Mega Sena: Dezenas criadas, Palpite inteligente, Minhas dezenas, MEU JOGO, estratégia para a quina, prêmios no conferidor e botão da Caixa.",
    "Mega Sena e LotoFácil: os jogos ficam gravados até você apagar e são conferidos sozinhos quando sai o resultado.",
    "LotoFácil: Minhas dezenas se organizam sozinhas em ordem crescente. Nos jogos gerados, dois jogos nunca têm mais de 12 dezenas em comum, para cada um ter a sua própria chance de 14 pontos.",
    "LotoFácil: novo Palpite inteligente (15 dezenas). Toque numa dezena para passar para Minhas dezenas.",
    "LotoFácil: o MEU JOGO começa vazio e aparece logo abaixo do quadro. Apagar minhas dezenas limpa também o MEU JOGO e os jogos.",
    "LotoFácil: o quadro novo fica no lugar dos quatro quadros. As Dezenas criadas já juntam toda a análise, e o melhor padrão de ímpares e pares muda sozinho a cada sorteio.",
    "LotoFácil: Minhas dezenas pulam sozinhas para a próxima, o conferidor mostra o valor dos prêmios e o novo botão abre o site oficial da Caixa para apostar.",
    "LotoFácil: análise dos 25 últimos concursos, com soma e ímpares/pares de cada concurso.",
    "LotoFácil: novo quadro com Dezenas criadas, Minhas dezenas, MEU JOGO e GERAR JOGOS (1 a 180). Todo jogo gerado tem soma de 150 a 210, 9 ímpares e 6 pares.",
    "Mega Sena: novo Estilo dos jogos. Concentrado no Jogo 1 (12 dezenas, os acertos aparecem juntos) ou Espalhado (maior chance de pelo menos uma quina).",
    "Mega Sena: análise dos 25 últimos concursos. O jogo dos quatro quadros (Mais saíram, Menos saíram, Mais repetiram e Podem sair) é montado sozinho e entra na aposta como Jogo 1.",
    "Mega Sena: os jogos gerados partem do jogo dos quatro quadros e dois jogos nunca dividem mais de 3 dezenas. O fechamento também usa esse jogo, e o Conferir jogos mostra na hora o que conferiu.",
    "Nova página para instalar o aplicativo no celular (Android e iPhone) e no computador, sem baixar arquivo.",
    "Versão 2.0: Mega Sena e LotoFácil com GERAR DEZENAS, Os três quadros juntos, fechamento e nova logomarca RCMsistemas."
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
    preco: 49.90,
    descricao: "Acesso por 1 ano ao aplicativo Estratégia e Sorte (Mega Sena e LotoFácil), com todas as atualizações.",
    chavePix: "63.851.268/0001-57",
    tipoChave: "CNPJ",
    pixCopiaECola: "00020126360014br.gov.bcb.pix011463851268000157520400005303986540549.905802BR5918ESTRATEGIA E SORTE6005BELEM62070503***6304D0A8"
  },

  /* Endereço do seu repositório (usado no painel de administração). */
  github: "https://github.com/Ricardo695/estrategia-e-sorte",

  /* Tentativas de senha erradas antes de bloquear, e minutos de bloqueio. */
  maxTentativas: 5,
  minutosBloqueio: 5
};
