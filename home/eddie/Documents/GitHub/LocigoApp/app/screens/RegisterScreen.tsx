import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ActivityIndicator, ScrollView, KeyboardAvoidingView, Platform } from "react-native";
import { colors, styles, FONT_SIZE } from "../theme/styles";
import { useAuthViewModel } from "../navigation/AuthViewModel";

interface Props {
  onNavigateBack: () => void;
}

export function RegisterScreen({ onNavigateBack }: Props) {
  const { state, signUp, isLoading } = useAuthViewModel();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = () => {
    if (password !== confirmPassword) {
      // O erro será exibido via state.error após a chamada
      signUp(email, password);
      return;
    }
    signUp(email, password);
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex1}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView
        contentContainerStyle={styles.flex1}
        keyboardShouldPersistTaps="handled"
        style={styles.safeArea}
      >
        <View style={styles.centered}>
          <Text style={[styles.textHeading, { fontSize: FONT_SIZE.heading }]}>Criar Conta</Text>

          <View style={styles.card}>
            <View style={styles.cardContent}>
              <Text style={[styles.textSubtitle, styles.textPrimary]}>Criar Conta</Text>

              {!state.isNetworkAvailable && (
                <View style={[styles.card, { backgroundColor: colors.errorLight }]}>
                  <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
                    <Text style={[styles.textCaption, styles.textError]}>⚠</Text>
                    <Text style={[styles.textCaption, styles.textError]}>Sem conexão com a internet</Text>
                  </View>
                </View>
              )}

              <Text style={[styles.textLabel, styles.textSecondary]}>E-mail</Text>
              <TextInput
                style={[styles.input, state.error && styles.inputError]}
                placeholder="email@exemplo.com"
                placeholderTextColor={colors.textTertiary}
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                editable={!isLoading}
                autoComplete="email"
              />

              <Text style={[styles.textLabel, styles.textSecondary]}>Senha</Text>
              <View style={{ position: "relative" }}>
                <TextInput
                  style={[styles.input, state.error && styles.inputError]}
                  placeholder="Mínimo 6 caracteres"
                  placeholderTextColor={colors.textTertiary}
                  secureTextEntry={!showPassword}
                  value={password}
                  onChangeText={setPassword}
                  editable={!isLoading}
                  autoComplete="password"
                />
                <TouchableOpacity
                  onPress={() => setShowPassword(!showPassword)}
                  style={{ position: "absolute", right: 12, top: 12 }}
                  hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
                >
                  <Text style={[styles.textCaption, { color: showPassword ? colors.primary : colors.textTertiary }]}>
                    {showPassword ? "🙈" : "👁️"}
                  </Text>
                </TouchableOpacity>
              </View>

              <Text style={[styles.textLabel, styles.textSecondary]}>Confirmar Senha</Text>
              <TextInput
                style={[styles.input, state.error && styles.inputError]}
                placeholder="Repita a senha"
                placeholderTextColor={colors.textTertiary}
                secureTextEntry={!showPassword}
                value={confirmPassword}
                onChangeText={setConfirmPassword}
                editable={!isLoading}
                autoComplete="password"
              />

              {state.error && (
                <Text style={[styles.textCaption, styles.textError]}>{state.error}</Text>
              )}

              <TouchableOpacity
                style={[
                  styles.buttonPrimary,
                  isLoading && styles.buttonPrimaryDisabled,
                ]}
                onPress={handleSubmit}
                disabled={isLoading || !state.isNetworkAvailable}
              >
                {isLoading ? (
                  <ActivityIndicator color={colors.text} />
                ) : (
                  <Text style={[styles.textCaption, { color: colors.text }]}>Criar conta</Text>
                )}
              </TouchableOpacity>

              {!state.isNetworkAvailable && (
                <TouchableOpacity onPress={() => {}}>
                  <Text style={[styles.textCaption, { color: colors.primary }]}>Tentar novamente</Text>
                </TouchableOpacity>
              )}

              <TouchableOpacity onPress={onNavigateBack}>
                <Text style={[styles.textCaption, styles.textTertiary]}>
                  Já tem conta? Fazer login
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
