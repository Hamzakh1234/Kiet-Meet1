// app/teachers/meeting.jsx
import React, { useState, useEffect } from 'react';
import {
    View, Text, StyleSheet, Pressable,
    SafeAreaView, StatusBar, Dimensions
} from 'react-native';
import { useRouter } from 'expo-router';
import Animated, {
    FadeIn, FadeInDown, FadeInUp,
    useSharedValue, useAnimatedStyle, withSpring, withRepeat, withTiming
} from 'react-native-reanimated';

const { width, height } = Dimensions.get('window');

// ── Constants ──────────────────────────────────────────────
const PRIMARY = '#ec5b13';
const BG_DARK = '#0F172A';
const WHITE = '#FFFFFF';
const DANGER = '#EF4444';
const ACCENT_GLASS = 'rgba(255, 255, 255, 0.15)';

export default function Meeting() {
    const router = useRouter();
    const [isMuted, setIsMuted] = useState(false);
    const [isCameraOff, setIsCameraOff] = useState(false);
    const [timer, setTimer] = useState(0);

    // Meeting Timer Logic
    useEffect(() => {
        const interval = setInterval(() => {
            setTimer(prev => prev + 1);
        }, 1000);
        return () => clearInterval(interval);
    }, []);

    const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    };

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" />

            {/* ── Main Video Area (Simulated) ── */}
            <View style={styles.videoContainer}>
                {isCameraOff ? (
                    <Animated.View entering={FadeIn} style={styles.cameraOffPlaceholder}>
                        <View style={styles.avatarLarge}>
                            <Text style={styles.avatarText}>AI</Text>
                        </View>
                        <Text style={styles.cameraOffText}>Your camera is off</Text>
                    </Animated.View>
                ) : (
                    <View style={styles.cameraOnPlaceholder}>
                        <View style={styles.videoOverlay}>
                            <View style={styles.liveBadge}>
                                <View style={styles.liveDot} />
                                <Text style={styles.liveText}>LIVE</Text>
                            </View>
                        </View>
                    </View>
                )}
            </View>

            {/* ── Header Overlay ── */}
            <SafeAreaView style={styles.headerOverlay}>
                <Animated.View entering={FadeInDown.delay(200)} style={styles.headerInfo}>
                    <Text style={styles.className}>Artificial Intelligence</Text>
                    <View style={styles.timerContainer}>
                        <Text style={styles.timerText}>{formatTime(timer)}</Text>
                    </View>
                </Animated.View>
            </SafeAreaView>

            {/* ── Participant Preview (Floating) ── */}
            <Animated.View entering={FadeInDown.delay(400)} style={styles.floatingPreview}>
                <View style={styles.previewBox}>
                    <Text style={styles.previewText}>Presentation View</Text>
                </View>
            </Animated.View>

            {/* ── Controls Bar ── */}
            <Animated.View entering={FadeInUp.delay(300)} style={styles.controlsContainer}>
                <View style={styles.controlsBlur}>
                    <ControlButton
                        icon={isMuted ? '🔇' : '🎙️'}
                        onPress={() => setIsMuted(!isMuted)}
                        active={!isMuted}
                        label="Mute"
                    />
                    <ControlButton
                        icon={isCameraOff ? '📷' : '📹'}
                        onPress={() => setIsCameraOff(!isCameraOff)}
                        active={!isCameraOff}
                        label="Video"
                    />
                    <ControlButton
                        icon="📱"
                        onPress={() => { }}
                        active={false}
                        label="Share"
                    />
                    <Pressable
                        style={styles.endCallBtn}
                        onPress={() => router.back()}
                    >
                        <Text style={styles.endCallIcon}>📞</Text>
                    </Pressable>
                </View>
            </Animated.View>
        </View>
    );
}

// ── Components ───────────────────────────────────────────
const ControlButton = ({ icon, onPress, active, label }) => {
    return (
        <View style={styles.controlBtnWrapper}>
            <Pressable
                style={[styles.controlBtn, active && styles.controlBtnActive]}
                onPress={onPress}
            >
                <Text style={styles.controlIcon}>{icon}</Text>
            </Pressable>
            <Text style={styles.controlLabel}>{label}</Text>
        </View>
    );
};

// ── Styles ─────────────────────────────────────────────────
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: BG_DARK,
    },
    videoContainer: {
        flex: 1,
        backgroundColor: '#1E293B',
    },
    cameraOnPlaceholder: {
        flex: 1,
        backgroundColor: '#334155',
    },
    cameraOffPlaceholder: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    avatarLarge: {
        width: 120,
        height: 120,
        borderRadius: 60,
        backgroundColor: PRIMARY,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 20,
        shadowColor: PRIMARY,
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.3,
        shadowRadius: 20,
        elevation: 10,
    },
    avatarText: {
        fontSize: 40,
        fontWeight: 'bold',
        color: WHITE,
    },
    cameraOffText: {
        color: WHITE,
        fontSize: 16,
        fontWeight: '600',
    },
    headerOverlay: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
    },
    headerInfo: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingTop: 10,
    },
    className: {
        color: WHITE,
        fontSize: 18,
        fontWeight: '800',
        textShadowColor: 'rgba(0, 0, 0, 0.75)',
        textShadowOffset: { width: 0, height: 1 },
        textShadowRadius: 10,
    },
    timerContainer: {
        backgroundColor: 'rgba(0,0,0,0.5)',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.2)',
    },
    timerText: {
        color: WHITE,
        fontSize: 14,
        fontWeight: '700',
        fontFamily: 'monospace',
    },
    videoOverlay: {
        position: 'absolute',
        top: 60,
        left: 20,
    },
    liveBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: DANGER,
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 4,
        gap: 6,
    },
    liveDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: WHITE,
    },
    liveText: {
        color: WHITE,
        fontSize: 10,
        fontWeight: '900',
        letterSpacing: 1,
    },
    floatingPreview: {
        position: 'absolute',
        bottom: 140,
        right: 20,
        width: 120,
        height: 180,
        borderRadius: 16,
        backgroundColor: '#0F172A',
        borderWidth: 2,
        borderColor: 'rgba(255,255,255,0.1)',
        overflow: 'hidden',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.5,
        shadowRadius: 20,
        elevation: 15,
    },
    previewBox: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        padding: 10,
    },
    previewText: {
        color: 'rgba(255,255,255,0.4)',
        fontSize: 10,
        textAlign: 'center',
        textTransform: 'uppercase',
        fontWeight: '800',
    },
    controlsContainer: {
        position: 'absolute',
        bottom: 30,
        left: 0,
        right: 0,
        alignItems: 'center',
    },
    controlsBlur: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(15, 23, 42, 0.85)',
        paddingVertical: 16,
        paddingHorizontal: 24,
        borderRadius: 40,
        gap: 20,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.1)',
    },
    controlBtnWrapper: {
        alignItems: 'center',
        gap: 4,
    },
    controlBtn: {
        width: 50,
        height: 50,
        borderRadius: 25,
        backgroundColor: ACCENT_GLASS,
        alignItems: 'center',
        justifyContent: 'center',
    },
    controlBtnActive: {
        backgroundColor: WHITE,
    },
    controlIcon: {
        fontSize: 22,
    },
    controlLabel: {
        color: 'rgba(255,255,255,0.6)',
        fontSize: 10,
        fontWeight: '700',
        textTransform: 'uppercase',
    },
    endCallBtn: {
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: DANGER,
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: DANGER,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.4,
        shadowRadius: 10,
        elevation: 8,
    },
    endCallIcon: {
        fontSize: 24,
        transform: [{ rotate: '135deg' }],
    },
});