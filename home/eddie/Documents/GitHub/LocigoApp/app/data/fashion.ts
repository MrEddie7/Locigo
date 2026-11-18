import { StyleSheet, Text, View, TouchableOpacity, Image, ScrollView, TextInput, ActivityIndicator } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import {
  FashionCategory,
  Decade,
  FashionItem,
  GalleryFilters,
} from "../types/fashion";
import { colors, styles, FONT_SIZE, SPACING } from "../theme/styles";
import { StackNavigationProp } from "@react-navigation/stack";

// ============================
// Dados de demonstração
// ============================

// Ícones nativos do Material (como no app original)
export const CATEGORIAS = [
  { value: FashionCategory.Roupas, label: "Roupas", icone: "checkroom" },
  { value: FashionCategory.Armaduras, label: "Armaduras", icone: "shield" },
  { value: FashionCategory.AcessóriosCivis, label: "Acessórios Civis", icone: "watch" },
  { value: FashionCategory.AcessóriosMilitares, label: "Acessórios Militares", icone: "flight" },
];

export const DECadas = [
  { value: Decade.Todas, label: "Todas" },
  { value: Decade.Anos20, label: "Anos 20" },
  { value: Decade.Anos30, label: "Anos 30" },
  { value: Decada.Anos40, label: "Anos 40" },
  { value: Decade.Anos50, label: "Anos 50" },
  { value: Decade.Anos60, label: "Anos 60" },
  { value: Decade.Anos70, label: "Anos 70" },
  { value: Decade.Anos80, label: "Anos 80" },
  { value: Decade.Anos90, label: "Anos 90" },
  { value: Decade.Anos00, label: "Anos 2000" },
  { value: Decade.Anos10, label: "Anos 2010" },
  { value: Decade.Anos20, label: "Anos 2020" },
];

// Seed de peças
export const PECAS: FashionItem[] = [
  {
    id: "1",
    nome: "Camisa Social Anos 20",
    decada: Decade.Anos20,
    anoInicio: 1920,
    anoFim: 1929,
    categoria: FashionCategory.Roupas,
    descricao: "Camisa social estilosa com alça estreita e calças largas, marcando a era das flappers.",
    detalhes: "Tecido de algodão, detalhe em boutonnoir. Estilo jazz, movimento e liberdade.",
    origem: "EUA",
    elegancia: 4,
    popularidade: 92,
  },
  {
    id: "2",
    nome: "Saia Fringe Anos 60",
    decada: Decade.Anos60,
    anoInicio: 1960,
    anoFim: 1969,
    categoria: FashionCategory.Roupas,
    descricao: "Saia miniplé com volume, símbolo da libertadora dos anos 60.",
    detalhes: "Tecido de poliéster, retalhos fringe ao redor. Cor: carmim e branco.",
    origem: "França",
    elegancia: 3,
    popularidade: 95,
  },
  {
    id: "3",
    nome: "Casaco Motif Anos 40",
    decada: Decade.Anos40,
    anoInicio: 1940,
    anoFim: 1949,
    categoria: FashionCategory.Roupas,
    descricao: "Casaco de lã com padrão geométrico, traje de trabalho e festa.",
    detalhes: "Peças de lã, ferramentas de costura. Padrão faixa diagonal.",
    origem: "Inglaterra",
    elegancia: 5,
    popularidade: 88,
  },
  {
    id: "4",
    nome: "Calça Corrente Anos 50",
    decada: Decade.Anos50,
    anoInicio: 1950,
    anoFim: 1959,
    categoria: FashionCategory.Roupas,
    descricao: "Calça jeans com amarrado de corrente, estilo rebellionista.",
    detalhes: "Algodão, cor automaticamente. Amarração com corrente metálica.",
    origem: "EUA",
    elegancia: 3,
    popularidade: 90,
  },
  {
    id: "5",
    nome: "Bota Angra Anos 70",
    decada: Decade.Anos70,
    anoInicio: 1970,
    anoFim: 1979,
    categoria: FashionCategory.Roupas,
    descricao: "Bota de folha única com solado resistente, chic e prática.",
    detalhes: "Couro trinchado, solado em borracha. Cor: preto e marrom.",
    origem: "Alemanha",
    elegancia: 4,
    popularidade: 85,
  },
  {
    id: "6",
    nome: "Relógio Anos 80",
    decada: Decade.Anos80,
    anoInicio: 1980,
    anoFim: 1989,
    categoria: FashionCategory.AcessóriosCivis,
    descricao: "Relógio de pulso grande com face colorida e corrente de silicone.",
    detalhes: "Plástico e metal, cronômetro embutido. Cor: branco e vermelho.",
    origem: "Suíça",
    elegancia: 3,
    popularidade: 96,
  },
  {
    id: "7",
    nome: "Colar Petalas Anos 50",
    decada: Decade.Anos50,
    anoInicio: 1950,
    anoFim: 1959,
    categoria: FashionCategory.AcessóriosCivis,
    descricao: "Colar em pétalas de pérola, símbolo de femininidade dos anos 50.",
    detalhes: "Pérola, fio de seda. Detalhe refinado em ouro.",
    origem: "Itália",
    elegancia: 5,
    popularidade: 82,
  },
  {
    id: "8",
    nome: "Corrente Militar Anos 20",
    decada: Decade.Anos20,
    anoInicio: 1920,
    anoFim: 1929,
    categoria: FashionCategory.AcessóriosMilitares,
    descricao: "Corrente de cinto de military com talhas, usada por oficiais.",
    detalhes: "Aço, ferro, talhas metálicas. Peso: 320g.",
    origem: "Reino Unido",
    elegancia: 4,
    popularidade: 78,
  },
  {
    id: "9",
    nome: "Capacete Anos 14",
    decada: Decade.Anos14,
    anoInicio: 1300,
    anoFim: 1400,
    categoria: FashionCategory.AcessóriosMilitares,
    descricao: "Capacete de aço, símbolo da cavalaria medieval.",
    detalhes: "Aço, metal fundido. Peso: 5kg.",
    origem: "França",
    elegancia: 2,
    popularidade: 88,
  },
  {
    id: "10",
    nome: "Jaqueta de Milícia Anos 90",
    decada: Decade.Anos90,
    anoInicio: 1990,
    anoFim: 1999,
    categoria: FashionCategory.AcessóriosMilitares,
    descricao: "Jaqueta de milícia com buchin e cordões, estilo otomano.",
    detalhes: "Algodão, seda, couro. Cor: vermelho e branco.",
    origem: "Império Otomano",
    elegancia: 3,
    popularidade: 80,
  },
  {
    id: "11",
    nome: "Teca de Guerra Anos 30",
    decada: Decade.Anos30,
    anoInicio: 1930,
    anoFim: 1939,
    categoria: FashionCategory.AcessóriosMilitares,
    descricao: "Teca de guerra, equipamento de fuzilaria.",
    detalhes: "Aço, latão, espinha de peixe. Peso: 2kg.",
    origem: "Japão",
    elegancia: 2,
    popularidade: 75,
  },
  {
    id: "12",
    nome: "Viveira Anos 70",
    decada: Decade.Anos70,
    anoInicio: 1970,
    anoFim: 1979,
    categoria: FashionCategory.AcessóriosCivis,
    descricao: "Viveira de couro, utilizado por soldados e policiais.",
    detalhes: "Couro, cadeado metálico. Cor: marrom e dourado.",
    origem: "Suíça",
    elegancia: 3,
    popularidade: 84,
  },
];

export const ORIGENS = ["EUA", "França", "Inglaterra", "Itália", "Alemanha", "Suíça", "Japão", "Império Otomano", "Coreia", "Brasil"];

// ============================
// Repositório de dados
// ============================

let _pecasCache: FashionItem[] | null = null;
let _decadasCache: string[] | null = null;

export const FabricaDados = {
  get todas(): FashionItem[] {
    if (_pecasCache) return _pecasCache;
    _pecasCache = [...PECAS];
    return _pecasCache;
  },

  get decadas(): string[] {
    if (_decadasCache) return _decadasCache;
    const set = new Set<string>();
    this.todas.forEach((p) => set.add(p.decada));
    _decadasCache = Array.from(set).sort();
    return _decadasCache;
  },

  get porCategoria(): Record<string, FashionItem[]> {
    const map: Record<string, FashionItem[]> = {};
    this.todas.forEach((p) => {
      if (!map[p.categoria]) map[p.categoria] = [];
      map[p.categoria].push(p);
    });
    return map;
  },

  filtra(filtros: GalleryFilters): FashionItem[] {
    return this.todas.filter((p) => {
      if (filtros.decada && filtros.decada !== Decada.Todas && p.decada !== filtros.decada) return false;
      if (filtros.categoria && p.categoria !== filtros.categoria) return false;
      if (filtros.busca.trim()) {
        const q = filtros.busca.toLowerCase();
        const match =
          p.nome.toLowerCase().includes(q) ||
          p.descricao.toLowerCase().includes(q) ||
          p.origem.toLowerCase().includes(q) ||
          p.decada.toLowerCase().includes(q);
        if (!match) return false;
      }
      return true;
    });
  },
};

// ============================
// Helpers de formatação
// ============================

export function formataDecada(valor: string): string {
  if (valor === Decada.Todas) return "Todas";
  return valor;
}

export function formataFaixa(anoInicio: number, anoFim: number): string {
  return `${anoInicio} - ${anoFim}`;
}

export function formataPopularidade(valor: number): string {
  return `${valor}%`;
}
