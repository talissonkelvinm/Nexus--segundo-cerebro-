# NEXUS — Um Universo de Perguntas, Conexões e Descobertas

> **"Uma pergunta pode ser o início de um universo."**
> **"Sua mente. Suas ideias. Suas conexões."**

**Conceito central:** `DADO → INFORMAÇÃO → CONHECIMENTO → INSIGHT → SABEDORIA`

O **NEXUS** une um **Segundo Cérebro Digital** com uma **Rede Neural de Perguntas (Neurônios de Investigação)**. Você planta uma dúvida importante como um Neurônio conectado ao núcleo NEXUS (`#000`), investiga-a com **Ciência** e **Filosofia** (sem misturar evidência empírica com exame filosófico), registra sua **Reflexão Pessoal** e acompanha a **Jornada da Pergunta** ao longo do tempo.

> **Cuidado e Responsabilidade:** O NEXUS é um ambiente pessoal de investigação, educação e autoconhecimento. Ele **não** realiza diagnósticos clínicos, **não** substitui psicólogos ou psiquiatras e **não** sugere que depressão ou outros quadros clínicos se resolvam apenas com reflexão.

---

## 1. Estrutura do Projeto

```text
├── public/
│   ├── manifest.webmanifest          # Configuração PWA instalável
│   └── nexus-icon.svg                # Identidade visual NEXUS
├── supabase/
│   └── migrations/
│       ├── 001_initial_schema.sql    # Tabelas, índices, triggers e políticas RLS
│       ├── 002_storage_policies.sql  # Bucket privado e políticas de Storage
│       └── 003_neurons_schema.sql    # Neurônios de pergunta, jornada e conexões neurais
├── src/
│   ├── components/
│   │   ├── capture/QuickCaptureModal.tsx
│   │   ├── common/{ConfirmModal,EmptyState,StageBadge,VerificationBadge}.tsx
│   │   ├── layout/AppLayout.tsx
│   │   ├── neurons/NeuronDetailModal.tsx
│   │   ├── notes/{MarkdownEditor,NoteEditorModal}.tsx
│   │   └── search/GlobalSearchModal.tsx
│   ├── contexts/
│   │   ├── AuthContext.tsx           # Autenticação Supabase e detecção de modo
│   │   ├── NexusDataContext.tsx      # Estado reativo, CRUD e métricas reais
│   │   ├── ThemeContext.tsx          # Tema escuro (#0B1020) e tema claro
│   │   └── ToastContext.tsx          # Feedback visual de sucesso/erro
│   ├── data/demoSeed.ts              # Base demonstrativa local claramente identificada
│   ├── lib/constants.ts              # Estágios, verificação, categorias e relações
│   ├── pages/
│   │   ├── AuthPage.tsx              # Login, cadastro e recuperação de senha
│   │   ├── DashboardPage.tsx         # Visão geral, neurônios ativos e evolução
│   │   ├── NeuronsPage.tsx           # Neurônios de investigação e 5 dimensões
│   │   ├── QuickCapturePage.tsx      # Captura rápida completa
│   │   ├── LibraryPage.tsx           # Biblioteca, Favoritos e Arquivados
│   │   ├── KnowledgeMapPage.tsx      # Grafo interativo com Cytoscape.js + Backlinks
│   │   ├── InsightsPage.tsx          # Insights com destaque dourado sutil
│   │   ├── JournalPage.tsx           # Diário intelectual por data
│   │   ├── ProjectsPage.tsx          # Projetos, tarefas e vínculos
│   │   └── SettingsPage.tsx          # Perfil, tema, armazenamento e exportação
│   ├── services/
│   │   ├── nexusRepository.ts        # Abstração Supabase PostgreSQL / Local Demo
│   │   └── supabaseClient.ts         # Inicialização segura via variáveis VITE_*
│   ├── test/                         # Testes automatizados (Vitest + Testing Library)
│   ├── types/nexus.ts                # Tipagem TypeScript completa
│   └── utils/{date,export,validation}.ts
├── .env.example
├── package.json
└── vite.config.ts
```

---

## 2. Como Executar Localmente

1. Instale as dependências:
   ```bash
   npm install
   ```
2. Inicie o servidor de desenvolvimento:
   ```bash
   npm run dev
   ```
3. Para compilar e validar TypeScript + bundle de produção:
   ```bash
   npm run build
   ```
4. Para executar os testes automatizados:
   ```bash
   npm test
   ```

> **Sem Supabase configurado:** o NEXUS inicia automaticamente no **Modo Demonstração Local** (persistência em `localStorage` do navegador, claramente identificada no topo da interface), sem fingir sincronização em nuvem.

---

## 3. Como Configurar o Supabase (Persistência Real em Nuvem)

1. Crie um projeto gratuito no [Supabase](https://supabase.com/).
2. No **SQL Editor** do Supabase, execute na ordem:
   - `supabase/migrations/001_initial_schema.sql`
   - `supabase/migrations/002_storage_policies.sql`
   - `supabase/migrations/003_neurons_schema.sql`
3. Copie `.env.example` para `.env.local`:
   ```env
   VITE_SUPABASE_URL=https://SEU-PROJETO.supabase.co
   VITE_SUPABASE_ANON_KEY=SUA-CHAVE-ANON-PUBLICA
   ```
   > **Segurança:** nunca coloque a chave `service_role` no frontend. Todas as tabelas e o bucket `nexus-attachments` utilizam políticas **RLS (Row Level Security)** garantindo que cada usuário acesse apenas os próprios registros (`auth.uid()`).
4. Reinicie o `npm run dev` e crie sua conta na tela `/auth`.

---

## 4. Procedimento de Backup e Exportação

- Acesse **Configurações → Exportação, Backup e Autonomia dos Dados**.
- Clique em **Exportar JSON completo** para gerar um arquivo com todas as notas, metadados, estágios, verificações de fontes, conexões (`note_links`), insights, projetos, tarefas e diário.
- Clique em **Exportar Markdown** para obter uma versão legível e portável para qualquer editor de texto ou repositório Git.
- Recomenda-se realizar exportações periódicas semanais ou sempre após grandes sessões de pesquisa.

---

## 5. Publicação (Deploy)

1. Configure `VITE_SUPABASE_URL` e `VITE_SUPABASE_ANON_KEY` nas variáveis de ambiente da sua plataforma (Vercel, Netlify ou Cloudflare Pages).
2. Configure o comando de build como `npm run build` e diretório de saída `dist`.
3. Adicione o domínio publicado em **Authentication → URL Configuration → Redirect URLs** no painel do Supabase.

---

## 6. Funcionalidades Concluídas vs. Evoluções Futuras

### Concluídas nesta versão (v1.0)
- Layout responsivo completo com menu lateral recolhível, menu mobile e barra superior.
- Tema escuro profundo (`#0B1020`) e tema claro.
- Autenticação (cadastro, login, logout, recuperação de senha) e proteção de rotas com Supabase.
- Schema PostgreSQL completo (`profiles`, `notes`, `tags`, `note_tags`, `note_links`, `projects`, `project_tasks`, `daily_entries`, `attachments`, `insights`) com RLS e Storage privado.
- Visão geral com estatísticas reais do banco e gráfico **"Sua evolução intelectual"**.
- Captura rápida (atalho `Alt+N` e página dedicada) para textos, ideias, links, imagens, PDFs e arquivos.
- Biblioteca de conhecimento (lista e grade, filtros, ordenação, favoritos, arquivados, exclusão com confirmação, editor Markdown com visualização formatada).
- Sistema de classificação manual (`DADO → INFORMAÇÃO → CONHECIMENTO → INSIGHT → SABEDORIA`).
- Sistema independente de verificação de fontes (`Não verificado`, `Em verificação`, `Verificado`, `Contestado`) com nível de confiança.
- Mapa do Conhecimento interativo com **Cytoscape.js** (zoom, arrastar, centralizar, tela cheia, busca, filtros, criação/remoção manual de conexões e painel de **backlinks**).
- Insights (destaque dourado sutil), Diário Intelectual (calendário + histórico + vínculos), Projetos (cartões/lista + tarefas).
- Busca Universal (`Ctrl+K`) com filtros e destaque dos termos encontrados.
- Exportação completa em JSON e Markdown + visualização de espaço de armazenamento.

### Evoluções futuras preparadas na arquitetura
- Busca semântica por embeddings (`pgvector`).
- Assistente e resumos via API real configurada pelo usuário.
- Sugestão automática de conexões e detecção de conceitos recorrentes.
- Revisão periódica (repetição espaçada) e sincronização offline avançada.
