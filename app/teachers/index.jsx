// app/teachers/index.jsx
import React, { useState } from 'react';
import {
    View, Text, TextInput, Pressable,
    ScrollView, StyleSheet, KeyboardAvoidingView,
    Platform, Alert, ActivityIndicator,
} from 'react-native';
import { useRouter } from 'expo-router';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';
import axios from 'axios';

// ── Constants ──────────────────────────────────────────────
const PRIMARY     = '#ec5b13';
const BG          = '#f8f6f6';
const WHITE       = '#FFFFFF';
const BORDER      = '#E2E8F0';
const LABEL       = '#374151';
const MUTED       = '#64748B';
const PLACEHOLDER = '#94A3B8';

const API_URL = 'http://192.168.0.109:5000/api/teacher';

// ── Reusable Input ─────────────────────────────────────────
const InputField = ({ icon, placeholder, value, onChangeText, keyboardType, secureTextEntry }) => (
    <View style={styles.inputWrapper}>
        <Text style={styles.inputIcon}>{icon}</Text>
        <TextInput
            style={styles.input}
            placeholder={placeholder}
            placeholderTextColor={PLACEHOLDER}
            value={value}
            onChangeText={onChangeText}
            keyboardType={keyboardType || 'default'}
            secureTextEntry={secureTextEntry || false}
            autoCapitalize="none"
        />
    </View>
);

// ── Main Screen ────────────────────────────────────────────
const TeacherSignup = () => {
    const router = useRouter();

    const [fullName, setFullName] = useState('');
    const [email,    setEmail]    = useState('');
    const [password, setPassword] = useState('');
    const [loading,  setLoading]  = useState(false);

    // ── Validation + Signup ────────────────────────────────
    const handleSignup = async () => {
        if (!fullName.trim()) {
            Alert.alert('❌ Error', 'Full name is required');
            return;
        }
        if (!email.trim()) {
            Alert.alert('❌ Error', 'Email is required');
            return;
        }
        if (!email.includes('@')) {
            Alert.alert('❌ Error', 'Email must contain @');
            return;
        }
        if (!password) {
            Alert.alert('❌ Error', 'Password is required');
            return;
        }
        if (password.length < 6) {
            Alert.alert('❌ Error', 'Password must be at least 6 characters');
            return;
        }

        setLoading(true);
        try {
            const response = await axios.post(`${API_URL}/signup`, {
                fullName:  fullName.trim(),
                email:     email.trim().toLowerCase(),
                password,
            });

            Alert.alert('✅ Account Created!', response.data.message, [
                { text: 'Login Now', onPress: () => router.push('/teachers/teacher_login') }
            ]);

        } catch (error) {
            const msg = error.response?.data?.message || 'Signup failed. Try again.';
            Alert.alert('❌ Error', msg);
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

                {/* Decorative shape */}
                <View style={styles.decorShape} pointerEvents="none">
                    <View style={styles.decorLine1} />
                    <View style={styles.decorLine2} />
                    <View style={styles.decorLine3} />
                </View>

                {/* ── HEADER ── */}
                <Animated.View entering={FadeInDown.duration(500).delay(50)} style={styles.header}>
                    <Pressable
                        style={styles.backBtn}
                        onPress={() => router.replace('/home')}
                    >
                        <Text style={styles.backArrow}>←</Text>
                    </Pressable>
                    <Text style={styles.headerTitle}>Teacher Sign Up</Text>
                    <View style={{ width: 40 }} />
                </Animated.View>

                <ScrollView
                    contentContainerStyle={styles.scroll}
                    showsVerticalScrollIndicator={false}
                    keyboardShouldPersistTaps="handled"
                >
                    {/* ── HERO ── */}
                    <Animated.View entering={FadeInDown.duration(500).delay(100)} style={styles.hero}>
                        <Text style={styles.heroTitle}>Create Account</Text>
                        <Text style={styles.heroSub}>
                            Join the Kiety Meet academic community and start managing your classes.
                        </Text>
                    </Animated.View>

                    {/* ── FORM FIELDS ── */}
                    <Animated.View entering={FadeInDown.duration(500).delay(150)} style={styles.formSection}>

                        <Text style={styles.fieldLabel}>Full Name</Text>
                        <InputField
                            icon="👤"
                            placeholder="Dr. Sarah Jenkins"
                            value={fullName}
                            onChangeText={setFullName}
                        />

                        <Text style={styles.fieldLabel}>Email Address</Text>
                        <InputField
                            icon="✉️"
                            placeholder="s.jenkins@institution.edu"
                            value={email}
                            onChangeText={setEmail}
                            keyboardType="email-address"
                        />

                        <Text style={styles.fieldLabel}>Password</Text>
                        <InputField
                            icon="🔒"
                            placeholder="Min. 6 characters"
                            value={password}
                            onChangeText={setPassword}
                            secureTextEntry
                        />
                    </Animated.View>

                    {/* ── BIOMETRIC OPTIONS ── */}
                    <Animated.View entering={FadeInDown.duration(500).delay(200)} style={styles.bioSection}>
                        <Text style={styles.bioSectionLabel}>Enable Biometric Login (Optional)</Text>
                        <View style={styles.bioRow}>
                            {[
                                { icon: '😊', label: 'Face ID'  },
                                { icon: '👆', label: 'Touch ID' },
                                { icon: '🎙️', label: 'Voice'    },
                            ].map((item) => (
                                <Pressable key={item.label} style={styles.bioCard}>
                                    <Text style={styles.bioCardIcon}>{item.icon}</Text>
                                    <Text style={styles.bioCardLabel}>{item.label}</Text>
                                </Pressable>
                            ))}
                        </View>
                    </Animated.View>

                    {/* ── SIGNUP BUTTON ── */}
                    <Animated.View entering={FadeInDown.duration(500).delay(250)} style={styles.actionSection}>
                        <Pressable
                            style={[styles.signupBtn, loading && styles.signupBtnDisabled]}
                            onPress={handleSignup}
                            disabled={loading}
                        >
                            {loading
                                ? <ActivityIndicator color={WHITE} />
                                : <>
                                    <Text style={styles.signupBtnText}>Sign Up</Text>
                                    <Text style={styles.signupBtnArrow}>›</Text>
                                  </>
                            }
                        </Pressable>

                        {/* Login link */}
                        <View style={styles.loginRow}>
                            <Text style={styles.loginRowText}>Already a user? </Text>
                            <Pressable onPress={() => router.push('/teachers/teacher_login')}>
                                <Text style={styles.loginLink}>Login</Text>
                            </Pressable>
                        </View>
                    </Animated.View>

                    <View style={{ height: 40 }} />
                </ScrollView>
            </Animated.View>
        </KeyboardAvoidingView>
    );
};

export default TeacherSignup;

// ── Styles ─────────────────────────────────────────────────
const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: BG },

    decorShape: {
        position: 'absolute', bottom: 0, right: 0,
        width: 160, height: 160, opacity: 0.08, zIndex: 0,
    },
    decorLine1: {
        position: 'absolute', bottom: 80, right: 10,
        width: 120, height: 2, borderRadius: 1,
        backgroundColor: PRIMARY, transform: [{ rotate: '-30deg' }],
    },
    decorLine2: {
        position: 'absolute', bottom: 50, right: 30,
        width: 100, height: 2, borderRadius: 1,
        backgroundColor: PRIMARY, transform: [{ rotate: '10deg' }],
    },
    decorLine3: {
        position: 'absolute', bottom: 20, right: 60,
        width: 2, height: 80, borderRadius: 1,
        backgroundColor: PRIMARY,
    },

    header: {
        flexDirection: 'row', alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16, paddingTop: 52, paddingBottom: 8,
    },
    backBtn: {
        width: 40, height: 40, borderRadius: 20,
        alignItems: 'center', justifyContent: 'center',
    },
    backArrow: { fontSize: 22, color: '#374151' },
    headerTitle: { fontSize: 17, fontWeight: '800', color: '#0F172A' },

    scroll: { paddingHorizontal: 20 },

    hero: { paddingTop: 20, paddingBottom: 8 },
    heroTitle: { fontSize: 30, fontWeight: '800', color: '#0F172A', marginBottom: 8 },
    heroSub: { fontSize: 14, color: MUTED, lineHeight: 22 },

    formSection: { paddingTop: 16, gap: 4 },
    fieldLabel: {
        fontSize: 13, fontWeight: '700',
        color: LABEL, marginBottom: 8, marginTop: 12, marginLeft: 2,
    },
    inputWrapper: {
        flexDirection: 'row', alignItems: 'center',
        backgroundColor: WHITE,
        borderRadius: 14, borderWidth: 1, borderColor: BORDER,
        paddingHorizontal: 14, height: 56, marginBottom: 4,
    },
    inputIcon: { fontSize: 18, marginRight: 10 },
    input: { flex: 1, fontSize: 15, color: '#0F172A' },

    bioSection: { paddingTop: 24 },
    bioSectionLabel: {
        fontSize: 13, fontWeight: '700', color: LABEL,
        marginBottom: 14, marginLeft: 2,
    },
    bioRow: { flexDirection: 'row', gap: 12 },
    bioCard: {
        flex: 1, alignItems: 'center', justifyContent: 'center',
        gap: 8, paddingVertical: 18,
        backgroundColor: WHITE,
        borderRadius: 14, borderWidth: 1, borderColor: BORDER,
    },
    bioCardIcon: { fontSize: 28 },
    bioCardLabel: { fontSize: 11, fontWeight: '600', color: MUTED },

    actionSection: { paddingTop: 28 },
    signupBtn: {
        flexDirection: 'row', alignItems: 'center',
        justifyContent: 'center', gap: 8,
        backgroundColor: PRIMARY,
        borderRadius: 14, height: 60,
        shadowColor: PRIMARY, shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.35, shadowRadius: 14, elevation: 7,
    },
    signupBtnDisabled: { opacity: 0.6 },
    signupBtnText: { color: WHITE, fontSize: 17, fontWeight: '800', letterSpacing: 0.3 },
    signupBtnArrow: { color: WHITE, fontSize: 22, fontWeight: '300' },

    loginRow: {
        flexDirection: 'row', justifyContent: 'center',
        alignItems: 'center', marginTop: 20,
    },
    loginRowText: { fontSize: 13, color: MUTED },
    loginLink: { fontSize: 13, fontWeight: '800', color: PRIMARY },
});