import { useState, useEffect, useCallback } from "react";
import { auth } from "../services/firebase";
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut, User } from "firebase/auth";
import { PECAS, FabricaDados } from "../data/fashion";
import { FashionCategory, FashionItem, GalleryFilters } from "../types/fashion";

export type AuthState = {
  user: User | null;
  isLoading: boolean;
  isSignedIn: boolean;
  error: string | null;
  isNetworkAvailable: boolean;
  connectionError: boolean;
  allItems: FashionItem[];
  filteredItems: FashionItem[];
  decadas: string[];
  selectedDecada: string | null;
  selectedCategoria: FashionCategory | null;
  searchQuery: string;
};

export type AuthViewModel = {
  state: AuthState;
  isLoading: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string) => Promise<void>;
  signOutUser: () => Promise<void>;
  checkAuth: () => Promise<void>;
  setNetwork: (available: boolean) => void;
  selectDecada: (decada: string | null) => void;
  selectCategoria: (categoria: FashionCategory | null) => void;
  search: (query: string) => void;
  getItemById: (id: string) => FashionItem | undefined;
};

export function useAuthViewModel(): AuthViewModel {
  const [state, setState] = useState<AuthState>({
    user: null,
    isLoading: true,
    isSignedIn: false,
    error: null,
    isNetworkAvailable: true,
    connectionError: false,
    allItems: PECAS,
    filteredItems: PECAS,
    decadas: [],
    selectedDecada: null,
    selectedCategoria: null,
    searchQuery: "",
  });

  // Inicializa o estado de autenticação ao montar
  useEffect(() => {
    const init = async () => {
      checkAuth();
      // Inicializa os dados de filtro
      setState((prev) => ({
        ...prev,
        decadas: [...new Set(PECAS.map((p) => p.decada))].sort(),
        allItems: PECAS,
        filteredItems: PECAS,
      }));
    };
    init();
  }, []);

  // Marca a conexão como indisponível
  const setNetwork = useCallback((available: boolean) => {
    setState((prev) => ({
      ...prev,
      isNetworkAvailable: available,
      connectionError: !available,
    }));
  }, []);

  const checkAuth = useCallback(async () => {
    try {
      const user = auth.currentUser;
      setState({
        user,
        isLoading: false,
        isSignedIn: !!user,
        error: null,
        isNetworkAvailable: true,
        connectionError: false,
        allItems: PECAS,
        filteredItems: PECAS,
        decadas: [...new Set(PECAS.map((p) => p.decada))].sort(),
        selectedDecada: null,
        selectedCategoria: null,
        searchQuery: "",
      });
    } catch (err) {
      setState({
        user: null,
        isLoading: false,
        isSignedIn: false,
        error: "Erro ao verificar autenticação.",
        isNetworkAvailable: true,
        connectionError: false,
        allItems: PECAS,
        filteredItems: PECAS,
        decadas: [...new Set(PECAS.map((p) => p.decada))].sort(),
        selectedDecada: null,
        selectedCategoria: null,
        searchQuery: "",
      });
    }
  }, []);

  const signIn = async (email: string, password: string) => {
    if (!email.trim() || !password) {
      setState((prev) => ({ ...prev, error: "Preencha todos os campos." }));
      return;
    }

    if (!state.isNetworkAvailable) {
      setState((prev) => ({
        ...prev,
        error: "Sem conexão com a internet. Verifique sua rede e tente novamente.",
        isNetworkAvailable: false,
        connectionError: true,
      }));
      return;
    }

    setState((prev) => ({
      ...prev,
      isLoading: true,
      error: null,
      isNetworkAvailable: true,
      connectionError: false,
    }));

    try {
      const userCredential = await signInWithEmailAndPassword(auth, email.trim(), password);
      setState({
        user: userCredential.user,
        isLoading: false,
        isSignedIn: true,
        error: null,
        isNetworkAvailable: true,
        connectionError: false,
        allItems: PECAS,
        filteredItems: PECAS,
        decadas: [...new Set(PECAS.map((p) => p.decada))].sort(),
        selectedDecada: null,
        selectedCategoria: null,
        searchQuery: "",
      });
    } catch (err: any) {
      const message =
        err.code === "auth/user-not-found"
          ? "Usuário não encontrado."
          : err.code === "auth/wrong-password"
          ? "Senha incorreta."
          : err.code === "auth/invalid-email"
          ? "Email inválido."
          : err.code === "auth/account-exists-with-email"
          ? "Este email já está em uso."
          : err.message || "Erro ao fazer login.";
      setState({
        user: null,
        isLoading: false,
        isSignedIn: false,
        error: message,
        isNetworkAvailable: true,
        connectionError: false,
        allItems: PECAS,
        filteredItems: PECAS,
        decadas: [...new Set(PECAS.map((p) => p.decada))].sort(),
        selectedDecada: null,
        selectedCategoria: null,
        searchQuery: "",
      });
    }
  };

  const signUp = async (email: string, password: string) => {
    if (!email.trim() || !password) {
      setState((prev) => ({ ...prev, error: "Preencha todos os campos." }));
      return;
    }

    if (!state.isNetworkAvailable) {
      setState((prev) => ({
        ...prev,
        error: "Sem conexão com a internet. Verifique sua rede e tente novamente.",
        isNetworkAvailable: false,
        connectionError: true,
      }));
      return;
    }

    setState((prev) => ({
      ...prev,
      isLoading: true,
      error: null,
      isNetworkAvailable: true,
      connectionError: false,
    }));

    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email.trim(), password);
      setState({
        user: userCredential.user,
        isLoading: false,
        isSignedIn: true,
        error: null,
        isNetworkAvailable: true,
        connectionError: false,
        allItems: PECAS,
        filteredItems: PECAS,
        decadas: [...new Set(PECAS.map((p) => p.decada))].sort(),
        selectedDecada: null,
        selectedCategoria: null,
        searchQuery: "",
      });
    } catch (err: any) {
      const message =
        err.code === "auth/email-already-in-use"
          ? "Este email já está em uso."
          : err.code === "auth/invalid-email"
          ? "Email inválido."
          : err.code === "auth/weak-password"
          ? "A senha é muito fraca."
          : err.message || "Erro ao criar conta.";
      setState({
        user: null,
        isLoading: false,
        isSignedIn: false,
        error: message,
        isNetworkAvailable: true,
        connectionError: false,
        allItems: PECAS,
        filteredItems: PECAS,
        decadas: [...new Set(PECAS.map((p) => p.decada))].sort(),
        selectedDecada: null,
        selectedCategoria: null,
        searchQuery: "",
      });
    }
  };

  const signOutUser = async () => {
    try {
      await signOut(auth);
      setState({
        user: null,
        isLoading: false,
        isSignedIn: false,
        error: null,
        isNetworkAvailable: true,
        connectionError: false,
        allItems: PECAS,
        filteredItems: PECAS,
        decadas: [...new Set(PECAS.map((p) => p.decada))].sort(),
        selectedDecada: null,
        selectedCategoria: null,
        searchQuery: "",
      });
    } catch (err) {
      setState((prev) => ({ ...prev, error: "Erro ao sair da conta." }));
    }
  };

  const selectDecada = useCallback((decada: string | null) => {
    setState((prev) => ({
      ...prev,
      selectedDecada: decada,
      filteredItems: FabricaDados.filtra({
        decada,
        categoria: prev.selectedCategoria,
        busca: prev.searchQuery,
      }),
    }));
  }, []);

  const selectCategoria = useCallback((categoria: FashionCategory | null) => {
    setState((prev) => ({
      ...prev,
      selectedCategoria: categoria,
      filteredItems: FabricaDados.filtra({
        decada: prev.selectedDecada,
        categoria,
        busca: prev.searchQuery,
      }),
    }));
  }, []);

  const search = useCallback((query: string) => {
    setState((prev) => ({
      ...prev,
      searchQuery: query,
      filteredItems: FabricaDados.filtra({
        decada: prev.selectedDecada,
        categoria: prev.selectedCategoria,
        busca: query,
      }),
    }));
  }, []);

  const getItemById = useCallback((id: string): FashionItem | undefined => {
    return PECAS.find((p) => p.id === id);
  }, []);

  return {
    state,
    isLoading: state.isLoading,
    signIn,
    signUp,
    signOutUser,
    checkAuth,
    setNetwork,
    selectDecada,
    selectCategoria,
    search,
    getItemById,
  };
}
