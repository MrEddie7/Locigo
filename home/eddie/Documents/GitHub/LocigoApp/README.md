# Locigo — Evolução da Moda

Aplicativo nativo **React Native (Expo)** que mostra peças de moda ao longo das décadas, do século XIV ao século XXI, com filtros por categoria e década.

Origem do projeto: `appmoda` (Kotlin/Android, Jetpack Compose), redesenhado para React Native.

---

## Estrutura visual

- **Login / Cadastro** — telas de autenticação com gradiente escuro e formulários estilizados.
- **Galeria** — lista de peças em grid 2 colunas, com chips de década e de categoria, busca e card detalhado.
- **Detalhe** — imagem de destaque, dados de época, origem, elegância, popularidade, descrição e detalhes históricos.

### Paleta de cores

| Uso | Cor | Hex |
|---|---|---|
| Acento principal | Rosa | `#E94560` |
| Secundário | Roxo | `#533483` |
| Terciário | Azul escuro | `#0F3460` |
| Fundo | Escuro | `#121223` |
| Superfície | Muito escuro | `#1A1A2E` |
| Card | Azul-azulado | `#1E2A4A` |
| Texto | Branco | `#FFFFFF` |
| Texto secundário | Cinza claro | `#BBBBBB` |
| Texto terciário | Cinza médio | `#888888` |
| Erro | Rosa | `#E94560` |

## Estrutura do projeto

```
app/
  theme/          # Cores, tamanhos e espaçamentos globais
  types/          # Interfaces de dados (FashionItem, etc.)
  data/           # Seed de peças e repositório de dados
  components/     # CategoryChip, DecadeChip, FashionCard, EmptyState
  screens/        # LoginScreen, RegisterScreen, GalleryScreen, DetailScreen
  navigation/     # Stack, tabs e AuthGuard
  App.tsx         # Providers e navegação raiz
```

## Rodando o app

```bash
# Instalar dependências
npm install

# Rodar no Android
npx expo start --android

# Rodar no iOS
npx expo start --ios

# Rodar no navegador
npx expo start --web

# Tipo-check
npm run typecheck
```

## Pré-requisitos

- Node.js 20+
- Android Studio (para Android) ou Xcode (para iOS)
- Emulador ou dispositivo físico

## Dados de demonstração

As peças são dados locais de demonstração (`data/fashion.ts`). No app final,
o repositório seria substituído por uma API ou Firestore.
