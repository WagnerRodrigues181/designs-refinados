/* ==========================================================================
   CONFIGURAÇÃO DO SITE — edite SÓ ESTE ARQUIVO para personalizar tudo.
   Depois de editar, faça commit/push e o Vercel atualiza sozinho.
   ========================================================================== */
window.SITE_CONFIG = {
  // Seu nome e marca
  nome: "Wagner Rodrigues",
  marca: "Designs Refinados",

  // WhatsApp com DDI + DDD, só números. Ex.: "5532999998888"
  // ⚠️ TROQUE ANTES DE DIVULGAR — todos os botões usam este número.
  whatsapp: "5532999996976",

  // Instagram sem o @ (deixe "" para esconder)
  instagram: "designsrefinados",

  // Escassez REAL: quantos projetos você aceita por semana e quantos ainda restam.
  // Mantenha honesto e atualize conforme fechar clientes.
  vagasPorSemana: 3,
  vagasRestantes: 2,

  // Preço de lançamento válido até esta data (o contador regressivo usa isto).
  // Quando a data passar, o contador some sozinho — não reinicie para "enganar".
  ofertaAte: "2026-12-12T23:59:00-03:00",

  // Oferta de "capa grátis" (reciprocidade). Coloque false para desligar.
  capaGratis: true,

  // Pacotes. "destaque: true" marca o pacote recomendado.
  pacotes: [
    {
      id: "essencial",
      nome: "Essencial",
      preco: 147,
      para: "Para quem quer sair do improviso já",
      itens: [
        "Cardápio digital de até 5 páginas",
        "PDF leve, perfeito para enviar no WhatsApp",
        "Organização dos seus preços e sabores",
        "1 rodada de ajustes",
        "Entrega em até 48h"
      ]
    },
    {
      id: "completo",
      nome: "Completo",
      preco: 247,
      destaque: true,
      para: "O mesmo nível do cardápio da Mirian Quitutes",
      itens: [
        "Catálogo de até 12 páginas",
        "PDF para WhatsApp + imagens para Stories",
        "Capa para os Destaques do Instagram",
        "Página de regras de encomenda e pagamento",
        "2 rodadas de ajustes",
        "Entrega em até 48h"
      ]
    },
    {
      id: "online",
      nome: "Cardápio Online",
      preco: 397,
      para: "Seu cardápio com link próprio, como um site",
      itens: [
        "Tudo do pacote Completo",
        "Cardápio em link (abre direto no celular)",
        "Botão “Pedir pelo WhatsApp” em cada produto",
        "Link pronto para a bio do Instagram",
        "Entrega em até 48h"
      ]
    }
  ],

  // Links bonitos por cliente: designs-refinados.vercel.app/<apelido>
  // Apelido: só letras minúsculas sem acento, números e hífen. Valor: nome com acentos.
  clientes: {
    "confeitaria-may": "Confeitaria May",
    "pris-bolos": "Pris Bolos",
    "delicias-da-flavia": "Delícias da Flávia",
    "bolos-tia-cilda": "Bolos Tia Cilda",
    "bolos-morato": "Bolos Morato"
  },

  // Depoimento REAL de cliente. Peça para a Mirian uma frase curta e cole aqui.
  // Enquanto estiver vazio (""), o bloco de depoimento não aparece.
  depoimento: {
    texto: "",
    autor: "Mirian",
    negocio: "Mirian Quitutes"
  }
};
