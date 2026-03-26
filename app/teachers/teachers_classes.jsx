// app/teachers/teachers_classes.jsx
import React, { useState } from 'react';
import {
    View, Text, Pressable, ScrollView, StyleSheet,
} from 'react-native';
import { useRouter } from 'expo-router';
import useStore from '../../store/useStore';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';

// ── Constants ──────────────────────────────────────────────
const PRIMARY = '#ec5b13';
const BG = '#f8f6f6';
const WHITE = '#FFFFFF';
const DARK = '#0F172A';
const MUTED = '#64748B';
const BORDER = `${PRIMARY}12`;

// ── Filter Tabs ────────────────────────────────────────────
const FILTER_TABS = ['Ongoing', 'Completed', 'Drafts'];

// ── Sample Classes ─────────────────────────────────────────
const CLASSES = [
    {
        id: 'AI-2024-01',
        name: 'Artificial Intelligence',
        status: 'Live Now',
        statusType: 'live',
        students: 45,
        state: 'Active',
        emoji: '🤖',
        bg: '#7C3AED18',
    },
    {
        id: 'DS-2024-02',
        name: 'Data Structures',
        status: 'Next: 2PM',
        statusType: 'scheduled',
        students: 38,
        state: 'Scheduled',
        emoji: '🌳',
        bg: `${PRIMARY}18`,
    },
    {
        id: 'DB-2024-05',
        name: 'Database Management',
        status: null,
        statusType: null,
        students: 52,
        state: 'Active',
        emoji: '🗄️',
        bg: '#0EA5E918',
    },
];

// ── Bottom Nav ─────────────────────────────────────────────
const BOT_TABS = [
    { key: 'dashboard', icon: '🏠', label: 'Dashboard' },
    { key: 'classes', icon: '🎓', label: 'Classes', active: true },
    { key: 'schedule', icon: '📅', label: 'Schedule' },
    { key: 'profile', icon: '👤', label: 'Profile' },
];

// ── Class Card Component ───────────────────────────────────
const ClassCard = ({ item, index, onPress }) => (
    <Animated.View entering={FadeInDown.duration(450).delay(index * 80)}>
        <Pressable style={styles.card} onPress={onPress}>

            {/* Thumbnail */}
            <View style={[styles.cardThumb, { backgroundColor: item.bg }]}>
                <Text style={styles.cardEmoji}>{item.emoji}</Text>

                {item.statusType === 'live' && (
                    <View style={styles.liveBadge}>
                        <View style={styles.liveDot} />
                        <Text style={styles.liveBadgeText}>Live Now</Text>
                    </View>
                )}
                {item.statusType === 'scheduled' && (
                    <View style={styles.scheduledBadge}>
                        <Text style={styles.scheduledBadgeText}>{item.status}</Text>
                    </View>
                )}
            </View>

            {/* Info */}
            <View style={styles.cardBody}>
                <View style={styles.cardTopRow}>
                    <Text style={styles.cardName}>{item.name}</Text>
                    <Text style={styles.chevron}>›</Text>
                </View>
                <Text style={styles.cardMeta}>Class ID: {item.id}</Text>
                <Text style={styles.cardMeta}>{item.state} • {item.students} Students</Text>
            </View>
        </Pressable>
    </Animated.View>
);

// ── Main Screen ────────────────────────────────────────────
export default function TeachersClasses() {
    const router = useRouter();
    const { classes } = useStore();
    const [activeFilter, setActiveFilter] = useState('Ongoing');

    const allClasses = [...CLASSES, ...classes];

    return (
        <Animated.View entering={FadeIn.duration(350)} style={styles.container}>

            {/* ── HEADER ── */}
            <Animated.View entering={FadeInDown.duration(500).delay(50)} style={styles.header}>
                <View style={styles.headerLeft}>
                    <Pressable
                        style={styles.backBtn}
                        onPress={() => router.replace('/teachers/teacher_dashboard')}
                    >
                        <Text style={styles.backArrow}>←</Text>
                    </Pressable>
                    <Text style={styles.headerTitle}>My Classes</Text>
                </View>
                {/* ＋ button removed */}
            </Animated.View>

            {/* ── FILTER TABS ── */}
            <Animated.View entering={FadeInDown.duration(450).delay(100)} style={styles.filterRow}>
                {FILTER_TABS.map((tab) => (
                    <Pressable
                        key={tab}
                        style={styles.filterBtn}
                        onPress={() => setActiveFilter(tab)}
                    >
                        <Text style={[
                            styles.filterBtnText,
                            activeFilter === tab && styles.filterBtnTextActive,
                        ]}>
                            {tab}
                        </Text>
                        {activeFilter === tab && (
                            <View style={styles.filterUnderline} />
                        )}
                    </Pressable>
                ))}
            </Animated.View>

            {/* ── CLASSES LIST ── */}
            <ScrollView
                contentContainerStyle={styles.scroll}
                showsVerticalScrollIndicator={false}
            >
                {allClasses.map((item, index) => (
                    <ClassCard
                        key={item.id || index}
                        item={item}
                        index={index}
                        onPress={() => router.push('/teachers/meeting_room')}
                    />
                ))}
                <View style={{ height: 100 }} />
            </ScrollView>

            {/* ── BOTTOM NAV ── */}
            <View style={styles.bottomNav}>
                {BOT_TABS.map((tab) => (
                    <Pressable
                        key={tab.key}
                        style={styles.botTabItem}
                        onPress={() => {
                            if (tab.key === 'dashboard') {
                                router.replace('/teachers/teacher_dashboard');
                            }
                        }}
                    >
                        <Text style={[
                            styles.botTabIcon,
                            tab.active && styles.botTabIconActive,
                        ]}>
                            {tab.icon}
                        </Text>
                        <Text style={[
                            styles.botTabLabel,
                            tab.active && styles.botTabLabelActive,
                        ]}>
                            {tab.label}
                        </Text>
                    </Pressable>
                ))}
            </View>

        </Animated.View>
    );
}

// ── Styles ─────────────────────────────────────────────────
const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: BG },

    // Header
    header: {
        flexDirection: 'row', alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16, paddingTop: 52, paddingBottom: 14,
        backgroundColor: `${BG}CC`,
        borderBottomWidth: 1, borderBottomColor: BORDER,
    },
    headerLeft: { flexDirection: 'row', alignItems: 'center', gap: 10 },
    backBtn: {
        width: 40, height: 40, borderRadius: 20,
        alignItems: 'center', justifyContent: 'center',
    },
    backArrow: { fontSize: 22, color: DARK },
    headerTitle: {
        fontSize: 20, fontWeight: '800',
        color: DARK, letterSpacing: -0.3,
    },

    // Filter tabs
    filterRow: {
        flexDirection: 'row', gap: 24,
        paddingHorizontal: 20, paddingTop: 14, paddingBottom: 0,
        borderBottomWidth: 1, borderBottomColor: BORDER,
        backgroundColor: BG,
    },
    filterBtn: { paddingBottom: 12, alignItems: 'center', position: 'relative' },
    filterBtnText: { fontSize: 13, fontWeight: '700', color: MUTED },
    filterBtnTextActive: { color: PRIMARY },
    filterUnderline: {
        position: 'absolute', bottom: 0, left: 0, right: 0,
        height: 2, backgroundColor: PRIMARY, borderRadius: 1,
    },

    // Scroll
    scroll: { paddingHorizontal: 16, paddingTop: 16 },

    // Card
    card: {
        backgroundColor: WHITE,
        borderRadius: 16,
        borderWidth: 1, borderColor: `${PRIMARY}08`,
        overflow: 'hidden', marginBottom: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05, shadowRadius: 8, elevation: 2,
    },
    cardThumb: {
        width: '100%', aspectRatio: 21 / 9,
        alignItems: 'center', justifyContent: 'center',
    },
    cardEmoji: { fontSize: 46 },

    liveBadge: {
        position: 'absolute', top: 10, right: 12,
        flexDirection: 'row', alignItems: 'center', gap: 5,
        backgroundColor: '#DCFCE7',
        paddingHorizontal: 10, paddingVertical: 4, borderRadius: 6,
    },
    liveDot: {
        width: 6, height: 6, borderRadius: 3,
        backgroundColor: '#16A34A',
    },
    liveBadgeText: {
        fontSize: 10, fontWeight: '800',
        color: '#15803D', textTransform: 'uppercase',
    },
    scheduledBadge: {
        position: 'absolute', top: 10, right: 12,
        backgroundColor: `${PRIMARY}18`,
        paddingHorizontal: 10, paddingVertical: 4, borderRadius: 6,
    },
    scheduledBadgeText: {
        fontSize: 10, fontWeight: '800',
        color: PRIMARY, textTransform: 'uppercase',
    },

    cardBody: { padding: 16 },
    cardTopRow: {
        flexDirection: 'row', alignItems: 'center',
        justifyContent: 'space-between', marginBottom: 4,
    },
    cardName: { fontSize: 17, fontWeight: '800', color: DARK },
    chevron: { fontSize: 22, color: `${PRIMARY}50`, fontWeight: '300' },
    cardMeta: { fontSize: 13, color: MUTED, marginTop: 1 },

    // Bottom Nav
    bottomNav: {
        flexDirection: 'row',
        backgroundColor: `${WHITE}F0`,
        borderTopWidth: 1, borderTopColor: BORDER,
        paddingTop: 8, paddingBottom: 24,
    },
    botTabItem: { flex: 1, alignItems: 'center', gap: 3, paddingVertical: 4 },
    botTabIcon: { fontSize: 22, opacity: 0.4 },
    botTabIconActive: { opacity: 1 },
    botTabLabel: {
        fontSize: 9, fontWeight: '600',
        color: MUTED,
    },
    botTabLabelActive: { color: PRIMARY, fontWeight: '800' },
});