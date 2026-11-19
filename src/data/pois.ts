import { categoryColors } from "../theme/theme";
import type { Poi, PoiCategory, PoiCategoryId } from "../types/poi";

/** Raio (em metros) em que uma curiosidade é disparada ao se aproximar de um ponto. */
export const PROXIMITY_RADIUS_METERS = 300;

export const CATEGORIES: PoiCategory[] = [
  {
    id: "museum",
    label: "Museu",
    pluralLabel: "Museus",
    color: categoryColors.museum,
    icon: "bank",
  },
  {
    id: "park",
    label: "Parque",
    pluralLabel: "Parques",
    color: categoryColors.park,
    icon: "tree",
  },
  {
    id: "monument",
    label: "Monumento",
    pluralLabel: "Monumentos",
    color: categoryColors.monument,
    icon: "castle",
  },
];

export const categoryById = CATEGORIES.reduce(
  (acc, category) => {
    acc[category.id] = category;
    return acc;
  },
  {} as Record<PoiCategoryId, PoiCategory>,
);

export const POIS: Poi[] = [
  {
    id: "masp",
    name: "MASP — Museu de Arte de São Paulo",
    category: "museum",
    shortDescription: "O museu suspenso que virou símbolo da Avenida Paulista.",
    description:
      "Inaugurado em 1947, o MASP reúne um dos acervos mais importantes da América Latina, com obras de artistas como Portinari, Van Gogh e Renoir. O edifício projetado por Lina Bo Bardi, com o famoso vão livre, é um marco da arquitetura moderna brasileira.",
    funFact:
      "O vão livre sob o MASP tem cerca de 74 metros de extensão e foi projetado para que a cidade pudesse passar por baixo do museu.",
    address: "Av. Paulista, 1578 — Bela Vista, São Paulo",
    latitude: -23.561414,
    longitude: -46.655881,
    image: require("../../assets/pois/masp.jpg"),
    year: "1947",
  },
  {
    id: "ibirapuera",
    name: "Parque Ibirapuera",
    category: "park",
    shortDescription: "O pulmão verde de São Paulo, com museus e áreas de lazer.",
    description:
      "Inaugurado em 1954 para as comemorações do IV Centenário da cidade, o Ibirapuera tem cerca de 1,6 milhão de metros quadrados. O parque abriga o Museu de Arte Moderna, a Oca, o Auditório Ibirapuera e diversas áreas para caminhada, esporte e descanso.",
    funFact:
      "O nome Ibirapuera vem do tupi e significa “árvore apodrecida”, em referência a uma antiga área alagada da região.",
    address: "Av. Pedro Álvares Cabral — Vila Mariana, São Paulo",
    latitude: -23.587416,
    longitude: -46.657634,
    image: require("../../assets/pois/ibirapuera.jpg"),
    year: "1954",
  },
  {
    id: "catedral-se",
    name: "Catedral da Sé",
    category: "monument",
    shortDescription: "A imponente catedral neogótica no coração do centro.",
    description:
      "A Catedral Metropolitana de São Paulo foi construída ao longo de quatro décadas e concluída em 1954. Com duas torres de 92 metros e capacidade para cerca de 8 mil pessoas, é um dos principais cartões-postais do centro histórico.",
    funFact:
      "A catedral fica no ponto que marca o centro geográfico da cidade de São Paulo, o chamado “marco zero”.",
    address: "Praça da Sé — Centro, São Paulo",
    latitude: -23.55039,
    longitude: -46.63395,
    image: require("../../assets/pois/catedral-se.jpg"),
    year: "1954",
  },
  {
    id: "copan",
    name: "Edifício Copan",
    category: "monument",
    shortDescription: "A curva sinuosa de Oscar Niemeyer no centro de São Paulo.",
    description:
      "Projetado por Oscar Niemeyer e inaugurado em 1966, o Copan é um dos maiores edifícios residenciais do mundo. Sua fachada ondulada e seus mais de 1.100 apartamentos transformaram a paisagem do centro paulistano.",
    funFact:
      "O Copan tem 38 andares e mais de 1.100 apartamentos, além de lojas, restaurantes e escritórios em seus andares inferiores.",
    address: "Av. Ipiranga, 200 — República, São Paulo",
    latitude: -23.5467,
    longitude: -46.6446,
    image: require("../../assets/pois/copan.jpg"),
    year: "1966",
  },
  {
    id: "mercado-municipal",
    name: "Mercado Municipal de São Paulo",
    category: "monument",
    shortDescription: "O templo dos sabores paulistanos desde 1933.",
    description:
      "Conhecido como Mercadão, o edifício foi inaugurado em 1933 e é famoso pelos vitrais, pela arquitetura e pela variedade de frutas, temperos e comidas típicas. É parada obrigatória para provar o pastel de bacalhau e o sanduíche de mortadela.",
    funFact:
      "O vitral do Mercadão retrata a agricultura e o comércio paulistas e é um dos maiores vitrais da América Latina.",
    address: "Rua da Cantareira, 306 — Centro, São Paulo",
    latitude: -23.5419,
    longitude: -46.6293,
    image: require("../../assets/pois/mercado-municipal.jpg"),
    year: "1933",
  },
  {
    id: "estacao-luz",
    name: "Estação da Luz e Museu da Língua Portuguesa",
    category: "museum",
    shortDescription: "Arquitetura inglesa e a história viva da língua portuguesa.",
    description:
      "Inaugurada em 1901, a Estação da Luz foi construída com estruturas trazidas da Inglaterra. No antigo prédio funciona o Museu da Língua Portuguesa, que combina tecnologia, história e literatura em uma experiência interativa.",
    funFact:
      "A torre do relógio da Estação da Luz foi inspirada no Big Ben, de Londres, e a estação já foi uma das mais movimentadas da América Latina.",
    address: "Praça da Luz, 1 — Bom Retiro, São Paulo",
    latitude: -23.5353,
    longitude: -46.635,
    image: require("../../assets/pois/estacao-luz.jpg"),
    year: "1901",
  },
  {
    id: "museu-ipiranga",
    name: "Museu do Ipiranga",
    category: "museum",
    shortDescription: "O museu-monumento que conta a história da independência.",
    description:
      "O Museu Paulista da USP, conhecido como Museu do Ipiranga, foi inaugurado em 1895 no local onde Dom Pedro I proclamou a Independência do Brasil. Após uma ampla restauração, reabriu em 2022 com exposições sobre a história do país.",
    funFact:
      "O edifício foi construído para ser um monumento à Independência e fica ao lado do Parque da Independência, onde está o famoso quadro “Independência ou Morte”.",
    address: "Rua dos Patriotas, 100 — Ipiranga, São Paulo",
    latitude: -23.5856,
    longitude: -46.6095,
    image: require("../../assets/pois/museu-ipiranga.jpg"),
    year: "1895",
  },
  {
    id: "theatro-municipal",
    name: "Theatro Municipal de São Paulo",
    category: "monument",
    shortDescription: "Ópera, música e espetáculos em um palco centenário.",
    description:
      "Inaugurado em 1911, o Theatro Municipal foi inspirado na Ópera de Paris e recebeu grandes nomes da música e do ballet. A Semana de Arte Moderna de 1922, marco do modernismo brasileiro, aconteceu em seus salões.",
    funFact:
      "A Semana de Arte Moderna de 1922 foi realizada no Theatro Municipal e mudou para sempre a história da cultura brasileira.",
    address: "Praça Ramos de Azevedo — Centro, São Paulo",
    latitude: -23.5453,
    longitude: -46.6387,
    image: require("../../assets/pois/theatro-municipal.jpg"),
    year: "1911",
  },
  {
    id: "pateo-colegio",
    name: "Pateo do Collegio",
    category: "monument",
    shortDescription: "O marco de fundação de São Paulo, em 1554.",
    description:
      "O Pateo do Collegio é o local onde os jesuítas José de Anchieta e Manuel da Nóbrega fundaram a cidade de São Paulo, em 25 de janeiro de 1554. O conjunto reúne a igreja, o museu e o centro de documentação da história paulistana.",
    funFact:
      "A cidade de São Paulo nasceu de uma missão jesuíta instalada nesse ponto, que hoje é um dos lugares mais históricos do centro.",
    address: "Largo Pateo do Colégio, 2 — Centro, São Paulo",
    latitude: -23.5479,
    longitude: -46.6335,
    image: require("../../assets/pois/pateo-colegio.jpg"),
    year: "1554",
  },
  {
    id: "parque-trianon",
    name: "Parque Trianon",
    category: "park",
    shortDescription: "Uma reserva de Mata Atlântica em plena Avenida Paulista.",
    description:
      "Também conhecido como Parque Tenente Siqueira Campos, o Trianon ocupa uma área de 4,8 hectares no coração da Paulista. É um refúgio de Mata Atlântica com árvores centenárias, pássaros e trilhas curtas.",
    funFact:
      "O parque preserva um remanescente de Mata Atlântica que existia na região antes da urbanização da Avenida Paulista.",
    address: "Rua Peixoto Gomide, 949 — Jardins, São Paulo",
    latitude: -23.5629,
    longitude: -46.657,
    image: require("../../assets/pois/parque-trianon.jpg"),
    year: "1892",
  },
  {
    id: "pinacoteca",
    name: "Pinacoteca de São Paulo",
    category: "museum",
    shortDescription: "Arte brasileira em um dos prédios mais antigos da cidade.",
    description:
      "Inaugurada em 1905, a Pinacoteca ocupa o antigo edifício do Liceu de Artes e Ofícios, no bairro da Luz. Seu acervo reúne milhares de obras de artistas brasileiros, do século XIX aos dias atuais.",
    funFact:
      "O prédio da Pinacoteca foi projetado por Ramos de Azevedo e é um dos primeiros edifícios museológicos de São Paulo.",
    address: "Praça da Luz, 2 — Bom Retiro, São Paulo",
    latitude: -23.5343,
    longitude: -46.6339,
    image: require("../../assets/pois/pinacoteca.jpg"),
    year: "1905",
  },
  {
    id: "farol-santander",
    name: "Farol Santander",
    category: "monument",
    shortDescription: "Um mirante histórico com vista de 360° da cidade.",
    description:
      "Inaugurado em 1947 como sede do Banco do Estado de São Paulo, o edifício Altino Arantes é conhecido como Farol Santander. Hoje abriga exposições, um café e um mirante de onde se vê o centro e a Avenida Paulista.",
    funFact:
      "Durante décadas, o Farol Santander foi o prédio mais alto da cidade e seu topo lembra o formato de um farol.",
    address: "Rua João Brícola, 24 — Centro, São Paulo",
    latitude: -23.5463,
    longitude: -46.6345,
    image: require("../../assets/pois/farol-santander.jpg"),
    year: "1947",
  },
  {
    id: "villa-lobos",
    name: "Parque Villa-Lobos",
    category: "park",
    shortDescription: "Área verde, esportes e shows à beira do Rio Pinheiros.",
    description:
      "Inaugurado em 1989, o Parque Villa-Lobos tem cerca de 732 mil metros quadrados e oferece pistas de caminhada, ciclovia, quadras, playground e um anfiteatro a céu aberto. É um dos parques mais frequentados da zona oeste.",
    funFact:
      "O parque leva o nome do compositor Heitor Villa-Lobos e tem um dos maiores anfiteatros ao ar livre de São Paulo.",
    address: "Av. Queiroz Filho, 1365 — Vila Hamburguesa, São Paulo",
    latitude: -23.546,
    longitude: -46.725,
    image: require("../../assets/pois/villa-lobos.jpg"),
    year: "1989",
  },
];

export const poiById = POIS.reduce(
  (acc, poi) => {
    acc[poi.id] = poi;
    return acc;
  },
  {} as Record<string, Poi>,
);
