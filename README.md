<p align="center">
  <img src="assets/logo.png" alt="Logo do Locigo" width="220" />
</p>

<h1 align="center">Locigo — Guia Turístico e Histórico Interativo</h1>

<p align="center">Explore São Paulo pelo mapa, descubra curiosidades históricas e deixe o acaso escolher o próximo destino.</p>

O Locigo é um guia turístico e histórico para dispositivos móveis. Conforme o usuário se movimenta pela cidade, o aplicativo destaca os pontos de interesse mais próximos, exibe a foto e o nome do monumento mais perto do GPS e dispara notificações locais com curiosidades históricas ao entrar no raio de um ponto cadastrado.

Construído com **Expo**, **React Native** e **TypeScript**, com identidade visual escura em azul-marinho e ciano.

![Expo](https://img.shields.io/badge/Expo-SDK%2058-000020?logo=expo&logoColor=white)
![React Native](https://img.shields.io/badge/React%20Native-0.88-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-6.0-3178C6?logo=typescript&logoColor=white)
![Plataformas](https://img.shields.io/badge/plataformas-Android%20%7C%20iOS-3DDC84)

## Conceitos atendidos

### Localização e mapas

O mapa é renderizado com `react-native-maps` e centralizado em São Paulo. Cada ponto de interesse possui um marcador personalizado com cor e ícone de acordo com a categoria:

| Categoria | Cor | Ícone |
|---|---|---|
| Museus | Roxo | Banco/museu |
| Parques | Verde | Árvore |
| Monumentos | Amarelo | Castelo |

O usuário pode filtrar os marcadores por categoria, tocar em um ponto para ver o cartão-resumo e abrir a tela completa de detalhes.

### Notificações

Enquanto o aplicativo está aberto, a posição do usuário é acompanhada por `watchPositionAsync`. Quando ele entra em um raio de **300 metros** de um ponto cadastrado, uma notificação local é disparada com uma curiosidade histórica daquele local.

Cada ponto tem um intervalo de espera de 10 minutos entre notificações, para evitar avisos repetidos. Tocar na notificação abre o mapa com o ponto selecionado.

### Widget

Um card fixo no topo do mapa funciona como widget do aplicativo. Ele mostra a foto, o nome, a categoria e a distância do ponto turístico mais próximo, calculada a partir da posição atual do GPS. O card também indica se as notificações estão ativas e permite abrir os detalhes do ponto.

### Sensores

O acelerômetro é lido com `expo-sensors`. Ao agitar o aparelho, o aplicativo sorteia um ponto turístico e centraliza o mapa nele, exibindo um aviso de "Ponto surpresa". O botão de dado na tela faz o mesmo sorteio para facilitar testes em emuladores, que não possuem acelerômetro real.

## Pontos cadastrados

O aplicativo inclui 13 pontos reais de São Paulo, com foto, endereço, ano, descrição e curiosidade.

| Ponto | Categoria | Ano | Localização |
|---|---|---|---|
| MASP — Museu de Arte de São Paulo | Museu | 1947 | Av. Paulista, Bela Vista |
| Parque Ibirapuera | Parque | 1954 | Vila Mariana |
| Catedral da Sé | Monumento | 1954 | Praça da Sé, Centro |
| Edifício Copan | Monumento | 1966 | Av. Ipiranga, República |
| Mercado Municipal de São Paulo | Monumento | 1933 | Rua da Cantareira, Centro |
| Estação da Luz e Museu da Língua Portuguesa | Museu | 1901 | Praça da Luz, Bom Retiro |
| Museu do Ipiranga | Museu | 1895 | Ipiranga |
| Theatro Municipal de São Paulo | Monumento | 1911 | Praça Ramos de Azevedo, Centro |
| Pateo do Collegio | Monumento | 1554 | Centro |
| Parque Trianon | Parque | 1892 | Jardins |
| Pinacoteca de São Paulo | Museu | 1905 | Praça da Luz, Bom Retiro |
| Farol Santander | Monumento | 1947 | Rua João Brícola, Centro |
| Parque Villa-Lobos | Parque | 1989 | Vila Hamburguesa |

Os dados ficam em `src/data/pois.ts`. Para adicionar um ponto, basta incluir um novo objeto na lista `POIS` e uma imagem correspondente em `assets/pois/`.

## Tecnologias

| Camada | Tecnologia |
|---|---|
| Plataforma | Expo SDK 58 |
| UI | React Native 0.88 + React 19 |
| Linguagem | TypeScript 6 |
| Navegação | React Navigation (native stack) |
| Mapas | react-native-maps 1.29 |
| Localização | expo-location |
| Notificações | expo-notifications (notificações locais) |
| Sensores | expo-sensors (acelerômetro) |
| Ícones | @expo/vector-icons (Material Community Icons) |

## Estrutura do projeto

```text
.
├── App.tsx                       # Providers e composição raiz
├── index.ts                      # registerRootComponent
├── src/
│   ├── components/               # Filtro, widget, cartão de ponto e marcador
│   ├── data/
│   │   └── pois.ts               # Pontos turísticos e raio de proximidade
│   ├── hooks/
│   │   ├── useUserLocation.ts            # Permissão e acompanhamento do GPS
│   │   ├── useProximityNotifications.ts  # Detecção de proximidade e avisos
│   │   └── useShakeToExplore.ts          # Leitura do acelerômetro
│   ├── navigation/
│   │   └── RootNavigator.tsx     # Stack do mapa e dos detalhes
│   ├── screens/
│   │   ├── MapScreen.tsx         # Mapa, filtros, widget e sorteio
│   │   └── PoiDetailScreen.tsx   # Foto, história, curiosidade e rota
│   ├── services/
│   │   └── notifications.ts      # Canal, permissão e notificação local
│   ├── theme/
│   │   └── theme.ts              # Cores, espaçamentos e tipografia
│   ├── types/
│   │   └── poi.ts                # Tipos de ponto e categoria
│   └── utils/
│       └── geo.ts                # Distância, formatação e rota
├── assets/
│   ├── logo.png, icon.png, adaptive-icon.png, splash-icon.png
│   └── pois/                     # Fotos dos 13 pontos turísticos
├── app.json                      # Configuração do Expo e permissões
└── tsconfig.json
```

## Como rodar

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
npm start
```

Atalhos disponíveis:

```bash
npm run android   # abre no Android
npm run ios       # abre no iOS
npm run typecheck # verifica os tipos com TypeScript
```

## Permissões

O aplicativo solicita duas permissões:

- **Localização em primeiro plano** (`expo-location`): usada para calcular distâncias, posicionar o marcador do usuário e detectar proximidade.
- **Notificações** (`expo-notifications`): usada para exibir a curiosidade histórica ao se aproximar de um ponto.

As mensagens de permissão estão configuradas em `app.json`, nos plugins `expo-location` e `expo-notifications` e no campo `ios.infoPlist.NSLocationWhenInUseUsageDescription`.

Se a permissão de localização for negada, o mapa continua funcionando e o widget exibe um botão para solicitar a permissão novamente.

## Como testar

### Localização

No celular, basta caminhar ou usar um trajeto simulado. Em emuladores:

- **Android Emulator:** abra *Extended controls > Location* e informe uma coordenada próxima a um ponto. Exemplo, o MASP: `-23.561414, -46.655881`.
- **iOS Simulator:** use *Features > Location > Custom Location*.

Para testar a notificação, entre no raio de 300 metros de um ponto. O primeiro aviso é imediato; os próximos para o mesmo ponto respeitam o intervalo de 10 minutos.

### Sensor de agitação

O acelerômetro só existe em aparelhos físicos. Em emuladores, use o botão de dado no mapa para executar o mesmo sorteio de "Ponto surpresa".

## Limitações conhecidas

- As notificações de proximidade funcionam **somente com o aplicativo aberto**, pois usam a localização em primeiro plano. Geofencing em segundo plano exigiria um development build com `expo-task-manager` e permissões adicionais de localização em segundo plano.
- Notificações remotas (push) não funcionam no Expo Go. Este projeto usa apenas notificações locais.
- O mapa funciona no Expo Go. Um build autônomo para Android precisa de uma chave da API do Google Maps configurada em `app.json`, em `android.config.googleMaps.apiKey`.
- O aplicativo é otimizado para Android e iOS; não há suporte a navegador.
- As distâncias usam a fórmula de Haversine e a precisão do GPS do aparelho, portanto podem variar alguns metros.

## Fotos e créditos

As fotos dos pontos turísticos foram obtidas no Wikimedia Commons e recortadas em 900 x 600 para uso no aplicativo. Os arquivos originais estão listados abaixo; cada um mantém a licença indicada em sua página no Commons.

| Ponto | Arquivo no Wikimedia Commons |
|---|---|
| MASP | Vista aérea de la Avenida Paulista de São Paulo 05.jpg |
| Parque Ibirapuera | Parque do ibirapuera visto do céu.jpg |
| Catedral da Sé | Catedral Metropolitana de Sao Paulo, Brasil.jpg |
| Edifício Copan | Copan ST.jpg |
| Mercado Municipal | ROGERIOCASSIMIRO MERCADOMUNICIPAL SAOPAULO SP (4006...).jpg |
| Estação da Luz | Luzbx.jpg |
| Museu do Ipiranga | Museu Paulista - São Paulo - 20220902164243.jpg |
| Theatro Municipal | Teatro Municipal de São Paulo 8.jpg |
| Pateo do Collegio | Pátio do Colégio in São Paulo.jpg |
| Parque Trianon | Caminhada fotográfica no Parque Trianon em 6 de setembro de 2026 07.jpg |
| Pinacoteca | 2015-02-28-Pinacoteca.jpg |
| Farol Santander | Altino Arantes Building.jpg |
| Parque Villa-Lobos | São Paulo Skyline Marginal Pinheiros.JPG |

O logo e os ícones do aplicativo fazem parte da identidade visual do projeto Locigo.

## Roadmap

- [x] Mapa com marcadores por categoria
- [x] Widget com o ponto mais próximo
- [x] Notificação local com curiosidade histórica
- [x] Sorteio de ponto turístico pelo acelerômetro
- [x] Tela de detalhes com rota e compartilhamento
- [ ] Geofencing em segundo plano com development build
- [ ] Busca textual por pontos turísticos
- [ ] Favoritos e histórico de visitas
- [ ] Testes automatizados
- [ ] Build de produção com EAS

## Autor

**Eduardo Cavalcante de Brito** ([@MrEddie7](https://github.com/MrEddie7))

---

Se este projeto te ajudou de alguma forma, deixe uma estrela no repositório.
