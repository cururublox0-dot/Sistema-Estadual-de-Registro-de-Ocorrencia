# Redesign Delegacia Virtual - Modern Landing Page

## Objetivo
Transformar a página inicial em um **Modern Landing Page** com tema escuro profissional e detalhes em amarelo/dourado, mantendo 100% das funcionalidades.

## Design Philosophy: Professional Authority + Modern Elegance

### Color Palette
- **Primary Dark**: #0F1419 (background principal - muito escuro)
- **Secondary Dark**: #1A1F2E (cards e seções)
- **Accent Gold**: #D4AF37 (detalhes, borders, highlights)
- **Accent Yellow**: #FFD700 (botões, hover states)
- **Text Primary**: #FFFFFF (texto principal)
- **Text Secondary**: #B0B8C1 (texto secundário)

### Layout Structure
1. **Hero Section**: Grande seção com fundo gradiente escuro + overlay com padrão geométrico
2. **Informações Principais**: Título + Descrição + Avisos em cards elegantes
3. **Service Cards**: Botões de serviço em grid moderno com efeitos hover
4. **Footer**: Créditos e links

### Typography
- **Headings**: Fonte bold, espaçamento generoso
- **Body**: Fonte clara e legível
- **Accent**: Amarelo/dourado para destaques

### Visual Elements
- Linhas geométricas em amarelo/dourado
- Ícones modernos para cada serviço
- Efeitos de hover suaves e elegantes
- Gradientes sutis
- Sombras profundas para profundidade

### Funcionalidades Preservadas
✅ Todos os botões de navegação
✅ Links para B.O., APD, Consulta, FAQ
✅ Webhook Discord intacto
✅ Rotas e IDs originais
✅ Notificações e toasts
✅ Responsividade

### Componentes a Manter
- Button (shadcn/ui)
- Card (shadcn/ui)
- Notificação context
- Wouter routing

## Implementação
1. Atualizar `index.css` com novas cores e estilos
2. Gerar imagens de fundo profissionais
3. Refatorar `Home.tsx` com novo layout
4. Testar todas as funcionalidades
5. Validar webhook Discord
