// app/teachers/meeting_room.jsx
import React, { useState } from 'react';
import {
    View, Text, Pressable, ScrollView,
    StyleSheet, Modal, TextInput,
} from 'react-native';
import { useRouter } from 'expo-router';
import Animated, { FadeIn, FadeInDown, FadeInUp } from 'react-native-reanimated';

// ── Constants ──────────────────────────────────────────────
const PRIMARY = '#ec5b13';
const BG = '#f8f6f6';
const WHITE = '#FFFFFF';
const DARK = '#0F172A';
const ACCENT_BROWN = '#472724';
const MUTED_BROWN = '#c89893';
const MUTED = '#64748B';
const BORDER = `${ACCENT_BROWN}18`;

// ── Announcements ──────────────────────────────────────────
const ANNOUNCEMENTS = [
    {
        id: 1, icon: '📄',
        title: 'Midterm Project Guidelines', time: '2h ago',
        desc: 'Please review the updated submission requirements for the AI ethics project. Deadline extended to Friday.',
        read: false,
    },
    {
        id: 2, icon: '👤',
        title: 'Guest Lecture Tomorrow', time: '5h ago',
        desc: 'Join us at 10 AM to hear from Dr. Smith about Neural Networks in Healthcare. Mandatory for all students.',
        read: false,
    },
    {
        id: 3, icon: '📅',
        title: 'Lab Session Cancelled', time: 'Yesterday',
        desc: 'The afternoon lab session for Computer Vision has been moved to next Wednesday.',
        read: true,
    },
];

// ── Announcement Card ──────────────────────────────────────
const AnnoCard = ({ item, index }) => (
    <Animated.View entering={FadeInDown.duration(450).delay(200 + index * 80)}>
        <View style={[styles.annoCard, item.read && styles.annoCardRead]}>
            <View style={[styles.annoIconBox, item.read && styles.annoIconBoxRead]}>
                <Text style={styles.annoIcon}>{item.icon}</Text>
            </View>
            <View style={styles.annoBody}>
                <View style={styles.annoTopRow}>
                    <Text
                        style={[styles.annoTitle, item.read && styles.annoTitleRead]}
                        numberOfLines={1}
                    >
                        {item.title}
                    </Text>
                    <Text style={styles.annoTime}>{item.time}</Text>
                </View>
                <Text
                    style={[styles.annoDesc, item.read && styles.annoDescRead]}
                    numberOfLines={2}
                >
                    {item.desc}
                </Text>
            </View>
        </View>
    </Animated.View>
);

// ── Main Screen ────────────────────────────────────────────
export default function MeetingRoom() {
    const router = useRouter();
    const [showModal, setShowModal] = useState(false);
    const [annText, setAnnText] = useState('');

    return (
        <Animated.View entering={FadeIn.duration(350)} style={styles.container}>

            {/* ── ANNOUNCEMENT MODAL ── */}
            <Modal
                visible={showModal}
                transparent
                animationType="fade"
                onRequestClose={() => setShowModal(false)}
            >
                <Pressable
                    style={styles.modalOverlay}
                    onPress={() => setShowModal(false)}
                >
                    <Animated.View entering={FadeInDown.duration(280)} style={styles.modal}>
                        <Text style={styles.modalTitle}>New Announcement</Text>
                        <TextInput
                            style={styles.modalInput}
                            placeholder="Write your announcement..."
                            placeholderTextColor="#94A3B8"
                            value={annText}
                            onChangeText={setAnnText}
                            multiline
                            numberOfLines={4}
                            textAlignVertical="top"
                        />
                        <Pressable
                            style={styles.modalBtn}
                            onPress={() => {
                                setShowModal(false);
                                setAnnText('');
                            }}
                        >
                            <Text style={styles.modalBtnText}>Post Announcement</Text>
                        </Pressable>
                    </Animated.View>
                </Pressable>
            </Modal>

            {/* ── HEADER ── */}
            <Animated.View entering={FadeInDown.duration(500).delay(50)} style={styles.header}>
                <Pressable
                    style={styles.backBtn}
                    onPress={() => router.replace('/teachers/teachers_classes')}
                >
                    <Text style={styles.backArrow}>←</Text>
                </Pressable>

                <View style={styles.headerCenter}>
                    <Text style={styles.headerKiety}>KIETY MEET</Text>
                    <Text style={styles.headerClass}>Artificial Intelligence</Text>
                </View>

                <Pressable style={styles.viewCodeBtn}>
                    <Text style={styles.viewCodeText}>Code</Text>
                </Pressable>
            </Animated.View>

            {/* ── MAIN SCROLL ── */}
            <ScrollView
                contentContainerStyle={styles.scroll}
                showsVerticalScrollIndicator={false}
            >
                {/* Hero — Start Meeting */}
                <Animated.View entering={FadeInDown.duration(500).delay(100)} style={styles.heroCard}>
                    <View style={styles.heroBlob} />

                    <View style={styles.heroTopRow}>
                        <View style={styles.heroIconBox}>
                            <Text style={{ fontSize: 18 }}>📹</Text>
                        </View>
                        <Text style={styles.heroTag}>LIVE SESSION</Text>
                    </View>

                    <Text style={styles.heroTitle}>Ready to start?</Text>
                    <Text style={styles.heroSub}>
                        Launch your virtual classroom and engage with your students instantly.
                    </Text>

                    <Pressable style={styles.startBtn} onPress={() => router.push('/teachers/meeting')}>
                        <Text style={styles.startBtnIcon}>🎥</Text>
                        <Text style={styles.startBtnText}>Start Meeting</Text>
                    </Pressable>
                </Animated.View>

                {/* Announcements */}
                <View style={styles.annoHeader}>
                    <Text style={styles.annoSectionTitle}>Announcements</Text>
                    <Pressable>
                        <Text style={styles.markAllText}>Mark all as read</Text>
                    </Pressable>
                </View>

                {ANNOUNCEMENTS.map((item, index) => (
                    <AnnoCard key={item.id} item={item} index={index} />
                ))}

                <View style={{ height: 120 }} />
            </ScrollView>

            {/* ── BOTTOM NAV ── */}
            <Animated.View entering={FadeInUp.duration(500).delay(300)} style={styles.bottomNav}>
                {[
                    { icon: '👥', label: 'Attendance', active: true, route: '/teachers/check_attendance'  },
                    { icon: '🎞️', label: 'Recording', active: false, route: '/teachers/class_recording' },
                    { icon: '⚙️', label: 'Settings', active: false, route: null },
                ].map((tab) => (
                    <Pressable 
                        key={tab.label} 
                        style={styles.botTab}
                        onPress={() => {
                            if(tab.route) router.push(tab.route);
                        }}
                    >
                        <Text style={[styles.botTabIcon, tab.active && styles.botTabIconActive]}>
                            {tab.icon}
                        </Text>
                        <Text style={[styles.botTabLabel, tab.active && styles.botTabLabelActive]}>
                            {tab.label.toUpperCase()}
                        </Text>
                    </Pressable>
                ))}
            </Animated.View>

            {/* ── FAB ── */}
            <Pressable style={styles.fab} onPress={() => setShowModal(true)}>
                <Text style={styles.fabIcon}>＋</Text>
            </Pressable>

        </Animated.View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: BG },
    header: {
        flexDirection: 'row', alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 14, paddingTop: 52, paddingBottom: 12,
        backgroundColor: WHITE,
        borderBottomWidth: 1, borderBottomColor: BORDER,
    },
    backBtn: { width: 40, height: 40, alignItems: 'center', justifyContent: 'center' },
    backArrow: { fontSize: 24, color: DARK },
    headerCenter: { flex: 1, alignItems: 'center' },
    headerKiety: { fontSize: 10, fontWeight: '800', color: PRIMARY, letterSpacing: 2 },
    headerClass: { fontSize: 16, fontWeight: '800', color: DARK },
    viewCodeBtn: { backgroundColor: ACCENT_BROWN, borderRadius: 8, paddingHorizontal: 12, paddingVertical: 6 },
    viewCodeText: { fontSize: 10, fontWeight: '800', color: WHITE },
    scroll: { paddingHorizontal: 16, paddingTop: 20 },
    heroCard: {
        borderRadius: 24, padding: 24, backgroundColor: ACCENT_BROWN,
        marginBottom: 28, elevation: 8, overflow: 'hidden'
    },
    heroBlob: { position: 'absolute', right: -20, bottom: -20, width: 120, height: 120, borderRadius: 60, backgroundColor: `${PRIMARY}20` },
    heroTopRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 12 },
    heroIconBox: { width: 34, height: 34, borderRadius: 10, backgroundColor: `${PRIMARY}30`, alignItems: 'center', justifyContent: 'center' },
    heroTag: { fontSize: 10, fontWeight: '700', color: MUTED_BROWN, letterSpacing: 1.5 },
    heroTitle: { fontSize: 26, fontWeight: '800', color: WHITE, marginBottom: 8 },
    heroSub: { fontSize: 14, color: MUTED_BROWN, lineHeight: 20, marginBottom: 20, maxWidth: '80%' },
    startBtn: {
        flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: PRIMARY,
        borderRadius: 16, paddingVertical: 14, paddingHorizontal: 24, alignSelf: 'flex-start'
    },
    startBtnText: { color: WHITE, fontSize: 15, fontWeight: '800' },
    annoHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 16, alignItems: 'center' },
    annoSectionTitle: { fontSize: 20, fontWeight: '800', color: DARK },
    markAllText: { fontSize: 13, fontWeight: '700', color: PRIMARY },
    annoCard: {
        flexDirection: 'row', gap: 14, backgroundColor: WHITE, borderRadius: 18,
        padding: 16, marginBottom: 12, elevation: 1
    },
    annoCardRead: { opacity: 0.6 },
    annoIconBox: { width: 48, height: 48, borderRadius: 14, backgroundColor: `${PRIMARY}10`, alignItems: 'center', justifyContent: 'center' },
    annoBody: { flex: 1 },
    annoTopRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 },
    annoTitle: { fontSize: 15, fontWeight: '700', color: DARK },
    annoTime: { fontSize: 10, color: MUTED },
    annoDesc: { fontSize: 13, color: MUTED, lineHeight: 18 },
    bottomNav: {
        flexDirection: 'row', backgroundColor: WHITE, paddingBottom: 30, paddingTop: 12,
        borderTopWidth: 1, borderTopColor: BORDER, position: 'absolute', bottom: 0, width: '100%'
    },
    botTab: { flex: 1, alignItems: 'center' },
    botTabIcon: { fontSize: 22, marginBottom: 4 },
    botTabLabel: { fontSize: 10, fontWeight: '700', color: MUTED },
    botTabLabelActive: { color: PRIMARY },
    fab: {
        position: 'absolute', bottom: 100, right: 20, width: 56, height: 56,
        borderRadius: 28, backgroundColor: PRIMARY, alignItems: 'center',
        justifyContent: 'center', elevation: 10
    },
    fabIcon: { color: WHITE, fontSize: 30 },
    modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', padding: 20 },
    modal: { backgroundColor: WHITE, borderRadius: 24, padding: 24 },
    modalTitle: { fontSize: 20, fontWeight: '800', marginBottom: 16, textAlign: 'center' },
    modalInput: { backgroundColor: BG, borderRadius: 12, padding: 16, minHeight: 120, marginBottom: 16, textAlignVertical: 'top' },
    modalBtn: { backgroundColor: PRIMARY, borderRadius: 12, padding: 16, alignItems: 'center' },
    modalBtnText: { color: WHITE, fontWeight: '800' }
});