import React, { useState, useMemo } from "react";
import { View, Text, FlatList, StyleSheet, TouchableOpacity, ActivityIndicator, TextInput } from "react-native";
import { colors, styles, FONT_SIZE } from "../theme/styles";
import { FashionCategory, FashionItem, GalleryFilters, PECAS } from "../data/fashion";
import { CategoryChip } from "../components/CategoryChip";
import { DecadeChip } from "../components/DecadeChip";
import { FashionCard } from "../components/FashionCard";
import { EmptyState } from "../components/EmptyState";

type Props = {
  onSelectDecada: (decada: string | null) => void;
  onSelectCategoria: (categoria: FashionCategory | null) => void;
  onSearch: (query: string) => void;
  onItemClick: (itemId: string) => void;
  onLogout: () => void;
};

export function GalleryScreen({ onSelectDecada, onSelectCategoria, onSearch, onItemClick, onLogout }: Props) {
  const [busca, setBusca] = useState("");
  const [buscaVisivel, setBuscaVisivel] = useState(false);
  const [decadaSelecionada, setDecadaSelecionada] = useState<string | null>(null);
  const [categoriaSelecionada, setCategoriaSelecionada] = useState<FashionCategory | null>(null);

  const filtros: GalleryFilters = {
    decada: decadaSelecionada,
    categoria: categoriaSelecionada,
    busca: busca,
  };

  // Busca os decadas únicas presentes nos dados
  const decadas = useMemo(() => {
    const set = new Set<string>();
    PECAS.forEach((p) => set.add(p.decada));
    return Array.from(set).sort();
  }, []);

  // Busca as categorias únicas presentes nos dados
  const categorias = useMemo(() => {
    const set = new Set<string>();
    PECAS.forEach((p) => set.add(p.categoria));
    return Array.from(set) as FashionCategory[];
  }, []);

  const itensFiltrados = useMemo(() => PECAS.filter((p) => {
    if (filtros.decada && filtros.decada !== "Todas" && p.decada !== filtros.decada) return false;
    if (filtros.categoria && p.categoria !== filtros.categoria) return false;
    if (filtros.busca.trim()) {
      const q = filtros.busca.toLowerCase();
      const match = p.nome.toLowerCase().includes(q) || p.descricao.toLowerCase().includes(q) || p.origem.toLowerCase().includes(q) || p.decada.toLowerCase().includes(q);
      if (!match) return false;
    }
    return true;
  }), [filtros]);

  const handleBuscaChange = (texto: string) => {
    setBusca(texto);
    onSearch(texto);
  };

  const renderItem = ({ item }: { item: FashionItem }) => <FashionCard item={item} />;

  return (
    <View style={styles.flex1}>
      <View style={{ backgroundColor: colors.surface }}>
        <View style={[styles.card, { padding: styles.spacing.md }]}>
          <Text style={[styles.textHeading, { fontSize: FONT_SIZE.heading }]}>Locigo</Text>
          <Text style={[styles.textCaption, styles.textTertiary]}>Evolução da Moda</Text>
        </View>
      </View>

      <View style={{ flex: 1 }}>
        {buscaVisivel && (
          <View style={[styles.card, { padding: styles.spacing.md }]}>
            <TextInput
              style={[styles.input, styles.fullWidth]}
              placeholder="Buscar peças de moda..."
              placeholderTextColor={colors.textTertiary}
              value={busca}
              onChangeText={handleBuscaChange}
              autoFocus
            />
          </View>
        )}

        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: styles.spacing.sm, padding: styles.spacing.md }}>
          <DecadeChip
            label="Todas"
            selected={decadaSelecionada === null}
            onPress={() => onSelectDecada(null)}
          />
          {decadas.map((d) => (
            <DecadeChip
              key={d}
              label={d}
              selected={decadaSelecionada === d}
              onPress={() => onSelectDecada(d)}
            />
          ))}
        </View>

        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: styles.spacing.sm, padding: styles.spacing.md }}>
          <CategoryChip
            label="Todas"
            category={FashionCategory.Roupas}
            selected={categoriaSelecionada === null}
            onPress={() => onSelectCategoria(null)}
          />
          {categorias.map((cat) => {
            const label = cat === FashionCategory.Roupas ? "Roupas" : cat === FashionCategory.Armaduras ? "Armaduras" : cat === FashionCategory.AcessóriosCivis ? "Acessórios Civis" : "Acessórios Militares";
            return (
              <CategoryChip
                key={cat}
                label={label}
                category={cat}
                selected={categoriaSelecionada === cat}
                onPress={() => onSelectCategoria(cat)}
              />
            );
          })}
        </View>

        <View style={{ padding: styles.spacing.md }}>
          <Text style={[styles.textCaption, styles.textSecondary]}>
            {itensFiltrados.length} peças encontradas
          </Text>
        </View>

        {itensFiltrados.length === 0 ? (
          <View style={{ flex: 1 }}>
            <EmptyState
              title="Nenhuma peça encontrada"
              subtitle="Tente ajustar os filtros ou a busca."
              icon="👗"
            />
          </View>
        ) : (
          <FlatList
            data={itensFiltrados}
            renderItem={renderItem}
            keyExtractor={(item) => item.id}
            contentContainerStyle={{ padding: styles.spacing.md }}
            numColumns={2}
            columnWrapperStyle={{ justifyContent: "space-between" }}
            ListEmptyComponent={
              <EmptyState
                title="Nenhuma peça encontrada"
                subtitle="Tente ajustar os filtros ou a busca."
                icon="👗"
              />
            }
          />
        )}
      </View>

      <View style={[styles.card, { backgroundColor: colors.surface, padding: styles.spacing.md, gap: styles.spacing.sm }]}>
        <TouchableOpacity onPress={() => {}}>
          <Text style={[styles.textCaption, { color: colors.textSecondary }]}>Configurações</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={onLogout}>
          <Text style={[styles.textCaption, { color: colors.error }]}>Sair</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
