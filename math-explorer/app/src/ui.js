// Small polished building blocks: springy buttons, fade-in cards, animated indicators.
import { useEffect, useRef } from "react";
import { Animated, Easing, Platform, Pressable, StyleSheet, Text, View } from "react-native";
import * as Haptics from "expo-haptics";
import { LinearGradient } from "expo-linear-gradient";
import { accentFor, type, useTheme } from "./theme";

// ---------- Haptics (no-ops on web) -------------------------------------------
export const haptic = {
  tap: () => Platform.OS !== "web" && Haptics.selectionAsync().catch(() => {}),
  light: () => Platform.OS !== "web" && Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {}),
  success: () =>
    Platform.OS !== "web" && Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {}),
};

// ---------- Pressable that gently shrinks when touched ------------------------
export function Bouncy({ onPress, style, children, disabled, hapticStyle = "tap", dimWhenDisabled = true, ...rest }) {
  const scale = useRef(new Animated.Value(1)).current;
  const to = (v) =>
    Animated.spring(scale, { toValue: v, useNativeDriver: true, speed: 40, bounciness: v === 1 ? 6 : 0 }).start();
  // Layout props (flex, alignSelf, margins) belong on the outer Pressable so the button sizes correctly in rows.
  const { flex, alignSelf, margin, marginTop, marginBottom, marginLeft, marginRight, marginHorizontal, marginVertical, ...inner } =
    StyleSheet.flatten(style) || {};
  const outer = { flex, alignSelf, margin, marginTop, marginBottom, marginLeft, marginRight, marginHorizontal, marginVertical };
  return (
    <Pressable
      style={outer}
      onPressIn={() => to(0.96)}
      onPressOut={() => to(1)}
      onPress={(e) => {
        if (disabled) return;
        haptic[hapticStyle]?.();
        onPress?.(e);
      }}
      disabled={disabled}
      accessibilityRole="button"
      {...rest}
    >
      <Animated.View style={[inner, { transform: [{ scale }] }, disabled && dimWhenDisabled && { opacity: 0.4 }]}>{children}</Animated.View>
    </Pressable>
  );
}

// ---------- Fade + rise in on mount -------------------------------------------
export function FadeIn({ delay = 0, children, style }) {
  const v = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.timing(v, {
      toValue: 1,
      duration: 420,
      delay,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start();
  }, [v, delay]);
  return (
    <Animated.View
      style={[style, { opacity: v, transform: [{ translateY: v.interpolate({ inputRange: [0, 1], outputRange: [14, 0] }) }] }]}
    >
      {children}
    </Animated.View>
  );
}

// ---------- Card with soft shadow ---------------------------------------------
export function Card({ style, children }) {
  const { c, isDark } = useTheme();
  return (
    <View
      style={[
        {
          backgroundColor: c.card,
          borderRadius: 22,
          padding: 20,
          ...(isDark
            ? {}
            : Platform.select({
                ios: { shadowColor: c.shadow, shadowOpacity: 0.07, shadowRadius: 18, shadowOffset: { width: 0, height: 6 } },
                android: { elevation: 2 },
                web: { boxShadow: "0 6px 24px rgba(28,26,74,0.07)" },
              })),
        },
        style,
      ]}
    >
      {children}
    </View>
  );
}

// ---------- Gradient emoji tile ------------------------------------------------
export function EmojiTile({ emoji, name, size = 48, radius }) {
  const [a, b] = accentFor(name);
  return (
    <LinearGradient
      colors={[a, b]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={{
        width: size,
        height: size,
        borderRadius: radius ?? size * 0.28,
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Text style={{ fontSize: size * 0.5, color: "#fff", fontWeight: "700" }}>{emoji}</Text>
    </LinearGradient>
  );
}

// ---------- Section header (Apple grouped-list style) --------------------------
export function SectionHeader({ children, style }) {
  const { c } = useTheme();
  return (
    <Text style={[type.footnote, { color: c.secondary, textTransform: "uppercase", letterSpacing: 0.4, marginBottom: 8, marginLeft: 4 }, style]}>
      {children}
    </Text>
  );
}

// ---------- Animated sound bars (while reading aloud) ---------------------------
export function SoundBars({ color, active }) {
  const bars = [useRef(new Animated.Value(0.3)).current, useRef(new Animated.Value(0.6)).current, useRef(new Animated.Value(0.4)).current];
  useEffect(() => {
    if (!active) {
      bars.forEach((b) => b.setValue(0.35));
      return undefined;
    }
    const loops = bars.map((b, i) =>
      Animated.loop(
        Animated.sequence([
          Animated.timing(b, { toValue: 1, duration: 260 + i * 90, easing: Easing.inOut(Easing.quad), useNativeDriver: true }),
          Animated.timing(b, { toValue: 0.25, duration: 260 + i * 90, easing: Easing.inOut(Easing.quad), useNativeDriver: true }),
        ]),
      ),
    );
    loops.forEach((l) => l.start());
    return () => loops.forEach((l) => l.stop());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active]);
  return (
    <View style={{ flexDirection: "row", alignItems: "center", gap: 2.5, height: 16 }}>
      {bars.map((b, i) => (
        <Animated.View key={i} style={{ width: 3, height: 16, borderRadius: 2, backgroundColor: color, transform: [{ scaleY: b }] }} />
      ))}
    </View>
  );
}

// ---------- Pulsing ring (while listening) --------------------------------------
export function PulseRing({ color, active, size }) {
  const v = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    if (!active) {
      v.setValue(0);
      return undefined;
    }
    const loop = Animated.loop(Animated.timing(v, { toValue: 1, duration: 1300, easing: Easing.out(Easing.ease), useNativeDriver: true }));
    loop.start();
    return () => loop.stop();
  }, [active, v]);
  if (!active) return null;
  return (
    <Animated.View
      pointerEvents="none"
      style={{
        ...StyleSheet.absoluteFillObject,
        borderRadius: size / 2,
        backgroundColor: color,
        opacity: v.interpolate({ inputRange: [0, 1], outputRange: [0.45, 0] }),
        transform: [{ scale: v.interpolate({ inputRange: [0, 1], outputRange: [1, 1.9] }) }],
      }}
    />
  );
}

// ---------- Shimmering skeleton lines (while loading) ----------------------------
export function Skeleton({ lines = 3 }) {
  const { c } = useTheme();
  const v = useRef(new Animated.Value(0.4)).current;
  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(v, { toValue: 1, duration: 700, useNativeDriver: true }),
        Animated.timing(v, { toValue: 0.4, duration: 700, useNativeDriver: true }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [v]);
  return (
    <Animated.View style={{ opacity: v, gap: 10 }}>
      {Array.from({ length: lines }, (_, i) => (
        <View key={i} style={{ height: 14, borderRadius: 7, backgroundColor: c.fill, width: i === lines - 1 ? "60%" : "100%" }} />
      ))}
    </Animated.View>
  );
}
