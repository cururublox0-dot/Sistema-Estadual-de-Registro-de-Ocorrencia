# 📍 Guia Completo de Localização - Delegacia Virtual PCGO

## 🎯 ESTRUTURA DO PROJETO

```
delegacia-virtual-pcgo-rp/
├── client/                          # Frontend React
│   └── src/
│       ├── pages/                   # Páginas principais
│       │   ├── Home.tsx             # ✅ Página inicial com menu
│       │   ├── AnonymousReport.tsx  # ✅ Boletim de Ocorrência Anônima
│       │   ├── TrackBO.tsx          # ✅ Acompanhamento de B.O.
│       │   ├── MissingPersons.tsx   # ✅ Pessoas Desaparecidas (APD)
│       │   ├── FAQ.tsx              # ✅ Perguntas Frequentes
│       │   ├── ReportStatus.tsx     # ✅ Status de Denúncia + PDF
│       │   ├── AdminDashboard.tsx   # ✅ Dashboard Administrativo
│       │   ├── Reports.tsx          # ✅ Relatórios e Estatísticas
│       │   ├── AreaRestrita.tsx     # 🆕 Login com Discord (Agentes)
│       │   └── AgentePanel.tsx      # 🆕 Painel do Agente
│       ├── components/
│       │   ├── PhotoUpload.tsx      # ✅ Upload de Fotos
│       │   ├── DashboardLayout.tsx  # ✅ Layout do Dashboard
│       │   └── ...outros
│       ├── App.tsx                  # ✅ Rotas principais
│       └── index.css                # ✅ Estilos globais
│
├── server/                          # Backend Node.js
│   ├── routers.ts                   # ✅ Rotas tRPC (denúncias, agentes)
│   ├── db.ts                        # ✅ Funções do banco de dados
│   ├── discord-auth.ts              # 🆕 Autenticação Discord OAuth2
│   ├── discord-webhook.ts           # 🆕 Webhook para logs Discord
│   ├── permissions.ts               # 🆕 Sistema de permissões por cargo
│   ├── security.ts                  # 🆕 Rate Limiting, CSRF, Sessions
│   ├── storage.ts                   # ✅ Upload para S3
│   ├── discord-auth.test.ts         # 🆕 Testes de segurança
│   ├── denuncias.test.ts            # ✅ Testes de denúncias
│   └── upload.test.ts               # ✅ Testes de upload
│
├── drizzle/
│   └── schema.ts                    # ✅ Definição das tabelas do banco
│
└── shared/
    └── const.ts                     # ✅ Constantes compartilhadas

```

---

## 🆕 ARQUIVOS NOVOS IMPLEMENTADOS (Discord OAuth2 + Segurança)

### 1️⃣ **Autenticação Discord**

**Arquivo:** `server/discord-auth.ts`
- Função: `getDiscordAuthUrl()` - Gera URL de login Discord
- Função: `exchangeCodeForToken()` - Troca código por token
- Função: `getDiscordUser()` - Obtém dados do usuário Discord
- Função: `getDiscordAvatarUrl()` - Gera URL do avatar

**Uso:** Autenticação de agentes via Discord OAuth2

---

### 2️⃣ **Webhook Discord para Logs**

**Arquivo:** `server/discord-webhook.ts`
- Função: `enviarLogDiscord()` - Envia log de ação para Discord
- Função: `enviarAlertaCritico()` - Envia alerta crítico
- Função: `enviarNotificacaoSucesso()` - Envia notificação de sucesso

**Webhook URL:** `https://discord.com/api/webhooks/1471994259585368145/...`

**Uso:** Monitorar ações dos agentes em tempo real no Discord

---

### 3️⃣ **Sistema de Permissões**

**Arquivo:** `server/permissions.ts`
- Tipo: `Cargo` - Delegado, Investigador, Escrivão, Agente, Outro
- Tipo: `Acao` - criar, editar, arquivar, alterar_status, visualizar, deletar
- Função: `temPermissao()` - Verifica se cargo tem permissão
- Função: `validarPermissao()` - Valida permissão ou lança erro
- Função: `obterPermissoes()` - Lista todas as permissões de um cargo

**Matriz de Permissões:**
```
Delegado      → criar, editar, arquivar, alterar_status, visualizar, deletar
Investigador  → alterar_status, editar, visualizar
Escrivão      → editar, visualizar
Agente        → visualizar
```

---

### 4️⃣ **Segurança (Rate Limiting, CSRF, Sessions)**

**Arquivo:** `server/security.ts`

#### Rate Limiting:
- Função: `estaRateLimitado()` - Verifica se IP está bloqueado
- Função: `registrarTentativaFalhada()` - Registra tentativa falhada
- Limite: 3 tentativas em 15 minutos
- Bloqueio: 15 minutos após atingir limite

#### CSRF Protection:
- Função: `gerarTokenCSRF()` - Gera token CSRF único
- Função: `validarTokenCSRF()` - Valida token (uso único)
- Expiração: 1 hora

#### Session Security:
- Função: `criarSessao()` - Cria nova sessão
- Função: `validarSessao()` - Valida sessão (IP + User-Agent)
- Expiração: 15 minutos de inatividade
- Proteção: Contra session hijacking

---

### 5️⃣ **Página de Login (Agentes)**

**Arquivo:** `client/src/pages/AreaRestrita.tsx`
- **URL:** `/area-restrita`
- **Funcionalidade:** Login com Discord para agentes
- **Componentes:**
  - Botão "Entrar com Discord"
  - Aviso de ambiente simulado
  - Requisitos de acesso
  - Tratamento de erros

**Fluxo:**
1. Usuário clica em "Entrar com Discord"
2. Redireciona para Discord OAuth
3. Após autorizar, volta com código
4. Sistema valida se agente existe e está ativo
5. Se válido, redireciona para `/agente-panel`
6. Se inválido, mostra erro

---

### 6️⃣ **Painel do Agente**

**Arquivo:** `client/src/pages/AgentePanel.tsx`
- **URL:** `/agente-panel`
- **Funcionalidade:** Dashboard interno para agentes
- **Exibe:**
  - Informações do agente (nome, matrícula, cargo)
  - Avatar Discord
  - Permissões do cargo
  - Histórico de ações
  - Botão de logout

**Componentes:**
- Card com dados do agente
- Card com permissões
- Histórico de ações com timestamps
- Ícones de status (sucesso, erro, etc)

---

## 🗄️ TABELAS DO BANCO DE DADOS (Novas)

**Arquivo:** `drizzle/schema.ts`

### Tabela: `agentes`
```sql
CREATE TABLE agentes (
  id INT PRIMARY KEY AUTO_INCREMENT,
  discordId VARCHAR(64) UNIQUE NOT NULL,
  discordUsername VARCHAR(255),
  discordAvatar VARCHAR(500),
  matricula VARCHAR(50) UNIQUE NOT NULL,
  nome VARCHAR(255) NOT NULL,
  cargo ENUM('Delegado', 'Investigador', 'Escrivão', 'Agente', 'Outro'),
  ativo BOOLEAN DEFAULT true,
  ultimoAcesso TIMESTAMP,
  criadoEm TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  atualizadoEm TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

### Tabela: `logsOcorrencias`
```sql
CREATE TABLE logsOcorrencias (
  id INT PRIMARY KEY AUTO_INCREMENT,
  discordId VARCHAR(64),
  matricula VARCHAR(50),
  numeroOcorrencia VARCHAR(50),
  acaoRealizada VARCHAR(255),
  statusAnterior VARCHAR(50),
  novoStatus VARCHAR(50),
  ipUsuario VARCHAR(45),
  userAgent TEXT,
  dataHora TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Tabela: `tentativasLoginFalhadas`
```sql
CREATE TABLE tentativasLoginFalhadas (
  id INT PRIMARY KEY AUTO_INCREMENT,
  discordId VARCHAR(64),
  ipUsuario VARCHAR(45),
  motivo VARCHAR(255),
  criadoEm TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

---

## 🔌 ROTAS tRPC (Novas)

**Arquivo:** `server/routers.ts`

### Discord Auth Router:
```typescript
trpc.discordAuth.getLoginUrl.query({
  redirectUri: string
}) → { loginUrl: string, state: string }

trpc.discordAuth.callback.mutation({
  code: string,
  state: string,
  redirectUri: string,
  ipAddress: string
}) → { success: boolean, agente?: {...}, token?: string, message: string }
```

---

## 📊 FUNÇÕES DO BANCO DE DADOS (Novas)

**Arquivo:** `server/db.ts`

### Agentes:
- `getAgenteByDiscordId(discordId)` - Busca agente por Discord ID
- `createAgente(data)` - Cria novo agente
- `updateAgenteUltimoAcesso(discordId)` - Atualiza último acesso
- `getAllAgentes()` - Lista todos os agentes

### Logs:
- `createLogOcorrencia(data)` - Cria log de ação
- `getLogsByDiscordId(discordId)` - Busca logs de um agente
- `getLogsByOcorrencia(numeroOcorrencia)` - Busca logs de uma ocorrência

### Tentativas Falhadas:
- `createTentativaLoginFalhada(data)` - Registra tentativa falhada
- `getTentativasLoginFalhadasRecentes(ipUsuario)` - Busca tentativas recentes

---

## 🧪 TESTES (Novos)

**Arquivo:** `server/discord-auth.test.ts`

### Testes de Segurança (15 testes):
- ✅ Rate Limiting: permite até 3 tentativas
- ✅ Rate Limiting: retorna informações corretas
- ✅ Rate Limiting: limpa após sucesso
- ✅ CSRF: gera token válido
- ✅ CSRF: valida token gerado
- ✅ CSRF: rejeita token inválido
- ✅ CSRF: rejeita token já usado
- ✅ CSRF: gera tokens diferentes
- ✅ Sessions: cria sessão válida
- ✅ Sessions: valida sessão criada
- ✅ Sessions: rejeita IP diferente
- ✅ Sessions: rejeita User-Agent diferente
- ✅ Sessions: encerra sessão
- ✅ Sessions: rejeita sessão inválida
- ✅ Integração: fluxo completo de autenticação

---

## 🔐 FLUXO DE AUTENTICAÇÃO COMPLETO

```
1. Usuário acessa /area-restrita
   ↓
2. Clica em "Entrar com Discord"
   ↓
3. Sistema gera token CSRF e state
   ↓
4. Redireciona para Discord OAuth
   ↓
5. Usuário autoriza no Discord
   ↓
6. Discord redireciona com código
   ↓
7. Sistema troca código por token
   ↓
8. Sistema obtém dados do Discord
   ↓
9. Sistema busca agente no banco
   ↓
10. Se não encontrado → Erro "Acesso Restrito"
    ↓
11. Se inativo → Erro "Agente Inativo"
    ↓
12. Se válido → Cria sessão + Log
    ↓
13. Redireciona para /agente-panel
    ↓
14. Exibe painel com dados do agente
```

---

## 🛡️ PROTEÇÕES DE SEGURANÇA ATIVAS

1. **Rate Limiting:** 3 tentativas em 15 minutos
2. **CSRF Protection:** Tokens únicos e expiráveis
3. **Session Security:** Validação de IP e User-Agent
4. **Brute Force Protection:** Bloqueio após limite
5. **Logs de Auditoria:** Todas as ações registradas
6. **Webhook Discord:** Monitoramento em tempo real
7. **Validação Backend:** Nunca confiar no frontend
8. **HttpOnly Cookies:** Sessões seguras

---

## 📱 COMO USAR

### Para Usuários Normais:
1. Acesse `https://seu-dominio.com/`
2. Use as funcionalidades públicas (Boletim, Acompanhamento, APD, FAQ)
3. Registre denúncias e consulte status
4. Exporte PDFs

### Para Agentes:
1. Acesse `https://seu-dominio.com/area-restrita`
2. Clique em "Entrar com Discord"
3. Autorize no Discord
4. Acesse o painel em `/agente-panel`
5. Visualize permissões e histórico

### Para Administradores:
1. Acesse `/admin-dashboard`
2. Visualize todas as denúncias
3. Atualize status e notas
4. Exporte relatórios

---

## 📞 CONTATO E SUPORTE

**Desenvolvedor:** Manus AI
**Servidor:** Goiânia Roleplay | Brasil (ER:LC)
**Contato:** Ciliro_brox (Discord)

---

**Última Atualização:** 13 de Fevereiro de 2026
**Versão:** 0d620d6f
