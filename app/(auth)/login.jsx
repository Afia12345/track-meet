import React, { useState, useEffect, useRef } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  Animated,
  Image,
  StatusBar,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useNavigation } from "@react-navigation/native";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { router } from "expo-router";

export default function Login() {
  const navigation = useNavigation();
  const isDark = useColorScheme() === "dark";

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(40)).current;

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Animation on mount
  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 800,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const handleLogin = () => {
    if (!email || !password) {
      alert("Please enter your email and password");
      return;
    }
    alert("Login successful!");
    navigation.navigate("Home"); // redirect to home after login
  };

  return (
    <LinearGradient
      colors={isDark ? ["#0F172A", "#1E293B"] : ["#1E3A8A", "#3B82F6"]}
      style={styles.container}
    >
      <StatusBar barStyle={isDark ? "light-content" : "dark-content"} />

      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.keyboardContainer}
      >
        <Animated.View
          style={[
            styles.innerContainer,
            { opacity: fadeAnim, transform: [{ translateY: slideAnim }] },
          ]}
        >
          {/* App Logo */}
          <Image
            source={require("@/assets/images/icon.png")} // replace with your logo path
            style={styles.logo}
            resizeMode="contain"
          />

          <Text style={[styles.title, { color: isDark ? "white" : "#fff" }]}>
            Welcome Back
          </Text>

          {/* Email */}
          <TextInput
            placeholder="Email Address"
            placeholderTextColor={isDark ? "#94A3B8" : "#E0E7FF"}
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            style={[
              styles.input,
              {
                backgroundColor: isDark
                  ? "rgba(255,255,255,0.1)"
                  : "rgba(255,255,255,0.15)",
                color: "white",
              },
            ]}
          />

          {/* Password */}
          <TextInput
            placeholder="Password"
            placeholderTextColor={isDark ? "#94A3B8" : "#E0E7FF"}
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            style={[
              styles.input,
              {
                backgroundColor: isDark
                  ? "rgba(255,255,255,0.1)"
                  : "rgba(255,255,255,0.15)",
                color: "white",
              },
            ]}
          />

          {/* Login Button */}
          <TouchableOpacity style={styles.button} onPress={handleLogin}>
            <Text style={styles.buttonText}>Login</Text>
          </TouchableOpacity>

          {/* Register Redirect */}
          <TouchableOpacity
            
            style={styles.registerRedirect}
          >
            <Text style={styles.registerText}>
              Don’t have an account?{" "}
              <Text onPress={() => router.push("register")} style={styles.registerLink}>Create one</Text>
            </Text>
          </TouchableOpacity>
        </Animated.View>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  keyboardContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 25,
  },
  innerContainer: {
    width: "100%",
    alignItems: "center",
  },
  logo: {
    width: 90,
    height: 90,
    marginBottom: 25,
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    marginBottom: 25,
  },
  input: {
    width: "100%",
    borderRadius: 14,
    padding: 14,
    marginVertical: 10,
    fontSize: 16,
  },
  button: {
    backgroundColor: "#fff",
    paddingVertical: 14,
    width: "100%",
    borderRadius: 25,
    marginTop: 20,
    alignItems: "center",
    elevation: 4,
  },
  buttonText: {
    color: "#1E3A8A",
    fontSize: 17,
    fontWeight: "600",
  },
  registerRedirect: {
    marginTop: 20,
  },
  registerText: {
    color: "#E0E7FF",
    fontSize: 14,
  },
  registerLink: {
    color: "#fff",
    fontWeight: "bold",
  },
});
