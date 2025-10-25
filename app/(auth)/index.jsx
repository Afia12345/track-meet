import React, { useEffect, useRef } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Animated,
  StatusBar,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useNavigation } from "@react-navigation/native";
import { router } from "expo-router";
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function WelcomeScreen() {
  const navigation = useNavigation();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(40)).current;
  const isdark = useColorScheme() === 'dark';

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1200,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 1200,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  return (
    <LinearGradient
      colors={["#1E3A8A", "#3B82F6"]} // Deep to light blue
      style={styles.container}
    >
      <StatusBar barStyle="light-content" />
      <Animated.View
        style={[
          styles.logoContainer,
          { opacity: fadeAnim, transform: [{ translateY: slideAnim }] },
        ]}
      >
        <Text style={styles.logoText}>Track_Meet</Text>
        <Text style={styles.subtitle}>ICT Department Management App</Text>
      </Animated.View>

      <Animated.View style={{ opacity: fadeAnim }}>
        <TouchableOpacity
          style={[styles.button, isdark ? {backgroundColor: "#000"} : {backgroundColor: "#FFFFFF"}]}
          onPress={() => router.push("register")}
        >
          <Text style={[styles.buttonText,  isdark ? {color: "#fff"} : {color: "#000"}]}>Get Started</Text>
        </TouchableOpacity>
      </Animated.View>
    </LinearGradient>
  );
}
 
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  logoContainer: {
    alignItems: "center",
    marginBottom: 60,
  },
  logoText: {
    color: "white",
    fontSize: 42,
    fontWeight: "bold",
    letterSpacing: 1,
  },
  subtitle: {
    color: "#E0E7FF",
    fontSize: 16,
    marginTop: 8,
  },
  button: {
    backgroundColor: "white",
    paddingVertical: 14,
    paddingHorizontal: 50,
    borderRadius: 30,
    elevation: 3,
  },
  buttonText: {
    color: "#1E3A8A",
    fontSize: 18,
    fontWeight: "600",
  },
});
