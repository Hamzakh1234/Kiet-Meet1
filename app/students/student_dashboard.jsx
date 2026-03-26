// app/students/student_dashboard.jsx
import React, { useState } from 'react';
import {
    View, Text, TextInput, Pressable, ScrollView,
    StyleSheet, Modal, SafeAreaView,
} from 'react-native';
import { useRouter } from 'expo-router';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';
import useStore from '../../store/useStore';

// ── Constants ──────────────────────────────────────────────
const PRIMARY = '#ec5b13';
const BG = '#f8f6f6';
const WHITE = '#FFFFFF';
const DARK = '#221610';
const MUTED = '#64748B';
const BORDER = '#E2E8F0';
const PLACEHOLDER = '#94A3B8';

// ── Bottom Tab Data ────────────────────────────────────────
const TABS = [
    { key: 'home', icon: '🏠', label: 'Home' },
    { key: 'classes', icon: '🎓', label: 'Classes' },
    { key: 'videos', icon: '▶️', label: 'Videos' },
    { key: 'status', icon: '📋', label: 'Status' },
    { key: 'profile', icon: '👤', label: 'Profile' },
];

// ── Sidebar Menu Items ─────────────────────────────────────
const SIDEBAR_ITEMS = [
    { icon: '🏠', label: 'Home', active: true },
    { icon: '✨', label: 'AI Summaries', active: false },
];
const SIDEBAR_BOTTOM = [
    { icon: '👤', label: 'Profile', active: false },
    { icon: '⚙️', label: 'Settings', active: false },
    { icon: '🚪', label: 'Logout', active: false, danger: true },
];

// ── Main Component ─────────────────────────────────────────
const StudentDashboard = () => {
    const router = useRouter();
    const user = useStore((state) => state.user);
    const [activeTab, setActiveTab] = useState('home');
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [classId, setClassId] = useState('');

    const handleJoinNow = () => {
        router.push('/students/meeting');
    };

    return (
        <Animated.View entering={FadeIn.duration(400)} style={styles.container}>

            {/* ── SIDEBAR MODAL ── */}
            <Modal
                visible={sidebarOpen}
                transparent
                animationType="fade"
                onRequestClose={() => setSidebarOpen(false)}
            >
                <Pressable style={styles.sidebarOverlay} onPress={() => setSidebarOpen(false)}>
                    <Pressable style={styles.sidebar} onPress={() => { }}>

                        {/* Sidebar Header */}
                        <View style={styles.sidebarHeader}>
                            <View style={styles.sidebarLogoRow}>
                                <View style={styles.sidebarLogoBox}>
                                    <Text style={styles.sidebarLogoText}>K</Text>
                                </View>
                                <Text style={styles.sidebarBrand}>Kiety Meet</Text>
                            </View>
                            <Pressable onPress={() => setSidebarOpen(false)}>
                                <Text style={styles.sidebarClose}>✕</Text>
                            </Pressable>
                        </View>

                        {/* Sidebar Nav */}
                        <ScrollView style={styles.sidebarNav} showsVerticalScrollIndicator={false}>
                            {SIDEBAR_ITEMS.map((item) => (
                                <Pressable
                                    key={item.label}
                                    style={[styles.sidebarItem, item.active && styles.sidebarItemActive]}
                                    onPress={() => {
                                        if (item.label === 'AI Summaries') {
                                            setSidebarOpen(false);
                                            router.push('/students/summaries');
                                        } else if (item.label === 'Home') {
                                            setSidebarOpen(false);
                                            router.push('/students/student_dashboard');
                                        }
                                    }}
                                >
                                    <Text style={styles.sidebarItemIcon}>{item.icon}</Text>
                                    <Text style={[styles.sidebarItemLabel, item.active && styles.sidebarItemLabelActive]}>
                                        {item.label}
                                    </Text>
                                </Pressable>
                            ))}

                            <View style={styles.sidebarDivider} />

                            {SIDEBAR_BOTTOM.map((item) => (
                                <Pressable
                                    key={item.label}
                                    style={[styles.sidebarItem, item.danger && styles.sidebarItemDanger]}
                                    onPress={() => {
                                        if (item.label === 'Logout') {
                                            setSidebarOpen(false);
                                            router.replace('/students/login');
                                        }
                                    }}
                                >
                                    <Text style={styles.sidebarItemIcon}>{item.icon}</Text>
                                    <Text style={[
                                        styles.sidebarItemLabel,
                                        item.danger && styles.sidebarItemLabelDanger,
                                    ]}>
                                        {item.label}
                                    </Text>
                                </Pressable>
                            ))}
                        </ScrollView>
                    </Pressable>
                </Pressable>
            </Modal>

            {/* ── HEADER ── */}
            <View style={styles.header}>
                <Pressable onPress={() => setSidebarOpen(true)} style={styles.menuBtn}>
                    <Text style={styles.menuIcon}>☰</Text>
                </Pressable>

                <View style={styles.headerCenter}>
                    <View style={styles.avatarCircle}>
                        <Text style={{ fontSize: 20 }}>👤</Text>
                    </View>
                    <View>
                        <Text style={styles.headerPortalLabel}>STUDENT PORTAL</Text>
                        <Text style={styles.headerBrand}>Kiety Meet</Text>
                    </View>
                </View>

                <Pressable onPress={() => router.push('/students/student_notification')} style={styles.notifBtn}>
                    <Text style={styles.notifIcon}>🔔</Text>
                    <View style={styles.notifDot} />
                </Pressable>
            </View>

            {/* ── MAIN SCROLL ── */}
            <ScrollView
                contentContainerStyle={styles.scroll}
                showsVerticalScrollIndicator={false}
            >
                {/* Welcome */}
                <Animated.View entering={FadeInDown.duration(500).delay(100)}>
                    <Text style={styles.welcomeTitle}>
                        Welcome back, <Text style={styles.welcomeName}>{user?.firstName || 'Student'} {user?.lastName || ''}</Text>
                    </Text>
                    <Text style={styles.welcomeSub}>You have 3 classes scheduled for today.</Text>
                </Animated.View>

                {/* Stats */}
                <Animated.View entering={FadeInDown.duration(500).delay(150)} style={styles.statsRow}>

                    {/* Attendance */}
                    <View style={styles.statCard}>
                        <View style={styles.circleWrap}>
                            <View style={styles.circleBg} />
                            <View style={[styles.circleProgress, { borderColor: PRIMARY }]} />
                            <Text style={styles.circleLabel}>85%</Text>
                        </View>
                        <Text style={styles.statTitle}>Attendance</Text>
                    </View>

                    {/* Progress */}
                    <View style={styles.statCard}>
                        <View style={styles.circleWrap}>
                            <View style={styles.circleBg} />
                            <View style={[styles.circleProgress, { borderColor: PRIMARY }]} />
                            <Text style={styles.circleLabel}>A-</Text>
                        </View>
                        <Text style={styles.statTitle}>Progress</Text>
                    </View>
                </Animated.View>

                {/* Join Class */}
                <Animated.View entering={FadeInDown.duration(500).delay(200)} style={styles.joinBox}>
                    <Text style={styles.joinTitle}>📹  Join Active Session</Text>
                    <View style={styles.joinRow}>
                        <TextInput
                            style={styles.joinInput}
                            placeholder="Enter 10-digit Class ID"
                            placeholderTextColor={PLACEHOLDER}
                            value={classId}
                            onChangeText={setClassId}
                            keyboardType="numeric"
                        />
                        <Pressable style={styles.joinBtn} onPress={handleJoinNow}>
                            <Text style={styles.joinBtnText}>Join Now</Text>
                        </Pressable>
                    </View>
                </Animated.View>

                {/* Quick Actions */}
                <Animated.View entering={FadeInDown.duration(500).delay(250)} style={styles.quickRow}>
                    <Pressable style={styles.quickCard} onPress={() => router.push('/students/recordings')}>
                        <View style={styles.quickIcon}>
                            <Text style={{ fontSize: 22 }}>🎬</Text>
                        </View>
                        <Text style={styles.quickLabel}>Recordings</Text>
                    </Pressable>
                    <Pressable style={styles.quickCard} 
                    onPress={() => router.push('/students/student_attendance')}
                    >
                        <View style={styles.quickIcon}>
                            <Text style={{ fontSize: 22 }}>✅</Text>
                        </View>
                        <Text style={styles.quickLabel}>Attendance</Text>
                    </Pressable>
                </Animated.View>

                {/* Upcoming Classes */}
                <Animated.View entering={FadeInDown.duration(500).delay(300)}>
                    <View style={styles.sectionHeader}>
                        <Text style={styles.sectionTitle}>Upcoming Classes</Text>
                        <Pressable><Text style={styles.sectionLink}>View Calendar</Text></Pressable>
                    </View>

                    {/* Class Card — Active */}
                    <View style={[styles.classCard, styles.classCardActive]}>
                        <View style={styles.classInfo}>
                            <Text style={styles.classTag}>Starting in 15m</Text>
                            <Text style={styles.className}>Advanced Macroeconomics</Text>
                            <Text style={styles.classMeta}>👨‍🏫 Dr. Sarah Jenkins   🕙 10:30 AM</Text>
                        </View>
                        <View style={styles.classChevronActive}>
                            <Text style={{ color: PRIMARY, fontSize: 18 }}>›</Text>
                        </View>
                    </View>

                    {/* Class Card — Locked */}
                    <View style={[styles.classCard, styles.classCardLocked]}>
                        <View style={styles.classInfo}>
                            <Text style={styles.classTagMuted}>Upcoming Today</Text>
                            <Text style={styles.className}>Statistical Analysis II</Text>
                            <Text style={styles.classMeta}>👨‍🏫 Prof. Michael Ross   🕑 01:45 PM</Text>
                        </View>
                        <View style={styles.classChevronLocked}>
                            <Text style={{ color: MUTED, fontSize: 18 }}>🔒</Text>
                        </View>
                    </View>
                </Animated.View>

                {/* Resource Banner */}
                <Animated.View entering={FadeInDown.duration(500).delay(350)} style={styles.resourceBanner}>
                    <View style={styles.resourceDecor} />
                    <Text style={styles.resourceTitle}>New Course Materials</Text>
                    <Text style={styles.resourceSub}>Download the latest handouts for the upcoming finals.</Text>
                    <Pressable style={styles.resourceBtn}>
                        <Text style={styles.resourceBtnText}>⬇️  Access Vault</Text>
                    </Pressable>
                </Animated.View>

                <View style={{ height: 100 }} />
            </ScrollView>

            {/* ── BOTTOM NAV ── */}
            <View style={styles.bottomNav}>
                {TABS.map((tab) => (
                    <Pressable
                        key={tab.key}
                        style={styles.tabItem}
                        onPress={() => setActiveTab(tab.key)}
                    >
                        <Text style={styles.tabIcon}>{tab.icon}</Text>
                        <Text style={[styles.tabLabel, activeTab === tab.key && styles.tabLabelActive]}>
                            {tab.label}
                        </Text>
                    </Pressable>
                ))}
            </View>

        </Animated.View>
    );
};

export default StudentDashboard;

// ── Styles ─────────────────────────────────────────────────
const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: BG },

    // ── Header
    header: {
        flexDirection: 'row', alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16, paddingTop: 52, paddingBottom: 14,
        backgroundColor: 'rgba(248,246,246,0.92)',
        borderBottomWidth: 1, borderBottomColor: `${PRIMARY}18`,
    },
    menuBtn: { padding: 8 },
    menuIcon: { fontSize: 22, color: MUTED },
    headerCenter: { flexDirection: 'row', alignItems: 'center', gap: 10 },
    avatarCircle: {
        width: 40, height: 40, borderRadius: 20,
        backgroundColor: `${PRIMARY}18`,
        borderWidth: 1, borderColor: `${PRIMARY}30`,
        alignItems: 'center', justifyContent: 'center',
    },
    headerPortalLabel: { fontSize: 9, fontWeight: '800', color: PRIMARY, letterSpacing: 1.5 },
    headerBrand: { fontSize: 16, fontWeight: '800', color: '#0F172A' },
    notifBtn: { padding: 8, backgroundColor: `${PRIMARY}10`, borderRadius: 20, position: 'relative' },
    notifIcon: { fontSize: 20 },
    notifDot: {
        position: 'absolute', top: 8, right: 8,
        width: 8, height: 8, borderRadius: 4,
        backgroundColor: PRIMARY,
        borderWidth: 1.5, borderColor: BG,
    },

    // ── Scroll
    scroll: { paddingHorizontal: 16, paddingTop: 20 },

    // Welcome
    welcomeTitle: { fontSize: 22, fontWeight: '800', color: '#0F172A', marginBottom: 4 },
    welcomeName: { color: PRIMARY },
    welcomeSub: { fontSize: 13, color: MUTED, marginBottom: 20 },

    // Stats
    statsRow: { flexDirection: 'row', gap: 14, marginBottom: 20 },
    statCard: {
        flex: 1, backgroundColor: WHITE,
        borderRadius: 16, padding: 16,
        borderWidth: 1, borderColor: `${PRIMARY}15`,
        alignItems: 'center',
        shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05, shadowRadius: 6, elevation: 2,
    },
    circleWrap: {
        width: 64, height: 64, borderRadius: 32,
        alignItems: 'center', justifyContent: 'center',
        marginBottom: 8, position: 'relative',
    },
    circleBg: {
        position: 'absolute', width: 64, height: 64,
        borderRadius: 32, borderWidth: 3,
        borderColor: `${PRIMARY}18`,
    },
    circleProgress: {
        position: 'absolute', width: 64, height: 64,
        borderRadius: 32, borderWidth: 3,
        borderTopColor: PRIMARY,
        borderRightColor: PRIMARY,
        borderBottomColor: 'transparent',
        borderLeftColor: 'transparent',
        transform: [{ rotate: '-45deg' }],
    },
    circleLabel: { fontSize: 13, fontWeight: '800', color: PRIMARY },
    statTitle: { fontSize: 11, color: MUTED, fontWeight: '600' },

    // Join Class
    joinBox: {
        backgroundColor: `${PRIMARY}08`,
        borderWidth: 1, borderColor: `${PRIMARY}25`,
        borderRadius: 16, padding: 18, marginBottom: 16,
    },
    joinTitle: { fontSize: 13, fontWeight: '800', color: PRIMARY, marginBottom: 12 },
    joinRow: { flexDirection: 'row', gap: 10 },
    joinInput: {
        flex: 1, backgroundColor: WHITE,
        borderRadius: 12, paddingHorizontal: 14,
        height: 48, fontSize: 14, color: '#0F172A',
        borderWidth: 1, borderColor: `${PRIMARY}20`,
    },
    joinBtn: {
        backgroundColor: PRIMARY, borderRadius: 12,
        paddingHorizontal: 18, height: 48,
        alignItems: 'center', justifyContent: 'center',
        shadowColor: PRIMARY, shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3, shadowRadius: 8, elevation: 5,
    },
    joinBtnText: { color: WHITE, fontWeight: '800', fontSize: 13 },

    // Quick Actions
    quickRow: { flexDirection: 'row', gap: 14, marginBottom: 20 },
    quickCard: {
        flex: 1, flexDirection: 'row', alignItems: 'center', gap: 12,
        backgroundColor: WHITE, borderRadius: 16, padding: 14,
        borderWidth: 1, borderColor: `${PRIMARY}15`,
        shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.04, shadowRadius: 4, elevation: 2,
    },
    quickIcon: {
        width: 40, height: 40, borderRadius: 10,
        backgroundColor: `${PRIMARY}12`,
        alignItems: 'center', justifyContent: 'center',
    },
    quickLabel: { fontSize: 13, fontWeight: '700', color: '#0F172A' },

    // Upcoming Classes
    sectionHeader: {
        flexDirection: 'row', justifyContent: 'space-between',
        alignItems: 'center', marginBottom: 12,
    },
    sectionTitle: { fontSize: 17, fontWeight: '800', color: '#0F172A' },
    sectionLink: { fontSize: 13, fontWeight: '600', color: PRIMARY },

    classCard: {
        flexDirection: 'row', alignItems: 'center',
        backgroundColor: WHITE, borderRadius: 16,
        borderWidth: 1, borderColor: `${PRIMARY}12`,
        padding: 14, marginBottom: 10,
        borderLeftWidth: 4,
        shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.04, shadowRadius: 4, elevation: 2,
    },
    classCardActive: { borderLeftColor: PRIMARY },
    classCardLocked: { borderLeftColor: BORDER, opacity: 0.8 },
    classInfo: { flex: 1 },
    classTag: { fontSize: 9, fontWeight: '800', color: PRIMARY, letterSpacing: 1.2, marginBottom: 4 },
    classTagMuted: { fontSize: 9, fontWeight: '800', color: MUTED, letterSpacing: 1.2, marginBottom: 4 },
    className: { fontSize: 15, fontWeight: '800', color: '#0F172A', marginBottom: 4 },
    classMeta: { fontSize: 11, color: MUTED },
    classChevronActive: {
        width: 36, height: 36, borderRadius: 18,
        borderWidth: 1, borderColor: `${PRIMARY}30`,
        alignItems: 'center', justifyContent: 'center',
    },
    classChevronLocked: {
        width: 36, height: 36, borderRadius: 18,
        borderWidth: 1, borderColor: BORDER,
        alignItems: 'center', justifyContent: 'center',
    },

    // Resource Banner
    resourceBanner: {
        backgroundColor: DARK, borderRadius: 16,
        padding: 24, marginTop: 6, overflow: 'hidden',
        position: 'relative',
    },
    resourceDecor: {
        position: 'absolute', top: -20, right: -20,
        width: 100, height: 100, borderRadius: 50,
        backgroundColor: PRIMARY, opacity: 0.15,
    },
    resourceTitle: { fontSize: 20, fontWeight: '800', color: WHITE, marginBottom: 6 },
    resourceSub: { fontSize: 13, color: '#CBD5E1', marginBottom: 16, lineHeight: 18 },
    resourceBtn: {
        flexDirection: 'row', alignItems: 'center',
        backgroundColor: WHITE, alignSelf: 'flex-start',
        paddingHorizontal: 16, paddingVertical: 10,
        borderRadius: 10,
    },
    resourceBtnText: { fontSize: 13, fontWeight: '800', color: DARK },

    // ── Sidebar
    sidebarOverlay: {
        flex: 1, backgroundColor: 'rgba(34,22,16,0.5)',
        flexDirection: 'row',
    },
    sidebar: {
        width: 280, height: '100%',
        backgroundColor: WHITE,
        shadowColor: '#000', shadowOffset: { width: 4, height: 0 },
        shadowOpacity: 0.2, shadowRadius: 20, elevation: 20,
    },
    sidebarHeader: {
        flexDirection: 'row', alignItems: 'center',
        justifyContent: 'space-between',
        padding: 20, paddingTop: 52,
        borderBottomWidth: 1, borderBottomColor: `${PRIMARY}12`,
    },
    sidebarLogoRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
    sidebarLogoBox: {
        width: 32, height: 32, borderRadius: 8,
        backgroundColor: `${PRIMARY}15`,
        alignItems: 'center', justifyContent: 'center',
    },
    sidebarLogoText: { fontSize: 16, fontWeight: '900', color: PRIMARY },
    sidebarBrand: { fontSize: 17, fontWeight: '800', color: '#0F172A' },
    sidebarClose: { fontSize: 18, color: MUTED },
    sidebarNav: { flex: 1, padding: 12 },
    sidebarItem: {
        flexDirection: 'row', alignItems: 'center', gap: 14,
        paddingHorizontal: 14, paddingVertical: 13,
        borderRadius: 12, marginBottom: 2,
    },
    sidebarItemActive: { backgroundColor: `${PRIMARY}10` },
    sidebarItemDanger: {},
    sidebarItemIcon: { fontSize: 18 },
    sidebarItemLabel: { fontSize: 14, fontWeight: '600', color: MUTED },
    sidebarItemLabelActive: { color: PRIMARY, fontWeight: '700' },
    sidebarItemLabelDanger: { color: '#EF4444', fontWeight: '700' },
    sidebarDivider: { height: 1, backgroundColor: BORDER, marginVertical: 8, marginHorizontal: 14 },
    sidebarFooter: {
        margin: 16, padding: 14,
        backgroundColor: `${PRIMARY}08`,
        borderRadius: 14, borderWidth: 1, borderColor: `${PRIMARY}15`,
    },
    sidebarFooterSub: { fontSize: 11, color: MUTED },
    sidebarFooterMain: { fontSize: 12, fontWeight: '800', color: PRIMARY, marginTop: 2 },

    // ── Bottom Nav
    bottomNav: {
        position: 'absolute', bottom: 0, left: 0, right: 0,
        flexDirection: 'row',
        backgroundColor: 'rgba(255,255,255,0.95)',
        borderTopWidth: 1, borderTopColor: `${PRIMARY}12`,
        paddingTop: 10, paddingBottom: 24,
        paddingHorizontal: 8,
    },
    tabItem: { flex: 1, alignItems: 'center', gap: 3 },
    tabIcon: { fontSize: 20 },
    tabLabel: { fontSize: 9, fontWeight: '700', color: MUTED, textTransform: 'uppercase', letterSpacing: 0.5 },
    tabLabelActive: { color: PRIMARY },
});