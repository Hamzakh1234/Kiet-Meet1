// app/students/index.jsx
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
const PLACEHOLDER = '#94A3B8';
const MUTED       = '#64748B';
const ERROR_COLOR = '#EF4444';

const API_URL   = 'http://192.168.0.109:5000/api/auth';
const SEMESTERS = ['1','2','3','4','5','6','7','8','9','10','11','12','13','14'];

// ── Label ──────────────────────────────────────────────────
const Label = ({ text }) => <Text style={styles.label}>{text}</Text>;

// ── Input Field ────────────────────────────────────────────
const InputField = ({
    icon, placeholder, value, onChangeText,
    keyboardType, secureTextEntry, error, hint,
}) => (
    <View>
        <View style={[styles.inputWrapper, error && styles.inputWrapperError]}>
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
        {error
            ? <Text style={styles.errorText}>⚠️ {error}</Text>
            : hint
                ? <Text style={styles.hintText}>{hint}</Text>
                : null
        }
        <View style={{ height: 12 }} />
    </View>
);

// ── Pill Selector ──────────────────────────────────────────
const PillSelector = ({ options, selected, onSelect, error }) => (
    <View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {options.map((opt) => (
                <Pressable
                    key={opt}
                    onPress={() => onSelect(opt === selected ? '' : opt)}
                    style={[styles.pill, selected === opt && styles.pillActive]}
                >
                    <Text style={[styles.pillText, selected === opt && styles.pillTextActive]}>
                        {opt}
                    </Text>
                </Pressable>
            ))}
        </ScrollView>
        {error
            ? <Text style={styles.errorText}>⚠️ {error}</Text>
            : null
        }
        <View style={{ height: 14 }} />
    </View>
);

// ── Main Screen ────────────────────────────────────────────
const StudentSignup = () => {
    const router = useRouter();

    const [firstName,  setFirstName]  = useState('');
    const [lastName,   setLastName]   = useState('');
    const [email,      setEmail]      = useState('');
    const [phone,      setPhone]      = useState('');
    const [university, setUniversity] = useState('');
    const [semester,   setSemester]   = useState('');
    const [password,   setPassword]   = useState('');
    const [loading,    setLoading]    = useState(false);
    const [errors,     setErrors]     = useState({});

    // ── Validation ─────────────────────────────────────────
    const validate = () => {
        const e = {};

        if (!firstName.trim())
            e.firstName = 'First name is required';

        if (!lastName.trim())
            e.lastName = 'Last name is required';

        if (!email.trim())
            e.email = 'Email is required';
        else if (!email.includes('@'))
            e.email = 'Email must contain @';

        if (!phone.trim())
            e.phone = 'Phone number is required';
        else if (!phone.startsWith('03'))
            e.phone = 'Phone must start with 03';
        else if (phone.length < 11)
            e.phone = 'Phone must be 11 digits';

        if (!university.trim())
            e.university = 'University name is required';

        if (!semester)
            e.semester = 'Please select a semester';

        if (!password)
            e.password = 'Password is required';
        else if (password.length < 6)
            e.password = 'Password must be at least 6 characters';

        setErrors(e);
        return Object.keys(e).length === 0;
    };

    // ── Handle Signup ──────────────────────────────────────
    const handleSignup = async () => {
        if (!validate()) return;

        setLoading(true);
        try {
            const response = await axios.post(`${API_URL}/signup`, {
                firstName,
                lastName,
                email,
                phone,
                university,
                semester,
                password,
            });

            Alert.alert(
                '✅ Account Created!',
                response.data.message || 'Signup successful!',
                [{ text: 'Login Now', onPress: () => router.push('/students/login') }]
            );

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

                {/* ── Header ── */}
                <View style={styles.header}>
                    <Pressable onPress={() => router.back()} style={styles.backBtn}>
                        <Text style={styles.backArrow}>←</Text>
                    </Pressable>
                    <View style={styles.headerCenter}>
                        <View style={styles.headerIconBox}>
                            <Text style={{ fontSize: 20 }}>🎓</Text>
                        </View>
                        <View>
                            <Text style={styles.headerTitle}>Kiety Meet</Text>
                            <Text style={styles.headerSub}>Student Registration</Text>
                        </View>
                    </View>
                    <View style={{ width: 40 }} />
                </View>

                <ScrollView
                    contentContainerStyle={styles.scroll}
                    showsVerticalScrollIndicator={false}
                    keyboardShouldPersistTaps="handled"
                >
                    {/* ── Hero Banner ── */}
                    <Animated.View entering={FadeInDown.duration(500).delay(100)} style={styles.heroBanner}>
                        <Text style={styles.heroTitle}>Create your account</Text>
                        <Text style={styles.heroSub}>
                            Join the academic portal to manage your courses, attendance, and biometric profile.
                        </Text>
                        <Text style={styles.heroBgEmoji}>🏛️</Text>
                    </Animated.View>

                    {/* ── Personal Info ── */}
                    <Animated.View entering={FadeInDown.duration(500).delay(150)} style={styles.section}>

                        {/* First + Last Name */}
                        <View style={styles.row}>
                            <View style={styles.halfField}>
                                <Label text="First Name" />
                                <InputField
                                    icon="👤" placeholder="John"
                                    value={firstName} onChangeText={setFirstName}
                                    error={errors.firstName}
                                />
                            </View>
                            <View style={styles.halfField}>
                                <Label text="Last Name" />
                                <InputField
                                    icon="👤" placeholder="Doe"
                                    value={lastName} onChangeText={setLastName}
                                    error={errors.lastName}
                                />
                            </View>
                        </View>

                        {/* Email + Phone */}
                        <View style={styles.row}>
                            <View style={styles.halfField}>
                                <Label text="Email" />
                                <InputField
                                    icon="✉️" placeholder="student@uni.edu"
                                    value={email} onChangeText={setEmail}
                                    keyboardType="email-address"
                                    error={errors.email}
                                />
                            </View>
                            <View style={styles.halfField}>
                                <Label text="Phone" />
                                <InputField
                                    icon="📱" placeholder="03xxxxxxxxx"
                                    value={phone} onChangeText={setPhone}
                                    keyboardType="phone-pad"
                                    hint="Must start with 03"
                                    error={errors.phone}
                                />
                            </View>
                        </View>

                        {/* University */}
                        <Label text="University Name" />
                        <InputField
                            icon="🏛️" placeholder="Fast NUCES"
                            value={university} onChangeText={setUniversity}
                            error={errors.university}
                        />

                        {/* Semester */}
                        <Label text="Semester" />
                        <PillSelector
                            options={SEMESTERS}
                            selected={semester}
                            onSelect={setSemester}
                            error={errors.semester}
                        />

                        {/* Password */}
                        <Label text="Password" />
                        <InputField
                            icon="🔒" placeholder="Min. 6 characters"
                            value={password} onChangeText={setPassword}
                            secureTextEntry
                            hint="At least 6 characters"
                            error={errors.password}
                        />
                    </Animated.View>

                    {/* ── Biometric Section ── */}
                    <Animated.View entering={FadeInDown.duration(500).delay(300)} style={styles.biometricBox}>
                        <Text style={styles.biometricTitle}>BIOMETRIC REGISTRATION PROGRESS</Text>
                        <View style={styles.biometricRow}>
                            {[
                                { icon: '😊', label: 'Face',   active: true  },
                                { icon: '🎙️', label: 'Voice',  active: false },
                                { icon: '👆',  label: 'Finger', active: false },
                            ].map((item, i) => (
                                <React.Fragment key={item.label}>
                                    <View style={styles.bioItem}>
                                        <View style={[styles.bioCircle, item.active && styles.bioCircleActive]}>
                                            <Text style={{ fontSize: 26 }}>{item.icon}</Text>
                                        </View>
                                        <Text style={styles.bioLabel}>{item.label}</Text>
                                    </View>
                                    {i < 2 && <View style={styles.bioLine} />}
                                </React.Fragment>
                            ))}
                        </View>
                        <Text style={styles.biometricNote}>
                            Biometric enrollment will be required upon first login
                        </Text>
                    </Animated.View>

                    {/* ── Submit ── */}
                    <Animated.View entering={FadeInDown.duration(500).delay(350)} style={{ paddingHorizontal: 20 }}>
                        <Pressable
                            style={[styles.submitBtn, loading && styles.submitBtnDisabled]}
                            onPress={handleSignup}
                            disabled={loading}
                        >
                            {loading
                                ? <ActivityIndicator color={WHITE} />
                                : <Text style={styles.submitText}>Complete Signup</Text>
                            }
                        </Pressable>
                    </Animated.View>

                    {/* ── Login Link ── */}
                    <Animated.View entering={FadeInDown.duration(500).delay(400)} style={styles.loginLinkRow}>
                        <Text style={styles.loginLinkText}>Already have an account? </Text>
                        <Pressable onPress={() => router.push('/students/login')}>
                            <Text style={styles.loginLink}>Login here</Text>
                        </Pressable>
                    </Animated.View>

                    <View style={styles.footer} />
                </ScrollView>
            </Animated.View>
        </KeyboardAvoidingView>
    );
};

export default StudentSignup;

// ── Styles ─────────────────────────────────────────────────
const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: BG },

    header: {
        flexDirection: 'row', alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16, paddingTop: 52, paddingBottom: 12,
        backgroundColor: 'rgba(248,246,246,0.95)',
        borderBottomWidth: 1, borderBottomColor: BORDER,
    },
    backBtn: { width: 40, height: 40, justifyContent: 'center' },
    backArrow: { fontSize: 22, color: MUTED },
    headerCenter: { flexDirection: 'row', alignItems: 'center', gap: 10 },
    headerIconBox: {
        width: 40, height: 40, borderRadius: 10,
        backgroundColor: `${PRIMARY}18`,
        alignItems: 'center', justifyContent: 'center',
    },
    headerTitle: { fontSize: 16, fontWeight: '700', color: '#0F172A' },
    headerSub: { fontSize: 11, color: MUTED, fontWeight: '500' },

    scroll: { paddingBottom: 40 },

    heroBanner: {
        margin: 20, borderRadius: 16,
        backgroundColor: `${PRIMARY}12`,
        borderWidth: 1, borderColor: `${PRIMARY}20`,
        padding: 24, overflow: 'hidden',
    },
    heroTitle: { fontSize: 22, fontWeight: '800', color: '#0F172A', marginBottom: 6 },
    heroSub: { fontSize: 14, color: MUTED, lineHeight: 20 },
    heroBgEmoji: {
        position: 'absolute', right: -10, bottom: -10,
        fontSize: 80, opacity: 0.08,
    },

    section: { paddingHorizontal: 20, marginBottom: 4 },
    row: { flexDirection: 'row', gap: 12 },
    halfField: { flex: 1 },
    label: { fontSize: 13, fontWeight: '600', color: LABEL, marginBottom: 6 },

    inputWrapper: {
        flexDirection: 'row', alignItems: 'center',
        backgroundColor: WHITE, borderWidth: 1, borderColor: BORDER,
        borderRadius: 12, paddingHorizontal: 12, height: 50,
    },
    inputWrapperError: { borderColor: ERROR_COLOR },
    inputIcon: { fontSize: 16, marginRight: 8 },
    input: { flex: 1, fontSize: 14, color: '#0F172A' },

    hintText: { fontSize: 11, color: MUTED, marginTop: 4, marginLeft: 2 },
    errorText: { fontSize: 11, color: ERROR_COLOR, marginTop: 4, marginLeft: 2 },

    pill: {
        paddingHorizontal: 14, paddingVertical: 8,
        borderRadius: 50, borderWidth: 1,
        borderColor: BORDER, backgroundColor: WHITE, marginRight: 8,
    },
    pillActive: { backgroundColor: PRIMARY, borderColor: PRIMARY },
    pillText: { fontSize: 12, fontWeight: '600', color: MUTED },
    pillTextActive: { color: WHITE },

    biometricBox: {
        marginHorizontal: 20, marginTop: 8, marginBottom: 24,
        backgroundColor: `${PRIMARY}08`, borderRadius: 16, padding: 24,
        borderWidth: 1, borderColor: `${PRIMARY}15`,
    },
    biometricTitle: {
        fontSize: 10, fontWeight: '800', letterSpacing: 1.5,
        color: LABEL, textAlign: 'center', marginBottom: 20,
    },
    biometricRow: {
        flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    },
    bioItem: { alignItems: 'center', gap: 8 },
    bioCircle: {
        width: 60, height: 60, borderRadius: 30,
        backgroundColor: WHITE, alignItems: 'center', justifyContent: 'center',
        borderWidth: 1.5, borderColor: BORDER,
        shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05, shadowRadius: 4, elevation: 2,
    },
    bioCircleActive: { borderColor: PRIMARY },
    bioLabel: {
        fontSize: 10, fontWeight: '700', color: MUTED,
        textTransform: 'uppercase', letterSpacing: 1,
    },
    bioLine: { width: 28, height: 1, backgroundColor: BORDER, marginHorizontal: 6, marginBottom: 20 },
    biometricNote: {
        fontSize: 10, color: MUTED,
        textAlign: 'center', marginTop: 16, fontStyle: 'italic',
    },

    submitBtn: {
        backgroundColor: PRIMARY, paddingVertical: 18,
        borderRadius: 14, alignItems: 'center',
        shadowColor: PRIMARY, shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.35, shadowRadius: 16, elevation: 8,
    },
    submitBtnDisabled: { opacity: 0.6 },
    submitText: { color: WHITE, fontSize: 17, fontWeight: '800', letterSpacing: 0.5 },

    loginLinkRow: {
        flexDirection: 'row', justifyContent: 'center',
        alignItems: 'center', marginTop: 20,
    },
    loginLinkText: { fontSize: 13, color: MUTED },
    loginLink: { fontSize: 13, fontWeight: '700', color: PRIMARY },

    footer: { marginTop: 32, paddingVertical: 24, backgroundColor: '#F1F5F9' },
});