<p align="center">
  <img src="assets/logo.png" alt="Logo do Locigo" width="220" />
</p>

<h1 align="center">Locigo — Evolução da Moda</h1>

<p align="center">Aplicativo mobile que apresenta a evolução da moda através das décadas.</p>

Com autenticação, galeria de peças e detalhes históricos de cada item, o Locigo convida o usuário a explorar como roupas, armaduras e acessórios evoluíram do século XIV aos dias atuais.

Construído com **Expo**, **React Native** e **TypeScript**, com identidade visual escura em rosa, roxo e azul.

> 🚧 **Status: em desenvolvimento.** A estrutura visual, as telas e os dados de demonstração já estão no repositório; a integração com o Firebase e alguns ajustes de tipagem/navegação ainda estão pendentes (veja [Roadmap](#roadmap)).

![Expo](https://img.shields.io/badge/Expo-SDK%2058-000020?logo=expo&logoColor=white)
![React Native](https://img.shields.io/badge/React%20Native-0.88-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-6.0-3178C6?logo=typescript&logoColor=white)
![Licença](https://img.shields.io/badge/licen%C3%A7a-a%20definir-lightgrey)

## 📱 Telas

| | | |
|:---:|:---:|:---:|
| ![Tela 1](docs/screenshots/screenshot-1.png) | ![Tela 2](docs/screenshots/screenshot-2.png) | ![Tela 3](docs/screenshots/screenshot-3.png) |

## ✨ Funcionalidades

- **Login e cadastro** — telas de autenticação com formulários estilizados e aviso de conexão.
- **Galeria** — grade de peças com filtros por **década** e **categoria**, além de busca textual por nome, descrição, origem ou época.
- **Detalhe da peça** — imagem de destaque, período histórico, categoria, origem, nível de elegância, popularidade, descrição e detalhes históricos.
- **Tema escuro** — paleta centralizada em `app/theme/colors.ts`.
- **Dados de demonstração** — peças cadastradas localmente em `app/data/fashion.ts`, sem necessidade de backend para navegar.

## 🛠️ Tecnologias

| Camada | Tecnologia |
|---|---|
| Plataforma | Expo SDK 58 |
| UI | React Native 0.88 + React 19 |
| Linguagem | TypeScript 6 |
| Navegação | React Navigation (native stack + bottom tabs) |
| Autenticação | Firebase Authentication |
| Build/distribuição | EAS Build |

## 📂 Estrutura do projeto

```text
.
├── App.ts                    # Ponto de entrada (registerRootComponent)
├── app/
│   ├── App.tsx               # Providers e composição raiz
│   ├── index.ts              # Exportações públicas do módulo
│   ├── components/           # CategoryChip, DecadeChip, FashionCard, EmptyState
│   ├── data/                 # Seed de peças e repositório de dados
│   ├── navigation/           # Stack, tabs, AuthGuard e AuthViewModel
│   ├── screens/              # Login, Register, Home, Gallery e Detail
│   ├── services/             # Configuração do Firebase
│   ├── theme/                # Cores, fontes, espaçamentos e estilos
│   └── types/                # Tipos e enums (FashionItem, Decade, FashionCategory)
├── assets/                   # Logo, ícone, splash e favicon do app
├── docs/screenshots/         # Capturas de tela usadas neste README
├── app.json                  # Configuração do Expo
├── eas.json                  # Perfis de build do EAS
└── tsconfig.json
```

## 🚀 Como rodar

### Pré-requisitos

- Node.js 20 ou superior
- npm
- Expo Go no celular, ou um emulador Android/iOS

### Passos

```bash
# 1. Clone o repositório
git clone https://github.com/MrEddie7/Locigo.git
cd Locigo

# 2. Instale as dependências
npm install

# 3. Inicie o servidor de desenvolvimento
npx expo start
```

Atalhos disponíveis:

```bash
npm run android   # abre no Android
npm run ios       # abre no iOS
npm run web       # abre no navegador
npm run typecheck # verifica os tipos com TypeScript
```

## 🔥 Configuração do Firebase

As credenciais ficam em `app/services/firebase.ts` e estão com **placeholders**. Para usar um projeto Firebase real:

1. Crie um projeto no [console do Firebase](https://console.firebase.google.com/).
2. Ative o provedor **E-mail/senha** em *Authentication*.
3. Preencha as chaves em `app/services/firebase.ts` (ou use variáveis de ambiente).

> ⚠️ Nunca commite chaves reais nem arquivos `.env` com segredos. O `.gitignore` já ignora `.env` e `.env*.local`.

## 🗺️ Roadmap

- [x] Estrutura visual e telas (login, cadastro, home, galeria, detalhe)
- [x] Paleta de cores e tema escuro
- [x] Dados de demonstração de peças
- [ ] Corrigir imports/tipagem (`theme/styles`, `firebase`, navegação)
- [ ] Integrar o Firebase Authentication de verdade
- [ ] Adicionar imagens reais das peças
- [ ] Testes automatizados
- [ ] Build de produção com EAS

## 📝 Origem

Projeto inspirado no **appmoda** (Kotlin/Android com Jetpack Compose), redesenhado para React Native com foco em uma experiência mobile multiplataforma.

## 👤 Autor

**Eduardo Cavalcante de Brito** ([@MrEddie7](https://github.com/MrEddie7))

---

Se este projeto te ajudou de alguma forma, deixe uma ⭐ no repositório!
