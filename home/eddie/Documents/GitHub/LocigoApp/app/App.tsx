import React from "react";
import { StatusBar } from "expo-status-bar";
import { View, StyleSheet } from "react-native";
import { ThemeProvider } from "@react-navigation/native";
import { colors, styles } from "./theme/styles";
import { RootNavigator } from "./navigation/AppNavigator";
import { AuthGuard } from "./navigation/AppNavigator";
import { useAuthViewModel } from "./navigation/AuthViewModel";

const AppContent = ({ isLoggedIn, isLoading }: { isLoggedIn: boolean; isLoading: boolean }) => {
  return (
    <AuthGuard isLoggedIn={isLoggedIn} isLoading={isLoading}>
      <RootNavigator />
    </AuthGuard>
  );
};

export default function App() {
  const { state, isLoading } = useAuthViewModel();

  return (
    <ThemeProvider>
      <View style={StyleSheet.compose(styles.safeArea, styles.flex1)}>
        <AppContent isLoggedIn={state.isSignedIn} isLoading={isLoading} />
        <StatusBar style="light" />
      </View>
    </ThemeProvider>
  );
}
