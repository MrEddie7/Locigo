import React, { useMemo } from "react";
import { View } from "react-native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { colors, styles, FONT_SIZE } from "../theme/styles";
import { LoginScreen } from "../screens/LoginScreen";
import { RegisterScreen } from "../screens/RegisterScreen";
import { GalleryScreen } from "../screens/GalleryScreen";
import { DetailScreen } from "../screens/DetailScreen";
import { HomeScreen } from "../screens/HomeScreen";
import { FashionItem } from "../types/fashion";
import { useAuthViewModel } from "./AuthViewModel";

// Tipos de navegação
export type RootStackParamList = {
  Login: undefined;
  Register: undefined;
  Home: undefined;
  Gallery: undefined;
  Detail: { itemId: string };
};

export type GalleryTabParamList = {
  Gallery: undefined;
};

// ============================
// Stack principal
// ============================

const Stack = createNativeStackNavigator<RootStackParamList>();

export function RootNavigator() {
  const { state, signOutUser } = useAuthViewModel();
  const isLoggedIn = state.isSignedIn;

  const galleryProps = useMemo(() => {
    return {
      onSelectDecada: state.selectDecada,
      onSelectCategoria: state.selectCategoria,
      onSearch: state.search,
      onItemClick: state.getItemById,
      onLogout: signOutUser,
    };
  }, [state, signOutUser]);

  const loginProps = useMemo(() => {
    return {};
  }, []);

  const registerProps = useMemo(() => {
    return {};
  }, []);

  const detailProps = useMemo(() => {
    return {};
  }, []);

  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: colors.surface },
        headerTintColor: colors.text,
        headerTitleStyle: [styles.textHeading, { fontSize: FONT_SIZE.subtitle }],
      }}
    >
      <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
      <Stack.Screen name="Register" component={RegisterScreen} options={{ headerShown: false }} />
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={{ headerTitle: "Locigo", headerRight: () => <View /> }}
      />
      <Stack.Screen
        name="Gallery"
        render={({ route }) => (
          <GalleryScreen
            {...galleryProps}
          />
        )}
        options={{ headerTitle: "Moda", headerRight: () => <View /> }}
      />
      <Stack.Screen
        name="Detail"
        component={DetailScreen}
        options={{ headerTitle: "Detalhes", headerLeft: () => <View /> }}
      />
    </Stack.Navigator>
  );
}

// ============================
// Tabs
// ============================

const Tab = createBottomTabNavigator<GalleryTabParamList>();

export function GalleryTabs() {
  const { state, signOutUser } = useAuthViewModel();

  const galleryProps = useMemo(() => {
    return {
      onSelectDecada: state.selectDecada,
      onSelectCategoria: state.selectCategoria,
      onSearch: state.search,
      onItemClick: state.getItemById,
      onLogout: signOutUser,
    };
  }, [state, signOutUser]);

  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textTertiary,
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopColor: colors.border,
        },
        headerStyle: { backgroundColor: colors.surface },
        headerTintColor: colors.text,
      }}
    >
      <Tab.Screen
        name="Gallery"
        render={({ route }) => <GalleryScreen {...galleryProps} />}
        options={{
          title: "Moda",
          tabBarIcon: ({ color, size }) => <View style={{ height: size, width: size }}><Text style={{ fontSize: size, color }}>👗</Text></View>,
        }}
      />
    </Tab.Navigator>
  );
}

// ============================
// HOC de proteção de autenticação
// ============================

interface AuthGuardProps {
  children: React.ReactNode;
  isLoggedIn: boolean;
  isLoading: boolean;
}

export function AuthGuard({ children, isLoggedIn, isLoading }: AuthGuardProps) {
  if (isLoading) {
    return (
      <View style={styles.flex1}>
        <View style={styles.loadingSpinner}>
          <View style={[styles.loadingIndicator, styles.loadingIndicator]} />
        </View>
      </View>
    );
  }

  return isLoggedIn ? <>{children}</> : <RootNavigator />;
}
