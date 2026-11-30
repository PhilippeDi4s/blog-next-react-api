# The Blog

![Versão 0.1.0](https://img.shields.io/badge/vers%C3%A3o-0.1.0-2563eb)
![Linguagem principal TypeScript](https://img.shields.io/badge/linguagem-TypeScript-3178C6?logo=typescript&logoColor=white)

## Visão Geral

**Nome do pacote:** `The Blog` (versão `0.1.0`, definida em `package.json`). A interface apresenta posts publicados e páginas individuais em Markdown. Usuários autenticados podem gerenciar posts, perfil e imagens; a área administrativa oferece consultas e ações sobre usuários, posts, imagens e registros de atividade.

A aplicação é um frontend Next.js. Os dados e operações são fornecidos por uma API HTTP externa configurada por `API_URL`.

## Tecnologias Utilizadas

Versões abaixo correspondem às dependências diretas resolvidas em `package-lock.json`.

### Aplicação e interface

| Tecnologia | Versão |
|---|---:|
| Next.js | 16.1.6 |
| React | 19.2.3 |
| React DOM | 19.2.3 |
| TypeScript | 5.9.3 |
| Tailwind CSS | 4.2.1 |
| @tailwindcss/postcss | 4.2.1 |
| @tailwindcss/typography | 0.5.19 |
| lucide-react | 0.577.0 |
| @uiw/react-md-editor | 4.0.11 |
| react-imask | 7.6.1 |

### Conteúdo, validação e utilitários

| Tecnologia | Versão |
|---|---:|
| react-markdown | 10.1.0 |
| remark-gfm | 4.0.1 |
| rehype-sanitize | 6.0.0 |
| sanitize-html | 2.17.2 |
| zod | 4.3.6 |
| date-fns | 4.1.0 |
| react-toastify | 11.0.5 |
| clsx | 2.1.1 |
| tailwind-merge | 3.7.0 |
| server-only | 0.0.1 |

### Integração com backend

As consultas e mutações do servidor usam `fetch` para chamar uma API HTTP externa identificada no modelo de ambiente do projeto como NestJS. Chamadas autenticadas enviam o token de sessão no cabeçalho `Authorization: Bearer`.

### Ferramentas de desenvolvimento

| Ferramenta | Versão |
|---|---:|
| ESLint | 9.39.3 |
| eslint-config-next | 16.1.6 |
| TypeScript | 5.9.3 |
| @types/node | 20.19.33 |
| @types/react | 19.2.14 |
| @types/react-dom | 19.2.3 |
| @types/sanitize-html | 2.16.1 |
| @tailwindcss/postcss | 4.2.1 |
| drizzle-kit | 0.31.9 |
| tsx | 4.21.0 |
| knip | 6.49.0 |
| babel-plugin-react-compiler | 1.0.0 |

## Estrutura de Diretórios

A árvore mostra a aplicação e sua configuração, omitindo dependências, saídas de build e artefatos gerados.

```text
.
├── .env.local-EXAMPPLE                 # Modelo de configuração presente no repositório
├── .gitattributes                      # Normalização de finais de linha
├── .gitignore                          # Exclusões de ambiente local, dependências e builds
├── README.md                           # Documentação do projeto
├── eslint.config.mjs                   # Regras ESLint para Next.js e TypeScript
├── middleware.ts                       # Redireciona usuários sem cookie nas áreas protegidas
├── next.config.ts                      # Cache de componentes e hostname de imagens remotas
├── package-lock.json                   # Resolução reproduzível das dependências npm
├── package.json                        # Metadados, scripts e dependências
├── postcss.config.mjs                  # Integração PostCSS com Tailwind
├── tsconfig.json                       # Opções do TypeScript e alias @/* para src/*
├── public/
│   └── images/
│       └── fallback.jpg                # Imagem alternativa para falhas de carregamento
└── src/
    ├── app/                            # Rotas, layouts e Server Actions do App Router
    │   ├── (public)/                   # Grupo de páginas públicas
    │   │   ├── layout.tsx              # Cabeçalho da área pública
    │   │   ├── login/page.tsx          # Formulário de login
    │   │   ├── page.tsx                # Página inicial com posts em destaque e listagem
    │   │   ├── post/[slug]/page.tsx    # Leitura de um post pelo slug
    │   │   └── user/
    │   │       ├── new/page.tsx        # Criação de conta
    │   │       └── profile/page.tsx    # Perfil da sessão autenticada
    │   ├── actions/                    # Mutações executadas no servidor
    │   │   ├── admin/
    │   │   │   ├── image/
    │   │   │   │   ├── deleteImageActionAdmin.ts       # Exclusão administrativa de imagem
    │   │   │   │   └── get-all-images-admin-action.ts  # Consulta administrativa de imagens
    │   │   │   ├── login/
    │   │   │   │   └── force-logout-user-admin-action.ts # Encerramento administrativo de sessão
    │   │   │   ├── post/
    │   │   │   │   ├── set-post-archive-status-admin-action.ts # Arquivamento/restauração de post
    │   │   │   │   └── update-post-admin.ts            # Edição administrativa de post
    │   │   │   └── user/
    │   │   │       ├── set-user-archive-status-admin-action.ts # Arquivamento/restauração de usuário
    │   │   │       ├── set-user-block-status-admin-action.ts   # Bloqueio/desbloqueio de usuário
    │   │   │       ├── update-role-user-admin-action.ts       # Alteração de papel
    │   │   │       └── update-user-admin-action.ts             # Edição administrativa de usuário
    │   │   ├── image/
    │   │   │   ├── delete-image-action.ts          # Exclusão de imagem própria
    │   │   │   ├── get-all-images-owned-action.ts  # Consulta da galeria do usuário
    │   │   │   └── upload-image-action.ts          # Validação e envio de imagem
    │   │   ├── login/
    │   │   │   ├── login-action.ts                 # Login e criação do cookie de sessão
    │   │   │   └── logout-action.ts                # Logout e invalidação do cache de sessão
    │   │   ├── post/
    │   │   │   ├── create-post-action.ts           # Criação de post
    │   │   │   ├── delete-post-action.ts           # Exclusão de post próprio
    │   │   │   └── update-post-action.ts           # Edição de post próprio
    │   │   └── user/
    │   │       ├── create-user-action.ts           # Cadastro
    │   │       ├── delete-user-action.ts           # Exclusão da própria conta
    │   │       ├── update-user-action.ts           # Atualização do perfil
    │   │       └── update-user-password.ts         # Atualização de senha
    │   ├── admin/                      # Páginas administrativas protegidas
    │   │   ├── layout.tsx              # Verificação administrativa e menu
    │   │   ├── images/
    │   │   │   ├── page.tsx            # Pesquisa e listagem de imagens
    │   │   │   └── [id]/page.tsx       # Detalhes e edição de imagem
    │   │   ├── logs/
    │   │   │   ├── page.tsx            # Pesquisa e listagem de logs
    │   │   │   └── [id]/page.tsx       # Detalhes do log
    │   │   ├── posts/
    │   │   │   ├── page.tsx            # Pesquisa e listagem de posts
    │   │   │   └── [id]/page.tsx       # Detalhes e edição de post
    │   │   └── users/
    │   │       ├── page.tsx            # Pesquisa e listagem de usuários
    │   │       └── [id]/page.tsx       # Detalhes e edição de usuário
    │   ├── author/                     # Páginas de autoria protegidas
    │   │   ├── layout.tsx              # Verificação de sessão e menu do autor
    │   │   ├── imageGallery/page.tsx   # Galeria de imagens do autor
    │   │   └── post/
    │   │       ├── page.tsx            # Listagem de posts do autor
    │   │       ├── new/page.tsx        # Criação de post
    │   │       └── [id]/page.tsx       # Edição de post
    │   ├── error.tsx                   # Interface de recuperação de erro
    │   ├── favicon.ico                 # Ícone do site
    │   ├── globals.css                 # Estilos globais e utilitários
    │   ├── layout.tsx                  # Layout raiz, idioma, rodapé e notificações
    │   └── not-found.tsx               # Página 404
    ├── components/                     # Componentes de interface reutilizáveis
    │   ├── Menu/
    │   │   ├── index.tsx               # Renderização de menu
    │   │   └── types.ts                # Tipos dos itens de menu
    │   ├── SafeMarkDown/index.tsx      # Renderização sanitizada de Markdown
    │   ├── admin/                      # Listas, filtros, formulários e ações de administração
    │   │   ├── AdminList/index.tsx     # Estrutura compartilhada de listas
    │   │   ├── AdminMenu/index.tsx     # Navegação administrativa
    │   │   ├── AdminPagination/index.tsx # Paginação de resultados
    │   │   ├── ConfirmAdminActionModal/index.tsx # Confirmação de ações sensíveis
    │   │   ├── FiltersForm/index.tsx   # Base compartilhada para filtros
    │   │   ├── adminImage/
    │   │   │   ├── AdminImageList/index.tsx    # Lista de imagens
    │   │   │   ├── ImageAdminForm/index.tsx    # Formulário administrativo de imagem
    │   │   │   ├── ImageDataAdmin/index.tsx    # Dados da imagem
    │   │   │   └── ImageFiltersForm/index.tsx  # Filtros de imagem
    │   │   ├── adminLog/
    │   │   │   ├── AdminLogList/index.tsx      # Lista de logs
    │   │   │   ├── LogDataAdmin/index.tsx      # Dados de um log
    │   │   │   ├── LogFiltersForm/index.tsx    # Filtros de logs
    │   │   │   ├── logSectionStyles.ts         # Estilos das seções de log
    │   │   │   └── metadata/
    │   │   │       ├── ImageMetadata/index.tsx # Metadados de imagem
    │   │   │       ├── PostMetadata/index.tsx  # Metadados de post
    │   │   │       ├── StatusMessage/index.tsx # Mensagens de estado do log
    │   │   │       ├── UpdateMetadataSections/index.tsx # Seções de dados alterados
    │   │   │       ├── UserMetadata/index.tsx  # Metadados de usuário
    │   │   │       └── render-metadata-admin.tsx # Seleção do renderizador de metadados
    │   │   ├── adminPost/
    │   │   │   ├── AdminPostList/index.tsx     # Lista administrativa de posts
    │   │   │   ├── PostAdminForm/index.tsx     # Formulário administrativo de post
    │   │   │   ├── PostDataAdmin/index.tsx     # Dados administrativos de post
    │   │   │   └── PostFiltersForm/index.tsx   # Filtros de post
    │   │   └── adminUser/
    │   │       ├── AdminUserList/index.tsx     # Lista administrativa de usuários
    │   │       ├── UserAdminForm/index.tsx     # Formulário administrativo de usuário
    │   │       ├── UserFiltersForm/index.tsx   # Filtros de usuário
    │   │       └── UserProfileDataAdmin/index.tsx # Dados de perfil no painel
    │   ├── auth/
    │   │   ├── AuthCheck.tsx           # Verificação da sessão do autor
    │   │   └── AuthCheckAdmin.tsx      # Verificação de acesso administrativo
    │   ├── feedBack/                   # Carregamento, erros, avisos e toasts
    │   │   ├── ErrorMessage/index.tsx  # Mensagem de erro com contexto da página
    │   │   ├── NoticeHandler/index.tsx # Exibe avisos recebidos em redirecionamentos
    │   │   ├── SpinLoader/index.tsx    # Indicador de carregamento
    │   │   ├── ToastOnMount/index.tsx  # Exibe erros ao montar a página
    │   │   └── ToastifyContainer/index.tsx # Contêiner global de notificações toast
    │   ├── images/                     # Galeria, preview e ações de imagem
    │   │   ├── DeleteImageButton/index.tsx # Ação de exclusão de imagem
    │   │   ├── ImageGalleryModal/index.tsx # Galeria em modal
    │   │   ├── ImageGallerySection/index.tsx # Seção de galeria e carregamento
    │   │   ├── ImageList/index.tsx     # Lista visual de imagens
    │   │   ├── ImagePreview/index.tsx  # Preview de uma imagem
    │   │   ├── InfiniteImageGallery/index.tsx # Galeria com carregamento incremental
    │   │   └── SingleImage/index.tsx   # Exibição de uma imagem
    │   ├── layout/                     # Cabeçalhos, rodapé e contêineres recolhíveis
    │   │   ├── CollapsibleCard/index.tsx # Cartão recolhível
    │   │   ├── CollapsibleSection/index.tsx # Seção recolhível
    │   │   ├── Footer/index.tsx        # Rodapé global
    │   │   ├── Header/index.tsx        # Cabeçalho das áreas autenticadas
    │   │   └── PublicHeader/
    │   │       ├── index.tsx           # Cabeçalho público
    │   │       ├── PublicHeaderSession.tsx # Estado da sessão no cabeçalho
    │   │       ├── PublicHeaderSessionVisibility.tsx # Exibição condicional por sessão
    │   │       └── PublicUserMenu.tsx  # Menu do usuário na área pública
    │   ├── post/                       # Editor, apresentação e listagens de posts
    │   │   ├── ImageUploader/index.tsx # Upload de imagem para posts
    │   │   ├── ManagePostForm/index.tsx # Formulário de criação e edição
    │   │   ├── MarkdownEditor/index.tsx # Editor Markdown
    │   │   ├── PostDate/index.tsx      # Data do post
    │   │   ├── PostFeatured/index.tsx  # Post em destaque na página inicial
    │   │   ├── PostFormFields/index.tsx # Campos do formulário de post
    │   │   ├── PostHeading/index.tsx   # Título e cabeçalho de post
    │   │   ├── PostImage/index.tsx     # Imagem de capa
    │   │   ├── PostsList/index.tsx     # Lista pública de posts
    │   │   ├── PostsListAuthor/index.tsx # Lista de posts do autor
    │   │   ├── PostSummary/index.tsx   # Resumo de post
    │   │   ├── RelativeDateTime/index.tsx # Data relativa
    │   │   └── SinglePost/index.tsx    # Conteúdo de um post
    │   ├── ui/                         # Elementos visuais básicos e campos de formulário
    │   │   ├── BackButton/index.tsx   # Navegação de retorno
    │   │   ├── Button/index.tsx       # Botão reutilizável
    │   │   ├── Container/index.tsx    # Contêiner de layout
    │   │   ├── CopyTextButton/index.tsx # Botão para copiar texto
    │   │   ├── DefaultModal/index.tsx # Modal padrão
    │   │   ├── Heading/index.tsx      # Títulos semânticos
    │   │   ├── ImageFallback/index.tsx # Imagem alternativa
    │   │   ├── InfoMessage/index.tsx  # Mensagem informativa
    │   │   ├── InputDate/index.tsx    # Campo de data
    │   │   ├── InputPassword/index.tsx # Campo de senha
    │   │   ├── InputSelect/index.tsx  # Campo de seleção
    │   │   ├── InputText/index.tsx    # Campo de texto
    │   │   ├── InputTextArea/index.tsx # Campo de texto longo
    │   │   ├── Link/index.tsx         # Link com estilo comum
    │   │   └── ModalOverlay/
    │   │       ├── index.tsx         # Camada visual do modal
    │   │       └── styles.module.css  # Estilos da camada do modal
    │   └── user/                       # Formulários e telas de perfil e autoria
    │       ├── AuthorMenu/
    │       │   ├── index.tsx         # Menu de navegação do autor
    │       │   └── AuthorMenuClient.tsx # Interações do menu no cliente
    │       ├── CreateUserForm/index.tsx # Formulário de cadastro
    │       ├── DeletePostButton/index.tsx # Ação de exclusão de post
    │       ├── DeleteUserButton/index.tsx # Ação de exclusão de conta
    │       ├── LoginUserForm/index.tsx # Formulário de autenticação
    │       ├── UpdatePasswordForm/index.tsx # Formulário de alteração de senha
    │       ├── UpdateUserForm/index.tsx # Edição de dados do usuário
    │       ├── UserProfile/index.tsx  # Composição da tela de perfil
    │       ├── UserProfileData/index.tsx # Dados apresentados no perfil
    │       ├── UserProfileDeleteAccount/index.tsx # Exclusão de conta no perfil
    │       ├── UserProfileLogoutButton/index.tsx # Ação de logout
    │       ├── UserProfileUpdateDataForm/index.tsx # Edição do perfil
    │       └── UserProfileUpdatePasswordForm/index.tsx # Alteração de senha no perfil
    ├── lib/                            # Regras, schemas, consultas e tipos por domínio
    │   ├── auth/
    │   │   ├── session.ts              # Criação, leitura e remoção da sessão
    │   │   └── validate-action-request.ts # Validação de sessão em ações
    │   ├── forms/
    │   │   ├── get-field-errors.ts     # Erros de campo para formulários
    │   │   ├── get-form-diff.ts        # Diferenças entre estado original e editado
    │   │   └── parse-form-data.ts      # Conversão e validação de FormData
    │   ├── image/
    │   │   ├── hooks/useInfiniteImages.ts # Paginação infinita da galeria
    │   │   ├── queries/
    │   │   │   ├── admin-image.ts      # Consultas administrativas
    │   │   │   └── images.ts           # Consultas das imagens do usuário
    │   │   ├── schema.ts               # Schemas e parâmetros de imagem
    │   │   └── types/fetchImagesType.ts # Tipos de consulta de imagens
    │   ├── login/schema.ts             # Validação de dados de login
    │   ├── logs/
    │   │   ├── enums/actionType.ts     # Tipos de ação registrados
    │   │   ├── enums/entityType.ts     # Tipos de entidade registrados
    │   │   ├── queries/admin-log.ts    # Consulta de logs administrativos
    │   │   ├── schemas/log-schemas.ts  # Filtros e validação de logs
    │   │   ├── types/log-types.ts      # Tipos de atividade
    │   │   └── utils/getChangedKeys.ts # Identificação de campos alterados
    │   ├── notifications/
    │   │   ├── adminFormMessages.ts    # Mensagens de formulários administrativos
    │   │   ├── index.ts                # Exportações de notificações
    │   │   ├── notices/                # Avisos em redirecionamentos
    │   │   │   ├── index.ts            # Exportações do módulo
    │   │   │   ├── is-notice-key.ts    # Verifica chaves de aviso
    │   │   │   ├── notices.ts          # Catálogo de avisos
    │   │   │   ├── redirect-with-notice.ts # Redireciona com aviso na URL
    │   │   │   └── show-notice.ts      # Exibe aviso da navegação
    │   │   └── toast/                  # Notificações toast
    │   │       ├── index.ts           # Exportações do módulo
    │   │       └── show-message.ts     # Exibe mensagens toast
    │   ├── post/
    │   │   ├── build-post-action.ts   # Montagem de ações de post
    │   │   ├── enums/publishedFilter.ts # Filtros de publicação
    │   │   ├── queries/
    │   │   │   ├── admin-post.ts      # Consultas administrativas
    │   │   │   ├── author.ts          # Consultas do autor
    │   │   │   └── public.ts          # Consultas públicas com tags de cache
    │   │   ├── schemas.ts             # Validação e DTOs de posts
    │   │   └── usePostAdminForm.ts    # Estado do formulário administrativo
    │   ├── shared/
    │   │   ├── hooks/
    │   │   │   ├── useAdminForm.ts    # Estado comum de formulários administrativos
    │   │   │   └── useLockBodyScroll.ts # Bloqueio de rolagem em diálogos
    │   │   ├── types/
    │   │   │   ├── action.ts          # Resultados de ações
    │   │   │   ├── error.ts           # Erros de campo
    │   │   │   ├── pagination.ts      # Respostas paginadas
    │   │   │   └── query.ts           # Resultados de consultas
    │   │   └── validation/validate-id.ts # Validação de identificadores
    │   ├── sharedSchemas/
    │   │   ├── confirmAdminAction.ts  # Schemas de confirmação administrativa
    │   │   └── dateRange.ts           # Validação de intervalos de datas
    │   ├── styles/
    │   │   ├── button-style.ts        # Classes de botão
    │   │   └── input-styles.ts        # Classes de campos
    │   └── user/
    │       ├── build-user-actions.ts  # Montagem de ações de usuário
    │       ├── cache-tags.ts          # Tags de cache de sessão
    │       ├── enums/
    │       │   ├── isBlocked.ts       # Filtros de bloqueio
    │       │   ├── isDeleted.ts       # Filtros de arquivamento
    │       │   ├── roles.ts           # Papéis de usuário
    │       │   └── sessionStatus.ts   # Estados de sessão
    │       ├── queries/
    │       │   ├── admin-user.ts      # Consultas administrativas
    │       │   └── profile.ts         # Consulta do perfil autenticado
    │       ├── schemas.ts             # Validação e DTOs de usuário
    │       └── useUserAdminForm.ts    # Estado do formulário administrativo
    └── utils/                         # Helpers de integração, apresentação e validação
        ├── api-request.ts             # Cliente HTTP para API externa
        ├── async-delay.ts             # Atraso assíncrono usado em ações
        ├── authenticated-api-request.ts # Cliente HTTP com Bearer JWT
        ├── format-datetime.ts         # Formatação de datas
        ├── get-zod-error-message.ts   # Conversão de erros Zod
        ├── is-url-or-relative-path.ts # Validação de URL e caminho relativo
        └── to-query-result.ts         # Conversão do resultado HTTP para consulta
```

## Pré-requisitos e Instalação

- Node.js 20.9 ou superior, conforme o requisito da versão do Next.js resolvida no lockfile.
- npm.
- A API externa acessível pela máquina que executa o frontend.

### Desenvolvimento

Na raiz do repositório:

```bash
npm ci
cp .env.local-EXAMPPLE .env.local
npm run dev
```

Configure em `.env.local` os valores descritos na próxima seção. O arquivo é ignorado pelo Git.

### Build e execução de produção

```bash
npm ci
npm run build
npm run start
```

Configure as variáveis de ambiente antes do build e mantenha-as disponíveis no processo que executa a aplicação.

## Variáveis de Ambiente

| Variável | Obrigatória | Descrição |
|---|---|---|
| `API_URL` | Sim | URL base da API externa. O helper HTTP usa `http://localhost:3001` como fallback, mas a verificação de sessão também consulta esta variável diretamente. |
| `ALLOWED_IMAGE_HOST` | Sim para imagens remotas | Host permitido pelo otimizador de imagens do Next.js; os schemas de posts aceitam imagens remotas de `res.cloudinary.com`. |
| `NEXT_PUBLIC_ALLOWED_IMAGE_TYPES` | Sim para upload | Lista de MIME types permitidos, separados por vírgula. |
| `ALLOW_LOGIN` | Opcional | Define se o formulário de login pode autenticar. Use `1` para permitir; sem valor ou com `0`, o login fica bloqueado. |
| `LOGIN_COOKIE_NAME` | Opcional | Nome do cookie de sessão; padrão `loginSession`. |
| `NEXT_PUBLIC_IMAGE_UPLOAD_MAX_SIZE` | Opcional | Tamanho máximo do upload em bytes; padrão `921600` (900 KiB). |

Exemplo completo de `.env.example` para o frontend:

```dotenv
API_URL=http://localhost:3001
ALLOWED_IMAGE_HOST=res.cloudinary.com
ALLOW_LOGIN=1
LOGIN_COOKIE_NAME=loginSession
NEXT_PUBLIC_ALLOWED_IMAGE_TYPES=image/jpeg,image/png,image/webp
NEXT_PUBLIC_IMAGE_UPLOAD_MAX_SIZE=921600
```

## Arquitetura e Decisões Técnicas

A aplicação usa o App Router do Next.js, com layouts por área, páginas assíncronas, componentes React e Server Actions para mutações. As operações de leitura e escrita são encaminhadas do servidor para a API configurada em `API_URL`.

- **Consultas e mutações no servidor:** os módulos de integração usam `fetch`; ações autenticadas obtêm o token do cookie e enviam Bearer JWT à API.
- **Sessão:** o cookie é configurado como `httpOnly`, `secure`, `sameSite: strict` e com caminho `/`. O middleware encaminha para login as requisições GET às áreas protegidas quando o cookie não está presente; os layouts e consultas também verificam a sessão com a API.
- **Validação de entrada:** schemas Zod validam filtros e dados de formulários, além de descrever os DTOs esperados para usuários, posts e imagens. FormData é convertido antes do envio.
- **Cache:** consultas usam cache e tags do Next.js; ações de escrita revalidam tags ou caminhos relacionados.
- **Markdown:** conteúdo é sanitizado antes do envio e renderizado com suporte a Markdown e GFM com sanitização.
- **Estilo:** Tailwind CSS 4 é integrado ao PostCSS; os estilos globais habilitam a variante escura.

## Endpoints / Documentação da API

A tabela registra os caminhos consumidos pelas páginas e ações do frontend na API externa. Para a maioria das chamadas, a URL é formada por `API_URL` mais o caminho; o cliente HTTP comum tem fallback local `http://localhost:3001`.

| Método | Rota chamada | Descrição | Autenticação enviada pelo frontend |
|---|---|---|---|
| GET | `/post` | Lista posts públicos | Não |
| GET | `/post/{slug}` | Busca post público por slug | Não |
| POST | `/auth/login` | Autentica e recebe token e duração da sessão | Não |
| GET | `/auth/me` | Verifica a sessão e carrega o usuário atual | Bearer JWT |
| POST | `/auth/logout` | Encerra a sessão atual | Bearer JWT |
| POST | `/user` | Cria conta | Não |
| GET | `/user/me/profile` | Carrega perfil e contagem de posts publicados | Bearer JWT |
| PATCH | `/user/me` | Atualiza dados da própria conta | Bearer JWT |
| PATCH | `/user/me/password` | Atualiza a senha da própria conta | Bearer JWT |
| DELETE | `/user/me` | Exclui a própria conta | Bearer JWT |
| GET | `/post/me` | Lista posts do autor atual | Bearer JWT |
| POST | `/post/me` | Cria post do autor atual | Bearer JWT |
| GET | `/post/me/{id}` | Busca post do autor para edição | Bearer JWT |
| PATCH | `/post/me/{id}` | Atualiza post do autor | Bearer JWT |
| DELETE | `/post/me/{id}` | Exclui post do autor | Bearer JWT |
| GET | `/images/me?page={page}` | Lista imagens do usuário | Bearer JWT |
| POST | `/upload` | Envia imagem em multipart/form-data, campo `file` | Bearer JWT |
| DELETE | `/images/{imageId}` | Exclui imagem do usuário | Bearer JWT |
| GET | `/admin/users` | Pesquisa usuários com filtros e paginação | Bearer JWT |
| PATCH | `/admin/users/{id}/update` | Atualiza usuário pelo painel | Bearer JWT |
| PATCH | `/admin/users/{id}/promote` | Promove usuário ao papel de administrador | Bearer JWT |
| PATCH | `/admin/users/{id}/demote` | Rebaixa usuário ao papel de usuário | Bearer JWT |
| PATCH | `/admin/users/{id}/block` | Bloqueia usuário | Bearer JWT |
| PATCH | `/admin/users/{id}/unblock` | Desbloqueia usuário | Bearer JWT |
| DELETE | `/admin/users/{id}/archive` | Arquiva usuário | Bearer JWT |
| PATCH | `/admin/users/{id}/restore` | Restaura usuário arquivado | Bearer JWT |
| GET | `/admin/posts` | Pesquisa posts com filtros e paginação | Bearer JWT |
| PATCH | `/admin/posts/{id}/update` | Atualiza post pelo painel | Bearer JWT |
| DELETE | `/admin/posts/{id}` | Arquiva post | Bearer JWT |
| PATCH | `/admin/posts/{id}/restoure` | Restaura post arquivado | Bearer JWT |
| GET | `/admin/images` | Pesquisa imagens com filtros e paginação | Bearer JWT |
| DELETE | `/admin/images/{id}` | Exclui imagem pelo painel | Bearer JWT |
| GET | `/admin/activity-logs` | Pesquisa registros de atividade com filtros e paginação | Bearer JWT |
| POST | `/auth/admin/{userId}/logout` | Encerra a sessão de outro usuário pelo painel | Bearer JWT |

Os parâmetros de pesquisa são serializados na query string. Posts aceitam identificador, título, slug, autor, status de publicação, intervalo de datas e página; usuários aceitam identificador, nome, e-mail, papel, status de sessão, bloqueio, arquivamento e intervalos de datas; imagens aceitam identificador, URL, usuário e intervalo de datas; logs aceitam ação, ator, tipo e identificador da entidade, usuário afetado e intervalo de datas. As respostas paginadas consumidas pelo painel incluem dados, total, limite e página.

### Exemplos de requisição e resposta

Login:

```bash
curl -X POST "$API_URL/auth/login" \
  -H "Content-Type: application/json" \
  -d '{"email":"autor@example.com","password":"senha"}'
```

O frontend espera uma resposta no formato:

```json
{
  "accessToken": "<jwt>",
  "expiresIn": 3600
}
```

Listagem pública de posts:

```bash
curl "$API_URL/post"
```

Cada item é consumido com os campos abaixo:

```json
{
  "id": "post-id",
  "title": "Título do post",
  "slug": "titulo-do-post",
  "content": "Conteúdo em Markdown",
  "excerpt": "Resumo do post",
  "published": true,
  "createdAt": "2026-01-15T12:00:00.000Z",
  "updatedAt": "2026-01-15T12:00:00.000Z",
  "coverImage": null,
  "author": {
    "id": "user-id",
    "name": "Nome do autor",
    "email": "autor@example.com"
  },
  "deletedAt": null
}
```

Criação de post do autor:

```bash
curl -X POST "$API_URL/post/me" \
  -H "Authorization: Bearer $JWT" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Título com pelo menos dez caracteres",
    "content": "Conteúdo do post em Markdown",
    "excerpt": "Resumo com pelo menos dez caracteres",
    "coverImage": "/images/capa.jpg",
    "published": false
  }'
```

A resposta é consumida no formato de post mostrado na listagem. O frontend valida esses formatos com schemas Zod locais.

## Deploy

O build e o servidor de produção são executados pelos scripts do pacote:

```bash
npm ci
npm run build
npm run start
```

A API externa e o hostname de imagens devem estar configurados no ambiente de execução; `API_URL` também é usado durante a verificação da sessão.
