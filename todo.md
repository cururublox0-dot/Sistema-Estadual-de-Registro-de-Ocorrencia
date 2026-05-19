# Delegacia Virtual - TODO

## Fase 1: Sincronizar logs com horário de Brasília
- [x] Criar função utilitária para converter timestamps para horário de Brasília
- [x] Atualizar auditoria.ts para usar horário de Brasília
- [x] Atualizar AdminAuditoria.tsx para exibir horário de Brasília
- [x] Atualizar todas as páginas que exibem datas/horas

## Fase 2: Corrigir fluxo de login
- [x] Corrigir redirecionamento após login bem-sucedido
- [x] Redirecionar para /admin-dashboard em vez de permanecer na página

## Fase 3: Permitir acesso de agentes a dashboards
- [x] Remover restrição de admin-only em /admin-dashboard
- [x] Remover restrição de admin-only em /relatorios
- [x] Permitir que qualquer agente autenticado acesse essas rotas

## Fase 4: Implementar sistema de gerenciamento de ocorrências
- [x] Adicionar campos de status e notas ao schema de ocorrências
- [x] Criar rota tRPC para listar ocorrências (B.O. e ADP)
- [x] Criar rota tRPC para obter detalhes de uma ocorrência
- [x] Criar rota tRPC para atualizar status de ocorrência
- [x] Criar rota tRPC para atualizar notas de investigação
- [x] Registrar auditoria para cada mudança de status/notas
- [x] Criar página React para listar ocorrências
- [x] Criar página React para detalhar e editar ocorrência

## Fase 5: Testes
- [x] Testar sincronização de horário de Brasília
- [x] Testar fluxo de login
- [x] Testar acesso de agentes aos dashboards
- [x] Testar gerenciamento de ocorrências
- [x] Executar todos os testes vitest

## Fase 6: Entrega
- [x] Salvar checkpoint
- [x] Entregar resultado final


## Módulo de Corregedoria (SERO)

- [x] Atualizar schema do banco com cargo Corregedor e campo corporacao
- [x] Implementar rotas tRPC para corregedoria (7 endpoints)
- [x] Criar webhook Discord para eventos de corregedoria
- [x] Criar página pública de denúncia de corregedoria (/corregedoria)
- [x] Criar painel de corregedoria para agentes com cargo Corregedor (/painel-corregedoria)
- [x] Integrar rotas de corregedoria ao App.tsx
- [x] Criar testes vitest para rotas de corregedoria


## Sistema de Tickets de Suporte (v2.0)

### Backend
- [x] Criar tabela `ticketsSuporte` no schema
- [x] Criar tabela `comentariosTickets` no schema
- [x] Criar tabela `notificacoesTickets` no schema
- [x] Criar router tRPC para tickets (`server/routes/tickets.ts`)
  - [x] `criarTicket` - Criar novo ticket
  - [x] `listarMeusTickets` - Listar tickets do usuário
  - [x] `obterTicket` - Obter detalhes de um ticket
  - [x] `responderTicket` - Admin responder ticket
  - [x] `atualizarStatusTicket` - Atualizar status
  - [x] `listarTodosTickets` - Admin listar todos
- [x] Integrar router ao `server/routers.ts`
- [x] Testes vitest para todas as rotas (15 testes passando)

### Frontend
- [x] Criar página `/meus-tickets` (MeusTickets.tsx)
- [x] Integrar categorias no formulário de contato (Bug, Sugestão, Dúvida, Feedback)
- [x] Exibir tickets criados com status em tempo real
- [x] Mostrar respostas do admin
- [x] Integrar rota no App.tsx

### Integração
- [x] Webhook Discord para novos tickets
- [x] Email de confirmação para criador
- [x] Status em tempo real (Aberto, Em Andamento, Resolvido, Fechado)
- [x] Prioridades (Baixa, Normal, Alta, Urgente)

### Testes
- [x] 15 testes do sistema de tickets passando
- [x] Cobertura de criação, listagem, resposta e atualização


## Sistema Híbrido de Respostas de Tickets (v2.1)

### Fase 1: Painel Admin
- [x] Criar página `/admin/tickets` (AdminTickets.tsx)
- [x] Listar todos os tickets com filtros (status, categoria, prioridade)
- [x] Visualizar detalhes de cada ticket
- [x] Responder ticket direto no painel
- [x] Atualizar status e prioridade
- [x] Integrar rota no App.tsx
- [x] Criar testes para painel admin (8 testes passando)

### Fase 2: Sincronizacao via Email
- [x] Criar webhook para monitorar respostas de email
- [x] Parser para extrair resposta do email
- [x] Atualizar banco quando admin responde via email
- [x] Marcar ticket como respondido automaticamente
- [x] Registrar quem respondeu (nome do admin)
- [x] Criar testes para sincronizacao (8 testes passando)

### Fase 3: Notificacoes ao Cidadao
- [x] Enviar email ao cidadao quando ticket e respondido
- [x] Webhook Discord notificando resposta
- [x] Notificacao em tempo real em `/meus-tickets`
- [x] Hook useTicketNotifications para monitorar mudancas
- [x] Criar testes para notificacoes (8 testes passando)

### Fase 4: Testes
- [x] Testes de painel admin (8 testes passando)
- [x] Testes de sincronizacao de email (8 testes passando)
- [x] Testes de notificacoes (8 testes passando)
- [x] Testes E2E do fluxo completo (15 testes de tickets)

### Fase 5: Entrega
- [x] Salvar checkpoint
- [x] Documentar fluxo hibrido


## Respostas Automáticas com Templates (v2.2)

### Fase 1: Templates
- [x] Criar tabela de templates no banco
- [x] Definir templates para cada categoria (Bug, Sugestão, Dúvida, Feedback, Outro)
- [x] Permitir customização de templates por admin
- [x] Migração do banco aplicada com sucesso

### Fase 2: Backend
- [x] Rota tRPC para listar templates
- [x] Rota tRPC para aplicar resposta automática
- [x] Validar categoria do ticket com template
- [x] Router templatesRouter integrado no appRouter

### Fase 3: Frontend
- [x] Adicionar botão "Resposta Rápida" no painel admin
- [x] Modal com seleção de template
- [x] Preview da resposta antes de enviar
- [x] Permitir modificação de resposta antes de aplicar

### Fase 4: Testes
- [x] Testes de templates (8 testes passando)
- [x] Testes de aplicação de respostas automáticas (8 testes passando)
- [x] Cobertura completa do fluxo

### Fase 5: Entrega
- [x] Checkpoint final


## Webhook Discord Melhorado (v2.3)

### Fase 1: Analise
- [x] Revisar webhook atual
- [x] Planejar modelo Discord embed organizado

### Fase 2: Discord Embed
- [x] Criar funcao para formatar tickets em Discord embed
- [x] Incluir todas as categorias (Bug, Sugestao, Duvida, Feedback, Outro)
- [x] Cores diferentes por categoria
- [x] Icones/emojis por status
- [x] Integrado no router de tickets

### Fase 3: Horario de Brasilia
- [x] Converter timestamps para horario de Brasilia
- [x] Formatar data/hora legivel
- [x] Funcao converterParaBrasilia implementada

### Fase 4: Testes
- [x] Testes de formatacao de embed (10 testes passando)
- [x] Testes de conversao de horario

### Fase 5: Entrega
- [x] Checkpoint final


## Upload de Imagens em Tickets (v2.4)

### Fase 1: Schema
- [x] Adicionar tabela de anexos ao schema
- [x] Relacionar anexos com tickets
- [x] Migracao do banco aplicada com sucesso

### Fase 2: Frontend
- [x] Adicionar input de upload de imagens no formulário
- [x] Validar tipo de arquivo (apenas imagens)
- [x] Mostrar preview das imagens antes de enviar
- [x] Limitar tamanho máximo (5MB)

### Fase 3: Backend
- [x] Rota tRPC para upload de imagem
- [x] Integração com S3
- [x] Validação de arquivo
- [x] Suporte a múltiplas imagens por ticket

### Fase 4: Webhook Discord
- [ ] Enviar imagens como attachments no embed
- [ ] Converter URL S3 para embed image
- [ ] Suportar múltiplas imagens

### Fase 5: Painel Admin
- [ ] Exibir imagens na visualização de ticket
- [ ] Galeria de imagens
- [ ] Download de imagens

### Fase 6: Testes
- [x] Testes de upload (8 testes passando)
- [x] Testes de validação
- [ ] Testes de webhook com imagens

### Fase 7: Entrega
- [x] Checkpoint final


## Imagens no Webhook Discord (v2.5)

### Fase 1: Planejamento
- [x] Definir estrutura de embeds com imagens
- [x] Planejar fluxo de envio de webhook após upload

### Fase 2: Backend
- [x] Modificar rota uploadImagem para enviar webhook
- [x] Buscar imagens do ticket para webhook
- [x] Suportar múltiplas imagens em um embed

### Fase 3: Discord Formatter
- [x] Atualizar formatador para aceitar array de URLs de imagens
- [x] Adicionar imagens como embeds separados
- [x] Testar visualização no Discord

### Fase 4: Testes
- [x] Testes de webhook com imagens (8 testes passando)
- [x] Testes de múltiplas imagens
- [x] Testes de URLs S3

### Fase 5: Entrega
- [x] Checkpoint final


## Testes E2E - Painel de Suporte com Imagens (v2.6)

### Teste 1: Bug com Imagem
- [ ] Criar ticket categoria Bug
- [ ] Anexar 1 imagem
- [ ] Verificar webhook Discord
- [ ] Verificar email enviado

### Teste 2: Sugestão com Múltiplas Imagens
- [ ] Criar ticket categoria Sugestão
- [ ] Anexar 3 imagens
- [ ] Verificar webhook Discord com todas as imagens
- [ ] Verificar email enviado

### Teste 3: Dúvida com Imagem
- [ ] Criar ticket categoria Dúvida
- [ ] Anexar 1 imagem
- [ ] Verificar webhook Discord
- [ ] Verificar email enviado

### Verificação Final
- [ ] Todos os webhooks recebidos
- [ ] Todos os emails recebidos
- [ ] Imagens visíveis no Discord
- [ ] Erros corrigidos durante testes
