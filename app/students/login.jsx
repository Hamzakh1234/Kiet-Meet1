// app/students/login.jsx
import React, { useState } from 'react';
import {
    View, Text, TextInput, Pressable,
    StyleSheet, KeyboardAvoidingView, Platform, ScrollView, Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import Animated, { FadeIn, FadeInDown, FadeInUp } from 'react-native-reanimated';
import axios from 'axios';
import useStore from '../../store/useStore';

// ── Constants ──────────────────────────────────────────────
const PRIMARY     = '#ec5b13';
const BG          = '#f8f6f6';
const WHITE       = '#FFFFFF';
const MUTED       = '#64748B';
const PLACEHOLDER = '#94A3B8';

const API_URL = 'http://192.168.0.109:5000/api/auth';

// ── Main Screen ────────────────────────────────────────────
const StudentLogin = () => {
    const router = useRouter();
    const setUser = useStore((state) => state.setUser);
    const [email,    setEmail]    = useState('');
    const [password, setPassword] = useState('');
    const [showPass, setShowPass] = useState(false);
    const [loading,  setLoading]  = useState(false);

    // ── Login Handler ──────────────────────────────────────
    const handleLogin = async () => {
        if (!email.trim() || !password.trim()) {
            Alert.alert('Error', 'Please enter email and password');
            return;
        }

        setLoading(true);
        try {
            const response = await axios.post(`${API_URL}/login`, {
                email: email.trim().toLowerCase(),
                password,
            });

            // Save user data to store
            setUser(response.data.user);

            Alert.alert('Success', response.data.message, [
                {
                    text: 'OK',
                    onPress: () => router.replace('/students/student_dashboard'),
                }
            ]);

        } catch (error) {
            const msg = error.response?.data?.message || 'Wrong email or password. Try again!';
            Alert.alert('Login Failed', msg);
        } finally {
            setLoading(false);
        }
    };

    return (
        <KeyboardAvoidingView
            style={{ flex: 1 }}
            behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
            <Animated.View entering={FadeIn.duration(400)} style={styles.container}>

                {/* Background blobs */}
                <View style={styles.blobTopLeft} />
                <View style={styles.blobBottomRight} />

                <ScrollView
                    contentContainerStyle={styles.scroll}
                    showsVerticalScrollIndicator={false}
                    keyboardShouldPersistTaps="handled"
                >
                    {/* ── Logo ── */}
                    <Animated.View entering={FadeInDown.duration(600).delay(100)} style={styles.topSection}>
                        <View style={styles.logoCircle}>
                            <Text style={styles.logoEmoji}>🎓</Text>
                        </View>
                        <Text style={styles.welcomeTitle}>Welcome Back</Text>
                        <Text style={styles.welcomeSub}>Sign in to your Kiety Meet account</Text>
                    </Animated.View>

                    {/* ── Form Card ── */}
                    <Animated.View entering={FadeInDown.duration(600).delay(200)} style={styles.card}>

                        {/* Email */}
                        <View style={styles.fieldGroup}>
                            <Text style={styles.fieldLabel}>Email</Text>
                            <View style={styles.inputWrapper}>
                                <Text style={styles.inputIcon}>✉️</Text>
                                <TextInput
                                    style={styles.input}
                                    placeholder="Enter your university email"
                                    placeholderTextColor={PLACEHOLDER}
                                    value={email}
                                    onChangeText={setEmail}
                                    keyboardType="email-address"
                                    autoCapitalize="none"
                                />
                            </View>
                        </View>

                        {/* Password */}
                        <View style={styles.fieldGroup}>
                            <Text style={styles.fieldLabel}>Password</Text>
                            <View style={styles.inputWrapper}>
                                <Text style={styles.inputIcon}>🔒</Text>
                                <TextInput
                                    style={styles.input}
                                    placeholder="Enter your password"
                                    placeholderTextColor={PLACEHOLDER}
                                    value={password}
                                    onChangeText={setPassword}
                                    secureTextEntry={!showPass}
                                    autoCapitalize="none"
                                />
                                <Pressable onPress={() => setShowPass(!showPass)}>
                                    <Text style={styles.eyeIcon}>{showPass ? '🙈' : '👁️'}</Text>
                                </Pressable>
                            </View>
                        </View>

                        {/* Forgot Password */}
                        <Pressable style={styles.forgotRow}>
                            <Text style={styles.forgotText}>Forgot password?</Text>
                        </Pressable>

                        {/* Biometrics */}
                        <View style={styles.dividerRow}>
                            <View style={styles.dividerLine} />
                            <Text style={styles.dividerLabel}>LOGIN WITH BIOMETRICS</Text>
                            <View style={styles.dividerLine} />
                        </View>

                        <View style={styles.bioRow}>
                            {[
                                { icon: '😊', label: 'Face ID'  },
                                { icon: '👆', label: 'Touch ID' },
                                { icon: '🎙️', label: 'Voice ID' },
                            ].map((item) => (
                                <Pressable key={item.label} style={styles.bioBtn}>
                                    <View style={styles.bioBtnCircle}>
                                        <Text style={{ fontSize: 24 }}>{item.icon}</Text>
                                    </View>
                                    <Text style={styles.bioBtnLabel}>{item.label}</Text>
                                </Pressable>
                            ))}
                        </View>

                        {/* Login Button */}
                        <Pressable
                            style={[styles.loginBtn, loading && styles.loginBtnDisabled]}
                            onPress={handleLogin}
                            disabled={loading}
                        >
                            <Text style={styles.loginBtnText}>
                                {loading ? 'Checking...' : 'Login'}
                            </Text>
                        </Pressable>

                        {/* Signup Link */}
                        <View style={styles.signupRow}>
                            <Text style={styles.signupText}>Don't have an account? </Text>
                            <Pressable onPress={() => router.replace('/students/')}>
                                <Text style={styles.signupLink}>Sign up</Text>
                            </Pressable>
                        </View>
                    </Animated.View>

                    {/* Bottom accent bar */}
                    <Animated.View entering={FadeInUp.duration(600).delay(300)} style={styles.accentBar} />

                </ScrollView>
            </Animated.View>
        </KeyboardAvoidingView>
    );
};

export default StudentLogin;

// ── Styles ─────────────────────────────────────────────────
const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: BG },

    blobTopLeft: {
        position: 'absolute', top: -40, left: -40,
        width: 200, height: 200, borderRadius: 100,
        backgroundColor: `${PRIMARY}12`, zIndex: 0,
    },
    blobBottomRight: {
        position: 'absolute', bottom: -60, right: -60,
        width: 260, height: 260, borderRadius: 130,
        backgroundColor: `${PRIMARY}08`, zIndex: 0,
    },

    scroll: {
        flexGrow: 1, alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 48, paddingHorizontal: 20,
    },

    topSection: { alignItems: 'center', marginBottom: 28 },
    logoCircle: {
        width: 72, height: 72, borderRadius: 36,
        backgroundColor: `${PRIMARY}15`,
        alignItems: 'center', justifyContent: 'center',
        marginBottom: 16,
    },
    logoEmoji: { fontSize: 34 },
    welcomeTitle: {
        fontSize: 28, fontWeight: '800',
        color: '#0F172A', letterSpacing: -0.5, marginBottom: 6,
    },
    welcomeSub: { fontSize: 14, color: MUTED, fontWeight: '500' },

    card: {
        width: '100%', backgroundColor: WHITE,
        borderRadius: 20, borderWidth: 1,
        borderColor: `${PRIMARY}15`, padding: 24,
        shadowColor: '#000', shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.08, shadowRadius: 24, elevation: 6,
    },

    fieldGroup: { marginBottom: 16 },
    fieldLabel: {
        fontSize: 13, fontWeight: '700',
        color: '#374151', marginBottom: 8, marginLeft: 2,
    },
    inputWrapper: {
        flexDirection: 'row', alignItems: 'center',
        backgroundColor: BG, borderRadius: 12,
        paddingHorizontal: 14, height: 52,
    },
    inputIcon: { fontSize: 16, marginRight: 10 },
    input: { flex: 1, fontSize: 14, color: '#0F172A' },
    eyeIcon: { fontSize: 18, paddingLeft: 8 },

    forgotRow: { alignItems: 'flex-end', marginBottom: 20, marginTop: -4 },
    forgotText: { fontSize: 13, fontWeight: '600', color: PRIMARY },

    dividerRow: {
        flexDirection: 'row', alignItems: 'center', marginBottom: 20,
    },
    dividerLine: { flex: 1, height: 1, backgroundColor: '#E2E8F0' },
    dividerLabel: {
        fontSize: 9, fontWeight: '800', color: MUTED,
        letterSpacing: 1.5, marginHorizontal: 10,
    },

    bioRow: {
        flexDirection: 'row', justifyContent: 'center',
        gap: 24, marginBottom: 28,
    },
    bioBtn: { alignItems: 'center', gap: 8 },
    bioBtnCircle: {
        width: 56, height: 56, borderRadius: 28,
        backgroundColor: BG, borderWidth: 1.5,
        borderColor: '#E2E8F0', alignItems: 'center', justifyContent: 'center',
    },
    bioBtnLabel: {
        fontSize: 9, fontWeight: '800',
        color: MUTED, textTransform: 'uppercase', letterSpacing: 0.8,
    },

    loginBtn: {
        backgroundColor: PRIMARY, borderRadius: 14,
        paddingVertical: 17, alignItems: 'center', marginBottom: 20,
        shadowColor: PRIMARY, shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.35, shadowRadius: 14, elevation: 7,
    },
    loginBtnDisabled: { opacity: 0.6 },
    loginBtnText: { color: WHITE, fontSize: 16, fontWeight: '800', letterSpacing: 0.5 },

    signupRow: {
        flexDirection: 'row', justifyContent: 'center', alignItems: 'center',
    },
    signupText: { fontSize: 13, color: MUTED },
    signupLink: { fontSize: 13, fontWeight: '800', color: PRIMARY },

    accentBar: {
        width: '100%', height: 5, borderRadius: 3,
        marginTop: 24, backgroundColor: PRIMARY, opacity: 0.7,
    },
});