// Public exports de tipos de navegação
export type { RootStackParamList, GalleryTabParamList } from "./navigation/AppNavigator";

// Public exports de tipos de dados
export type { FashionItem, GalleryFilters, FashionCategory, Decade } from "./types/fashion";
export { FashionCategory, Decade } from "./types/fashion";
export { PECAS, CATEGORIAS, DECadas, FabricaDados, ORIGENS, formataDecada, formataFaixa } from "./data/fashion";

// Public exports de telas
export { LoginScreen } from "./screens/LoginScreen";
export { RegisterScreen } from "./screens/RegisterScreen";
export { GalleryScreen } from "./screens/GalleryScreen";
export { DetailScreen } from "./screens/DetailScreen";

// Public exports de componentes
export { FashionCard } from "./components/FashionCard";
export { CategoryChip } from "./components/CategoryChip";
export { DecadeChip } from "./components/DecadeChip";
export { EmptyState } from "./components/EmptyState";

// Public exports de navegação
export { RootNavigator, GalleryTabs, AuthGuard } from "./navigation/AppNavigator";
