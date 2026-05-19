/**
 * Script para enviar mensagem de lançamento da Delegacia Virtual PCGO
 * via Discord Webhook
 * 
 * Uso: node discord-launch.js
 */

const webhookUrl = "https://discord.com/api/webhooks/1463539501426147410/T8Ep-pUUFhc33TUM4bhCmyBp8E9JzGYkFknjc2HAEbUByd4RuXxMXkk3gbXHDaL-pYV4";

// Mensagem com embed profissional
const payload = {
  username: "🚨 DELEGACIA VIRTUAL PCGO 🚨",
  avatar_url: "https://upload.wikimedia.org/wikipedia/commons/0/00/PCGOnovobrasao.png",
  embeds: [
    {
      title: "🚨 LANÇAMENTO OFICIAL - DELEGACIA VIRTUAL PCGO 🚨",
      description: "Com imensa satisfação, anunciamos o lançamento oficial da **Delegacia Virtual PCGO**, um painel de atendimento digital completo e profissional para o nosso servidor de Roleplay!",
      color: 13619151, // Amarelo/Dourado (#d2ae2d)
      thumbnail: {
        url: "https://upload.wikimedia.org/wikipedia/commons/0/00/PCGOnovobrasao.png",
        height: 100,
        width: 100
      },
      fields: [
        {
          name: "👥 CRIADORES",
          value: "• **Ciliro_brox** - Idealizador e Gerente do Projeto\n• **Manus** - Desenvolvimento e Implementação Técnica",
          inline: false
        },
        {
          name: "📋 FUNCIONALIDADES",
          value: "✅ **B.O. Anônimo** - Registre denúncias de forma anônima\n✅ **Área de Pessoas Desaparecidas (APD)** - Acompanhe desaparecimentos\n✅ **Consulta de Status** - Rastreie suas denúncias em tempo real\n✅ **Exportar PDF** - Guarde registros com segurança\n✅ **Integração Discord** - Notificações automáticas",
          inline: false
        },
        {
          name: "🎯 PARA QUE SERVE",
          value: "• Facilitar denúncias anônimas e seguras\n• Agilizar investigações\n• Rastrear casos em tempo real\n• Integração automática com Discord\n• Profissionalismo e imersão no RP",
          inline: false
        },
        {
          name: "🌐 ACESSE AGORA",
          value: "[Clique aqui para acessar o painel](https://delegacia-virtual-pcgo-rp.manus.space)",
          inline: false
        },
        {
          name: "📞 SUPORTE",
          value: "Encontrou algum erro ou tem dúvidas?\n**Entre em contato com: @Ciliro_brox**",
          inline: false
        },
        {
          name: "⚠️ IMPORTANTE",
          value: "Este é um sistema exclusivamente fictício para Roleplay. Não possui nenhuma ligação com a Polícia Civil do Estado de Goiás ou qualquer órgão real.",
          inline: false
        }
      ],
      footer: {
        text: "Desenvolvido com ❤️ por Ciliro_brox & Manus | Lançamento: 22 de Janeiro de 2026",
        icon_url: "https://upload.wikimedia.org/wikipedia/commons/0/00/PCGOnovobrasao.png"
      },
      timestamp: new Date().toISOString()
    }
  ]
};

// Enviar webhook
fetch(webhookUrl, {
  method: "POST",
  headers: {
    "Content-Type": "application/json"
  },
  body: JSON.stringify(payload)
})
  .then(response => {
    if (response.ok) {
      console.log("✅ Mensagem de lançamento enviada com sucesso!");
    } else {
      console.error("❌ Erro ao enviar mensagem:", response.statusText);
    }
  })
  .catch(error => {
    console.error("❌ Erro na requisição:", error);
  });
