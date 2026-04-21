import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  StyleSheet,
  Alert,
  RefreshControl,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { COLORS, SPACING, RADIUS, SHADOW } from '../constants/theme';
import { EVENTS } from '../data/mockData';
import type { Event } from '../types';

const EVENT_TYPE_COLORS: Record<Event['type'], string> = {
  scramble: '#4ADE80',
  stroke: '#60A5FA',
  match: '#F87171',
  social: '#C084FC',
};

const EVENT_TYPE_LABELS: Record<Event['type'], string> = {
  scramble: 'Scramble',
  stroke: 'Stroke Play',
  match: 'Match Play',
  social: 'Social',
};

export default function EventsScreen() {
  const insets = useSafeAreaInsets();
  const [rsvpd, setRsvpd] = useState<Set<string>>(new Set());
  const [refreshing, setRefreshing] = useState(false);

  const toggleRsvp = (id: string) => {
    setRsvpd((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
        Alert.alert('RSVP Confirmed', 'You\'ve been added to the waitlist. See you on the course.');
      }
      return next;
    });
  };

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1000);
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.headerEyebrow}>SEASON 2025</Text>
          <Text style={styles.headerTitle}>Events</Text>
        </View>
        <TouchableOpacity style={styles.filterBtn} activeOpacity={0.7}>
          <Ionicons name="options-outline" size={20} color={COLORS.text} />
        </TouchableOpacity>
      </View>
      <View style={styles.goldDivider} />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100, paddingTop: SPACING.md }}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={COLORS.primary} />
        }
      >
        {/* Stats row */}
        <View style={styles.statsRow}>
          <StatChip label="Upcoming" value="5" />
          <StatChip label="Members RSVPd" value="48" />
          <StatChip label="Your Events" value="2" active />
        </View>

        {/* Event Cards */}
        <View style={{ marginTop: SPACING.lg, gap: SPACING.md, paddingHorizontal: SPACING.base }}>
          {EVENTS.map((event, idx) => (
            <EventCard
              key={event.id}
              event={event}
              rsvpd={rsvpd.has(event.id)}
              onRsvp={() => toggleRsvp(event.id)}
              featured={idx === 0}
            />
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

function StatChip({ label, value, active }: { label: string; value: string; active?: boolean }) {
  return (
    <View style={[styles.statChip, active && styles.statChipActive]}>
      <Text style={[styles.statChipValue, active && styles.statChipValueActive]}>{value}</Text>
      <Text style={[styles.statChipLabel, active && styles.statChipLabelActive]}>{label}</Text>
    </View>
  );
}

function EventCard({
  event,
  rsvpd,
  onRsvp,
  featured,
}: {
  event: Event;
  rsvpd: boolean;
  onRsvp: () => void;
  featured: boolean;
}) {
  const fillPct = ((event.totalSpots - event.spotsLeft) / event.totalSpots) * 100;
  const typeColor = EVENT_TYPE_COLORS[event.type];
  const almostFull = event.spotsLeft <= 6;

  return (
    <View style={[styles.eventCard, SHADOW.md, featured && styles.eventCardFeatured]}>
      {/* Image */}
      <View style={styles.eventImageWrap}>
        <Image source={{ uri: event.image }} style={styles.eventImage} />
        <LinearGradient
          colors={['transparent', 'rgba(0,0,0,0.7)']}
          style={styles.eventImageGradient}
        />
        <View style={styles.eventImageBadges}>
          <View style={[styles.typeBadge, { borderColor: typeColor }]}>
            <Text style={[styles.typeBadgeText, { color: typeColor }]}>
              {EVENT_TYPE_LABELS[event.type].toUpperCase()}
            </Text>
          </View>
          {featured && (
            <View style={styles.featuredBadge}>
              <Ionicons name="star" size={9} color={COLORS.background} />
              <Text style={styles.featuredBadgeText}>FEATURED</Text>
            </View>
          )}
        </View>
        <View style={styles.entryFeeTag}>
          <Text style={styles.entryFeeText}>{event.entryFee}</Text>
        </View>
      </View>

      {/* Content */}
      <View style={styles.eventContent}>
        <Text style={styles.eventTitle}>{event.title}</Text>
        <Text style={styles.eventSubtitle}>{event.subtitle}</Text>

        <View style={styles.eventMetaGrid}>
          <View style={styles.metaItem}>
            <Ionicons name="location-outline" size={13} color={COLORS.primary} />
            <Text style={styles.metaText} numberOfLines={1}>{event.course}</Text>
          </View>
          <View style={styles.metaItem}>
            <Ionicons name="calendar-outline" size={13} color={COLORS.primary} />
            <Text style={styles.metaText}>{event.date}</Text>
          </View>
          <View style={styles.metaItem}>
            <Ionicons name="time-outline" size={13} color={COLORS.primary} />
            <Text style={styles.metaText}>{event.time}</Text>
          </View>
          <View style={styles.metaItem}>
            <Ionicons name="people-outline" size={13} color={almostFull ? '#F87171' : COLORS.primary} />
            <Text style={[styles.metaText, almostFull && styles.metaTextRed]}>
              {event.spotsLeft} spots left
            </Text>
          </View>
        </View>

        {/* Spots fill bar */}
        <View style={styles.spotsSection}>
          <View style={styles.spotsBarBg}>
            <View style={[styles.spotsBarFill, { width: `${fillPct}%` as any }]} />
          </View>
          <Text style={styles.spotsFraction}>
            {event.totalSpots - event.spotsLeft}/{event.totalSpots}
          </Text>
        </View>

        {/* RSVP */}
        <TouchableOpacity
          style={[styles.rsvpBtn, rsvpd && styles.rsvpBtnActive]}
          onPress={onRsvp}
          activeOpacity={0.8}
        >
          {rsvpd ? (
            <>
              <Ionicons name="checkmark-circle" size={16} color={COLORS.background} />
              <Text style={styles.rsvpBtnText}>RSVPd</Text>
            </>
          ) : (
            <>
              <Text style={styles.rsvpBtnText}>RSVP Now</Text>
              <Ionicons name="arrow-forward" size={14} color={COLORS.background} />
            </>
          )}
        </TouchableOpacity>
      </View>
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
  filterBtn: {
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
  statsRow: {
    flexDirection: 'row',
    paddingHorizontal: SPACING.base,
    gap: SPACING.sm,
  },
  statChip: {
    flex: 1,
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    alignItems: 'center',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: COLORS.border,
  },
  statChipActive: {
    backgroundColor: COLORS.primaryMuted,
    borderColor: COLORS.primary,
  },
  statChipValue: {
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.text,
  },
  statChipValueActive: {
    color: COLORS.goldLight,
  },
  statChipLabel: {
    fontSize: 10,
    color: COLORS.textMuted,
    fontWeight: '500',
    marginTop: 2,
    textAlign: 'center',
  },
  statChipLabelActive: {
    color: COLORS.primary,
  },
  eventCard: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.xl,
    overflow: 'hidden',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: COLORS.cardBorder,
  },
  eventCardFeatured: {
    borderColor: COLORS.goldDim,
    borderWidth: 1,
  },
  eventImageWrap: {
    height: 180,
    position: 'relative',
  },
  eventImage: {
    width: '100%',
    height: '100%',
  },
  eventImageGradient: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 80,
  },
  eventImageBadges: {
    position: 'absolute',
    top: SPACING.sm,
    left: SPACING.sm,
    flexDirection: 'row',
    gap: SPACING.xs,
  },
  typeBadge: {
    borderWidth: 1,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: RADIUS.full,
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  typeBadgeText: {
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 1,
  },
  featuredBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    backgroundColor: COLORS.primary,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: RADIUS.full,
  },
  featuredBadgeText: {
    fontSize: 9,
    fontWeight: '700',
    color: COLORS.background,
    letterSpacing: 1,
  },
  entryFeeTag: {
    position: 'absolute',
    bottom: SPACING.sm,
    right: SPACING.sm,
    backgroundColor: 'rgba(0,0,0,0.7)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: RADIUS.full,
    borderWidth: 1,
    borderColor: COLORS.goldDim,
  },
  entryFeeText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.goldLight,
  },
  eventContent: {
    padding: SPACING.base,
    gap: 8,
  },
  eventTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.text,
    letterSpacing: 0.2,
  },
  eventSubtitle: {
    fontSize: 12,
    color: COLORS.textMuted,
    fontWeight: '500',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
    marginTop: -4,
  },
  eventMetaGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 2,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    width: '47%',
  },
  metaText: {
    fontSize: 12,
    color: COLORS.textSecondary,
    flex: 1,
  },
  metaTextRed: {
    color: '#F87171',
    fontWeight: '600',
  },
  spotsSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    marginTop: 2,
  },
  spotsBarBg: {
    flex: 1,
    height: 4,
    backgroundColor: COLORS.surfaceElevated,
    borderRadius: 2,
    overflow: 'hidden',
  },
  spotsBarFill: {
    height: '100%',
    backgroundColor: COLORS.primary,
    borderRadius: 2,
  },
  spotsFraction: {
    fontSize: 11,
    color: COLORS.textMuted,
    fontWeight: '500',
    minWidth: 40,
    textAlign: 'right',
  },
  rsvpBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: COLORS.primary,
    paddingVertical: 13,
    borderRadius: RADIUS.md,
    marginTop: 4,
  },
  rsvpBtnActive: {
    backgroundColor: COLORS.goldDim,
  },
  rsvpBtnText: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.background,
    letterSpacing: 0.5,
  },
});
