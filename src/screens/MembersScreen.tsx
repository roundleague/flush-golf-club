import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Image,
  StyleSheet,
  TextInput,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { COLORS, SPACING, RADIUS, SHADOW } from '../constants/theme';
import { MEMBERS } from '../data/mockData';
import type { Member, MembersStackParamList } from '../types';

type NavProp = NativeStackNavigationProp<MembersStackParamList, 'Members'>;

export default function MembersScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<NavProp>();
  const [search, setSearch] = useState('');

  const filtered = useMemo(
    () =>
      MEMBERS.filter(
        (m) =>
          m.name.toLowerCase().includes(search.toLowerCase()) ||
          m.favoriteCourse.toLowerCase().includes(search.toLowerCase()),
      ),
    [search],
  );

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.headerEyebrow}>COMMUNITY</Text>
          <Text style={styles.headerTitle}>Members</Text>
        </View>
        <View style={styles.headerCount}>
          <Text style={styles.headerCountNum}>{MEMBERS.length}</Text>
          <Text style={styles.headerCountLabel}>members</Text>
        </View>
      </View>
      <View style={styles.goldDivider} />

      {/* Search */}
      <View style={styles.searchWrap}>
        <View style={styles.searchBar}>
          <Ionicons name="search-outline" size={18} color={COLORS.textMuted} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search by name or course..."
            placeholderTextColor={COLORS.textMuted}
            value={search}
            onChangeText={setSearch}
            returnKeyType="search"
          />
          {search.length > 0 && (
            <TouchableOpacity onPress={() => setSearch('')} activeOpacity={0.7}>
              <Ionicons name="close-circle" size={18} color={COLORS.textMuted} />
            </TouchableOpacity>
          )}
        </View>
      </View>

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <MemberRow member={item} onPress={() => navigation.navigate('MemberDetail', { memberId: item.id })} />
        )}
        ListEmptyComponent={<EmptyState query={search} />}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
      />
    </View>
  );
}

function MemberRow({ member, onPress }: { member: Member; onPress: () => void }) {
  return (
    <TouchableOpacity style={[styles.memberRow, SHADOW.sm]} onPress={onPress} activeOpacity={0.82}>
      <Image source={{ uri: member.avatar }} style={styles.avatar} />
      <View style={styles.memberInfo}>
        <View style={styles.nameRow}>
          <Text style={styles.memberName}>{member.name}</Text>
          {member.badges.includes('Founding Member') && (
            <View style={styles.founderBadge}>
              <Text style={styles.founderBadgeText}>FOUNDER</Text>
            </View>
          )}
        </View>
        <Text style={styles.memberHandle}>{member.handle}</Text>
        <View style={styles.memberMeta}>
          <View style={styles.metaChip}>
            <Ionicons name="golf-outline" size={11} color={COLORS.primary} />
            <Text style={styles.metaChipText} numberOfLines={1}>
              {member.favoriteCourse}
            </Text>
          </View>
        </View>
      </View>
      <View style={styles.memberRight}>
        <View style={styles.hcpBox}>
          <Text style={styles.hcpValue}>{member.handicap}</Text>
          <Text style={styles.hcpLabel}>HCP</Text>
        </View>
        <Ionicons name="chevron-forward" size={16} color={COLORS.textMuted} />
      </View>
    </TouchableOpacity>
  );
}

function EmptyState({ query }: { query: string }) {
  return (
    <View style={styles.emptyState}>
      <Ionicons name="search-outline" size={40} color={COLORS.textMuted} />
      <Text style={styles.emptyTitle}>No results for "{query}"</Text>
      <Text style={styles.emptySubtitle}>Try searching by name or course name</Text>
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
  headerCount: {
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.md,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: COLORS.border,
  },
  headerCountNum: {
    fontSize: 20,
    fontWeight: '800',
    color: COLORS.primary,
  },
  headerCountLabel: {
    fontSize: 9,
    color: COLORS.textMuted,
    fontWeight: '600',
    letterSpacing: 1,
  },
  goldDivider: {
    height: 1.5,
    backgroundColor: COLORS.primary,
    marginHorizontal: SPACING.base,
    marginBottom: SPACING.md,
    opacity: 0.4,
  },
  searchWrap: {
    paddingHorizontal: SPACING.base,
    paddingBottom: SPACING.md,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.md,
    paddingHorizontal: SPACING.md,
    gap: SPACING.sm,
    height: 46,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: COLORS.border,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: COLORS.text,
    height: '100%',
  },
  list: {
    paddingHorizontal: SPACING.base,
    paddingBottom: 100,
  },
  memberRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: COLORS.cardBorder,
    gap: SPACING.md,
  },
  separator: {
    height: SPACING.sm,
  },
  avatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    borderWidth: 1.5,
    borderColor: COLORS.cardBorder,
  },
  memberInfo: {
    flex: 1,
    gap: 3,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  memberName: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.text,
  },
  founderBadge: {
    backgroundColor: COLORS.primaryMuted,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: RADIUS.full,
  },
  founderBadgeText: {
    fontSize: 8,
    fontWeight: '800',
    color: COLORS.primary,
    letterSpacing: 0.8,
  },
  memberHandle: {
    fontSize: 12,
    color: COLORS.textMuted,
    fontWeight: '400',
  },
  memberMeta: {
    flexDirection: 'row',
    gap: 6,
    marginTop: 2,
  },
  metaChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    flex: 1,
  },
  metaChipText: {
    fontSize: 11,
    color: COLORS.textSecondary,
    flex: 1,
  },
  memberRight: {
    alignItems: 'center',
    gap: 6,
  },
  hcpBox: {
    alignItems: 'center',
    backgroundColor: COLORS.surfaceElevated,
    borderRadius: RADIUS.sm,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  hcpValue: {
    fontSize: 15,
    fontWeight: '800',
    color: COLORS.primary,
  },
  hcpLabel: {
    fontSize: 8,
    color: COLORS.textMuted,
    fontWeight: '700',
    letterSpacing: 0.8,
  },
  emptyState: {
    alignItems: 'center',
    paddingTop: 60,
    gap: SPACING.md,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.text,
  },
  emptySubtitle: {
    fontSize: 13,
    color: COLORS.textMuted,
    textAlign: 'center',
  },
});
