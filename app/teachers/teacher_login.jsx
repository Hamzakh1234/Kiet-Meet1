// app/teachers/teacher_login.jsx
import React, { useState } from 'react';
import {
    View, Text, TextInput, Pressable,
    ScrollView, StyleSheet, KeyboardAvoidingView,
    Platform, Alert, ActivityIndicator,
} from 'react-native';
import { useRouter } from 'expo-router';
import Animated, { FadeIn, FadeInDown, FadeInUp } from 'react-native-reanimated';
import axios from 'axios';
import useStore from '../../store/useStore';

// ── Constants ──────────────────────────────────────────────
const PRIMARY     = '#ec5b13';
const BG          = '#f8f6f6';
const WHITE       = '#FFFFFF';
const BORDER      = '#E2E8F0';
const MUTED       = '#64748B';
const PLACEHOLDER = '#94A3B8';

const API_URL = 'http://192.168.0.109:5000/api/teacher';

// ── Main Screen ────────────────────────────────────────────
const TeacherLogin = () => {
    const router = useRouter();
    const setUser = useStore((state) => state.setUser);

    const [email,    setEmail]    = useState('');
    const [password, setPassword] = useState('');
    const [showPass, setShowPass] = useState(false);
    const [loading,  setLoading]  = useState(false);

    // ── Login Handler ──────────────────────────────────────
    const handleLogin = async () => {
        if (!email.trim()) {
            Alert.alert('❌ Error', 'Email is required');
            return;
        }
        if (!email.includes('@')) {
            Alert.alert('❌ Error', 'Enter a valid email');
            return;
        }
        if (!password) {
            Alert.alert('❌ Error', 'Password is required');
            return;
        }

        setLoading(true);
        try {
            const response = await axios.post(`${API_URL}/login`, {
                email:    email.trim().toLowerCase(),
                password,
            });

            // Save teacher data to store
            setUser(response.data.teacher);

            Alert.alert('✅ Success', response.data.message, [
                {
                    text: 'Continue',
                    onPress: () => router.replace('/teachers/teacher_dashboard'),
                }
            ]);

        } catch (error) {
            const msg = error.response?.data?.message || 'Wrong email or password. Try again!';
            Alert.alert('❌ Login Failed', msg);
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

                {/* Decorative blobs */}
                <View style={styles.blobTopRight} />
                <View style={styles.blobBottomLeft} />

                {/* ── HEADER ── */}
                <Animated.View entering={FadeInDown.duration(500).delay(50)} style={styles.header}>
                    <Pressable
                        style={styles.backBtn}
                        onPress={() => router.replace('/home')}
                    >
                        <Text style={styles.backArrow}>←</Text>
                    </Pressable>
                    <Text style={styles.headerTitle}>Kiety Meet</Text>
                    <View style={{ width: 40 }} />
                </Animated.View>

                <ScrollView
                    contentContainerStyle={styles.scroll}
                    showsVerticalScrollIndicator={false}
                    keyboardShouldPersistTaps="handled"
                >
                    {/* ── HERO ── */}
                    <Animated.View entering={FadeInDown.duration(500).delay(100)} style={styles.hero}>
                        <View style={styles.logoCircle}>
                            <Text style={styles.logoEmoji}>🎓</Text>
                        </View>
                        <Text style={styles.heroTitle}>Welcome back</Text>
                        <Text style={styles.heroSub}>Teacher Portal Access</Text>
                    </Animated.View>

                    {/* ── FORM ── */}
                    <Animated.View entering={FadeInDown.duration(500).delay(150)} style={styles.form}>

                        {/* Email */}
                        <Text style={styles.fieldLabel}>Institutional Email</Text>
                        <View style={styles.inputWrapper}>
                            <Text style={styles.inputIcon}>✉️</Text>
                            <TextInput
                                style={styles.input}
                                placeholder="name@school.edu"
                                placeholderTextColor={PLACEHOLDER}
                                value={email}
                                onChangeText={setEmail}
                                keyboardType="email-address"
                                autoCapitalize="none"
                            />
                        </View>

                        {/* Password */}
                        <View style={styles.passwordLabelRow}>
                            <Text style={styles.fieldLabel}>Password</Text>
                            <Pressable>
                                <Text style={styles.forgotText}>Forgot?</Text>
                            </Pressable>
                        </View>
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

                        {/* Login Button */}
                        <Pressable
                            style={[styles.loginBtn, loading && styles.loginBtnDisabled]}
                            onPress={handleLogin}
                            disabled={loading}
                        >
                            {loading
                                ? <ActivityIndicator color={WHITE} />
                                : <Text style={styles.loginBtnText}>Login</Text>
                            }
                        </Pressable>
                    </Animated.View>

                    {/* ── BIOMETRICS ── */}
                    <Animated.View entering={FadeInDown.duration(500).delay(200)} style={styles.bioSection}>
                        <Text style={styles.bioLabel}>OR SIGN IN WITH</Text>
                        <View style={styles.bioRow}>
                            {[
                                { icon: '😊', label: 'Face ID'  },
                                { icon: '👆', label: 'Touch ID' },
                                { icon: '🎙️', label: 'Voice'    },
                            ].map((item) => (
                                <Pressable key={item.label} style={styles.bioBtn}>
                                    <View style={styles.bioBtnCircle}>
                                        <Text style={{ fontSize: 26 }}>{item.icon}</Text>
                                    </View>
                                    <Text style={styles.bioBtnLabel}>{item.label}</Text>
                                </Pressable>
                            ))}
                        </View>
                    </Animated.View>

                    {/* ── FOOTER ── */}
                    <Animated.View entering={FadeInUp.duration(500).delay(300)} style={styles.footer}>
                        <Text style={styles.footerText}>Not a user? </Text>
                        <Pressable onPress={() => router.replace('/teachers/')}>
                            <Text style={styles.signupLink}>Sign Up</Text>
                        </Pressable>
                    </Animated.View>

                    <View style={{ height: 40 }} />
                </ScrollView>
            </Animated.View>
        </KeyboardAvoidingView>
    );
};

export default TeacherLogin;

// ── Styles ─────────────────────────────────────────────────
const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: BG },

    blobTopRight: {
        position: 'absolute', top: -80, right: -80,
        width: 260, height: 260, borderRadius: 130,
        backgroundColor: `${PRIMARY}08`, zIndex: 0,
    },
    blobBottomLeft: {
        position: 'absolute', bottom: -100, left: -100,
        width: 340, height: 340, borderRadius: 170,
        backgroundColor: `${PRIMARY}06`, zIndex: 0,
    },

    header: {
        flexDirection: 'row', alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16, paddingTop: 52, paddingBottom: 8,
    },
    backBtn: {
        width: 40, height: 40,
        alignItems: 'center', justifyContent: 'center',
    },
    backArrow: { fontSize: 22, color: '#374151' },
    headerTitle: { fontSize: 17, fontWeight: '800', color: '#0F172A' },

    scroll: { paddingHorizontal: 24 },

    hero: { alignItems: 'center', paddingTop: 24, paddingBottom: 32 },
    logoCircle: {
        width: 80, height: 80, borderRadius: 40,
        backgroundColor: `${PRIMARY}12`,
        alignItems: 'center', justifyContent: 'center',
        marginBottom: 20,
    },
    logoEmoji: { fontSize: 38 },
    heroTitle: {
        fontSize: 28, fontWeight: '800',
        color: '#0F172A', marginBottom: 6,
    },
    heroSub: { fontSize: 14, color: MUTED, fontWeight: '500' },

    form: { gap: 4 },
    fieldLabel: {
        fontSize: 13, fontWeight: '700',
        color: '#374151', marginBottom: 8, marginLeft: 2,
    },
    inputWrapper: {
        flexDirection: 'row', alignItems: 'center',
        backgroundColor: WHITE,
        borderRadius: 14, borderWidth: 1, borderColor: BORDER,
        paddingHorizontal: 14, height: 56, marginBottom: 16,
    },
    inputIcon: { fontSize: 18, marginRight: 10 },
    input: { flex: 1, fontSize: 15, color: '#0F172A' },
    eyeIcon: { fontSize: 18, paddingLeft: 8 },

    passwordLabelRow: {
        flexDirection: 'row', justifyContent: 'space-between',
        alignItems: 'center', marginBottom: 8, marginTop: 4,
    },
    forgotText: { fontSize: 12, fontWeight: '700', color: PRIMARY },

    loginBtn: {
        backgroundColor: PRIMARY,
        borderRadius: 14, height: 56,
        alignItems: 'center', justifyContent: 'center',
        marginTop: 4,
        shadowColor: PRIMARY, shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.35, shadowRadius: 14, elevation: 7,
    },
    loginBtnDisabled: { opacity: 0.6 },
    loginBtnText: { color: WHITE, fontSize: 17, fontWeight: '800', letterSpacing: 0.4 },

    bioSection: { alignItems: 'center', paddingTop: 28, paddingBottom: 8 },
    bioLabel: {
        fontSize: 9, fontWeight: '800', color: MUTED,
        letterSpacing: 2, marginBottom: 20,
    },
    bioRow: { flexDirection: 'row', gap: 28 },
    bioBtn: { alignItems: 'center', gap: 8 },
    bioBtnCircle: {
        width: 56, height: 56, borderRadius: 28,
        backgroundColor: WHITE,
        borderWidth: 2, borderColor: BORDER,
        alignItems: 'center', justifyContent: 'center',
    },
    bioBtnLabel: {
        fontSize: 9, fontWeight: '800',
        color: MUTED, textTransform: 'uppercase', letterSpacing: 0.8,
    },

    footer: {
        flexDirection: 'row', justifyContent: 'center',
        alignItems: 'center', paddingTop: 24,
    },
    footerText: { fontSize: 13, color: MUTED },
    signupLink: { fontSize: 13, fontWeight: '800', color: PRIMARY },
});