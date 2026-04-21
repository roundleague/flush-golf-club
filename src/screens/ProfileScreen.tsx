import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  StyleSheet,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { COLORS, SPACING, RADIUS, SHADOW } from '../constants/theme';
import { CURRENT_USER, MY_EVENTS, MY_SAVED_POSTS } from '../data/mockData';

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const [activeTab, setActiveTab] = useState<'events' | 'saved'>('events');
  const user = CURRENT_USER;

  const stats = [
    { label: 'Rounds', value: user.stats.rounds },
    { label: 'Avg Score', value: user.stats.avgScore.toFixed(1) },
    { label: 'Events', value: user.stats.tournaments },
    { label: 'Best', value: user.stats.bestScore },
  ];

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
      >
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.headerEyebrow}>YOUR PROFILE</Text>
            <Text style={styles.headerTitle}>Profile</Text>
          </View>
          <TouchableOpacity
            style={styles.settingsBtn}
            activeOpacity={0.7}
            onPress={() => Alert.alert('Settings', 'Settings coming soon.')}
          >
            <Ionicons name="settings-outline" size={20} color={COLORS.text} />
          </TouchableOpacity>
        </View>
        <View style={styles.goldDivider} />

        {/* Profile Hero */}
        <View style={styles.profileHero}>
          <LinearGradient
            colors={[COLORS.surface, COLORS.background]}
            style={styles.heroGradient}
          >
            <View style={styles.avatarWrap}>
              <Image source={{ uri: user.avatar }} style={styles.avatar} />
              <View style={styles.hcpBadge}>
                <Text style={styles.hcpValue}>{user.handicap}</Text>
                <Text style={styles.hcpLabel}>HCP</Text>
              </View>
            </View>
            <Text style={styles.userName}>{user.name}</Text>
            <Text style={styles.userHandle}>{user.handle}</Text>
            <View style={styles.locationRow}>
              <Ionicons name="location-outline" size={12} color={COLORS.textMuted} />
              <Text style={styles.locationText}>{user.location}</Text>
              <Text style={styles.dotSep}>·</Text>
              <Text style={styles.sinceText}>Member since {user.memberSince}</Text>
            </View>

            {/* Badges */}
            <View style={styles.badgesRow}>
              {user.badges.map((badge) => (
                <View key={badge} style={styles.badge}>
                  <Text style={styles.badgeText}>{badge}</Text>
                </View>
              ))}
            </View>

            {/* Edit Button */}
            <TouchableOpacity
              style={styles.editBtn}
              activeOpacity={0.8}
              onPress={() => Alert.alert('Edit Profile', 'Profile editing coming soon.')}
            >
              <Ionicons name="create-outline" size={16} color={COLORS.background} />
              <Text style={styles.editBtnText}>Edit Profile</Text>
            </TouchableOpacity>
          </LinearGradient>
        </View>

        {/* Stats Row */}
        <View style={styles.statsRow}>
          {stats.map((stat) => (
            <View key={stat.label} style={styles.statItem}>
              <Text style={styles.statValue}>{stat.value}</Text>
              <Text style={styles.statLabel}>{stat.label}</Text>
            </View>
          ))}
        </View>

        {/* Favorite Course */}
        <View style={[styles.courseCard, SHADOW.sm]}>
          <Ionicons name="golf" size={20} color={COLORS.primary} />
          <View style={styles.courseInfo}>
            <Text style={styles.courseLabelText}>Favorite Course</Text>
            <Text style={styles.courseNameText}>{user.favoriteCourse}</Text>
          </View>
          <Ionicons name="heart" size={18} color={COLORS.primary} />
        </View>

        {/* Bio */}
        <View style={styles.bioSection}>
          <Text style={styles.sectionTitle}>About</Text>
          <Text style={styles.bioText}>{user.bio}</Text>
        </View>

        {/* Tabs */}
        <View style={styles.tabsRow}>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'events' && styles.tabActive]}
            onPress={() => setActiveTab('events')}
            activeOpacity={0.8}
          >
            <Ionicons
              name="calendar-outline"
              size={16}
              color={activeTab === 'events' ? COLORS.background : COLORS.textMuted}
            />
            <Text style={[styles.tabText, activeTab === 'events' && styles.tabTextActive]}>
              Events
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'saved' && styles.tabActive]}
            onPress={() => setActiveTab('saved')}
            activeOpacity={0.8}
          >
            <Ionicons
              name="bookmark-outline"
              size={16}
              color={activeTab === 'saved' ? COLORS.background : COLORS.textMuted}
            />
            <Text style={[styles.tabText, activeTab === 'saved' && styles.tabTextActive]}>
              Saved
            </Text>
          </TouchableOpacity>
        </View>

        {/* Tab Content */}
        {activeTab === 'events' ? (
          <View style={styles.tabContent}>
            {MY_EVENTS.map((event) => (
              <View key={event.id} style={[styles.eventItem, SHADOW.sm]}>
                <Image source={{ uri: event.image }} style={styles.eventThumb} />
                <View style={styles.eventInfo}>
                  <Text style={styles.eventTitle} numberOfLines={1}>{event.title}</Text>
                  <Text style={styles.eventCourse} numberOfLines={1}>{event.course}</Text>
                  <View style={styles.eventDateRow}>
                    <Ionicons name="calendar-outline" size={11} color={COLORS.primary} />
                    <Text style={styles.eventDate}>{event.date}</Text>
                  </View>
                </View>
                <View style={styles.eventStatus}>
                  <View style={styles.rsvpdBadge}>
                    <Ionicons name="checkmark" size={10} color={COLORS.background} />
                    <Text style={styles.rsvpdText}>RSVPd</Text>
                  </View>
                </View>
              </View>
            ))}
          </View>
        ) : (
          <View style={styles.tabContent}>
            {MY_SAVED_POSTS.map((post) => (
              <View key={post.id} style={[styles.savedPost, SHADOW.sm]}>
                <Image source={{ uri: post.image }} style={styles.savedPostImage} />
                <View style={styles.savedPostInfo}>
                  <View style={styles.savedPostAuthor}>
                    <Image source={{ uri: post.author.avatar }} style={styles.savedAuthorAvatar} />
                    <Text style={styles.savedAuthorName}>{post.author.name}</Text>
                  </View>
                  <Text style={styles.savedCaption} numberOfLines={2}>
                    {post.caption}
                  </Text>
                  <View style={styles.savedStats}>
                    <Ionicons name="heart" size={12} color="#F87171" />
                    <Text style={styles.savedStatText}>{post.likes}</Text>
                    <Ionicons name="chatbubble-outline" size={12} color={COLORS.textMuted} />
                    <Text style={styles.savedStatText}>{post.comments}</Text>
                  </View>
                </View>
              </View>
            ))}
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.base,
    paddingTop: SPACING.md,
    paddingBottom: SPACING.base,
  },
  headerEyebrow: {
    fontSize: 10,
    fontWeight: '700',
    color: COLORS.primary,
    letterSpacing: 2.5,
    marginBottom: 3,
  },
  headerTitle: {
    fontSize: 26,
    fontWeight: '800',
    color: COLORS.text,
    letterSpacing: 0.5,
  },
  settingsBtn: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: COLORS.surface,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: COLORS.border,
  },
  goldDivider: {
    height: 1.5,
    backgroundColor: COLORS.primary,
    marginHorizontal: SPACING.base,
    marginBottom: SPACING.md,
    opacity: 0.4,
  },
  profileHero: {
    marginHorizontal: SPACING.base,
    borderRadius: RADIUS.xl,
    overflow: 'hidden',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: COLORS.cardBorder,
  },
  heroGradient: {
    padding: SPACING.xl,
    alignItems: 'center',
    gap: 6,
  },
  avatarWrap: {
    position: 'relative',
    marginBottom: 4,
  },
  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    borderWidth: 3,
    borderColor: COLORS.primary,
  },
  hcpBadge: {
    position: 'absolute',
    bottom: -4,
    right: -8,
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.md,
    paddingHorizontal: 8,
    paddingVertical: 3,
    alignItems: 'center',
  },
  hcpValue: {
    fontSize: 14,
    fontWeight: '900',
    color: COLORS.background,
  },
  hcpLabel: {
    fontSize: 7,
    fontWeight: '800',
    color: 'rgba(0,0,0,0.5)',
    letterSpacing: 1,
  },
  userName: {
    fontSize: 22,
    fontWeight: '800',
    color: COLORS.text,
    marginTop: 4,
  },
  userHandle: {
    fontSize: 13,
    color: COLORS.textMuted,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  locationText: {
    fontSize: 11,
    color: COLORS.textMuted,
  },
  dotSep: {
    color: COLORS.textMuted,
    fontSize: 11,
  },
  sinceText: {
    fontSize: 11,
    color: COLORS.textMuted,
  },
  badgesRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 6,
    marginTop: 4,
  },
  badge: {
    backgroundColor: COLORS.primaryMuted,
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: RADIUS.full,
  },
  badgeText: {
    fontSize: 10,
    color: COLORS.goldLight,
    fontWeight: '600',
  },
  editBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: COLORS.primary,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: RADIUS.full,
    marginTop: 8,
  },
  editBtnText: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.background,
  },
  statsRow: {
    flexDirection: 'row',
    marginHorizontal: SPACING.base,
    marginTop: SPACING.md,
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.md,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: COLORS.border,
    overflow: 'hidden',
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: SPACING.md,
    borderRightWidth: StyleSheet.hairlineWidth,
    borderRightColor: COLORS.border,
  },
  statValue: {
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.primary,
  },
  statLabel: {
    fontSize: 10,
    color: COLORS.textMuted,
    fontWeight: '500',
    marginTop: 2,
  },
  courseCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
    backgroundColor: COLORS.card,
    marginHorizontal: SPACING.base,
    marginTop: SPACING.md,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: COLORS.cardBorder,
  },
  courseInfo: {
    flex: 1,
  },
  courseLabelText: {
    fontSize: 10,
    color: COLORS.textMuted,
    fontWeight: '600',
    letterSpacing: 0.8,
    textTransform: 'uppercase',
  },
  courseNameText: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.text,
    marginTop: 2,
  },
  bioSection: {
    paddingHorizontal: SPACING.base,
    marginTop: SPACING.lg,
    gap: SPACING.sm,
  },
  sectionTitle: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.primary,
    letterSpacing: 2,
    textTransform: 'uppercase',
  },
  bioText: {
    fontSize: 14,
    color: COLORS.textSecondary,
    lineHeight: 21,
  },
  tabsRow: {
    flexDirection: 'row',
    marginHorizontal: SPACING.base,
    marginTop: SPACING.xl,
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.md,
    padding: 4,
    gap: 4,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: COLORS.border,
  },
  tab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 10,
    borderRadius: RADIUS.sm,
  },
  tabActive: {
    backgroundColor: COLORS.primary,
  },
  tabText: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.textMuted,
  },
  tabTextActive: {
    color: COLORS.background,
  },
  tabContent: {
    paddingHorizontal: SPACING.base,
    marginTop: SPACING.md,
    gap: SPACING.sm,
  },
  eventItem: {
    flexDirection: 'row',
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.md,
    overflow: 'hidden',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: COLORS.cardBorder,
    alignItems: 'center',
  },
  eventThumb: {
    width: 72,
    height: 72,
  },
  eventInfo: {
    flex: 1,
    padding: SPACING.sm,
    gap: 3,
  },
  eventTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.text,
  },
  eventCourse: {
    fontSize: 11,
    color: COLORS.textMuted,
  },
  eventDateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  eventDate: {
    fontSize: 11,
    color: COLORS.textSecondary,
  },
  eventStatus: {
    paddingRight: SPACING.sm,
  },
  rsvpdBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    backgroundColor: COLORS.goldDim,
    paddingHorizontal: 7,
    paddingVertical: 4,
    borderRadius: RADIUS.full,
  },
  rsvpdText: {
    fontSize: 9,
    fontWeight: '700',
    color: COLORS.goldLight,
    letterSpacing: 0.5,
  },
  savedPost: {
    flexDirection: 'row',
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.md,
    overflow: 'hidden',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: COLORS.cardBorder,
  },
  savedPostImage: {
    width: 90,
    height: 90,
  },
  savedPostInfo: {
    flex: 1,
    padding: SPACING.sm,
    gap: 5,
  },
  savedPostAuthor: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  savedAuthorAvatar: {
    width: 18,
    height: 18,
    borderRadius: 9,
  },
  savedAuthorName: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.text,
  },
  savedCaption: {
    fontSize: 12,
    color: COLORS.textSecondary,
    lineHeight: 16,
  },
  savedStats: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  savedStatText: {
    fontSize: 11,
    color: COLORS.textMuted,
    marginRight: 4,
  },
});
