export enum FashionCategory {
  Roupas = "Roupas",
  Armaduras = "Armaduras",
  AcessóriosCivis = "Acessórios Civis",
  AcessóriosMilitares = "Acessórios Militares",
}

export enum Decade {
  Todas = "Todas",
  Anos20 = "Anos 20",
  Anos30 = "Anos 30",
  Anos40 = "Anos 40",
  Anos50 = "Anos 50",
  Anos60 = "Anos 60",
  Anos70 = "Anos 70",
  Anos80 = "Anos 80",
  Anos90 = "Anos 90",
  Anos00 = "Anos 2000",
  Anos10 = "Anos 2010",
  Anos20 = "Anos 2020",
}

export interface FashionItem {
  id: string;
  nome: string;
  decada: string;
  anoInicio: number;
  anoFim: number;
  categoria: FashionCategory;
  descricao: string;
  detalhes: string;
  imagem: string; // chave de imagem local
  origem: string;
  elegancia: number; // 1-5
  popularidade: number; // 0-100
}

export interface GalleryFilters {
  decada: string | null;
  categoria: FashionCategory | null;
  busca: string;
}
