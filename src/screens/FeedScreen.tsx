import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Image,
  StyleSheet,
  RefreshControl,
  Animated,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';

import { COLORS, SPACING, RADIUS, SHADOW } from '../constants/theme';
import { POSTS } from '../data/mockData';
import type { Post } from '../types';

export default function FeedScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();
  const [posts, setPosts] = useState(POSTS);
  const [refreshing, setRefreshing] = useState(false);

  const toggleLike = (id: string) => {
    setPosts((prev) =>
      prev.map((p) =>
        p.id === id
          ? { ...p, liked: !p.liked, likes: p.liked ? p.likes - 1 : p.likes + 1 }
          : p,
      ),
    );
  };

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1200);
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backBtn}
          onPress={() => navigation.goBack()}
          activeOpacity={0.8}
        >
          <Ionicons name="chevron-back" size={22} color={COLORS.text} />
        </TouchableOpacity>
        <View>
          <Text style={styles.headerEyebrow}>MEMBERS ONLY</Text>
          <Text style={styles.headerTitle}>Club Feed</Text>
        </View>
        <TouchableOpacity style={styles.cameraBtn} activeOpacity={0.7}>
          <Ionicons name="camera-outline" size={22} color={COLORS.text} />
        </TouchableOpacity>
      </View>
      <View style={styles.goldDivider} />

      <FlatList
        data={posts}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={COLORS.primary} />
        }
        renderItem={({ item }) => (
          <PostCard post={item} onLike={() => toggleLike(item.id)} />
        )}
      />
    </View>
  );
}

function PostCard({ post, onLike }: { post: Post; onLike: () => void }) {
  return (
    <View style={styles.postCard}>
      {/* Author Header */}
      <View style={styles.postHeader}>
        <Image source={{ uri: post.author.avatar }} style={styles.authorAvatar} />
        <View style={styles.authorInfo}>
          <Text style={styles.authorName}>{post.author.name}</Text>
          <View style={styles.authorMeta}>
            <Text style={styles.authorHandle}>{post.author.handle}</Text>
            <Text style={styles.dotSep}>·</Text>
            <Text style={styles.postTime}>{post.timeAgo}</Text>
          </View>
        </View>
        <TouchableOpacity style={styles.moreBtn} activeOpacity={0.7}>
          <Ionicons name="ellipsis-horizontal" size={18} color={COLORS.textMuted} />
        </TouchableOpacity>
      </View>

      {/* Post Image */}
      <Image source={{ uri: post.image }} style={styles.postImage} />

      {/* Actions */}
      <View style={styles.postActions}>
        <TouchableOpacity
          style={styles.actionItem}
          onPress={onLike}
          activeOpacity={0.7}
        >
          <Ionicons
            name={post.liked ? 'heart' : 'heart-outline'}
            size={24}
            color={post.liked ? '#F87171' : COLORS.text}
          />
          <Text style={[styles.actionCount, post.liked && styles.actionCountLiked]}>
            {post.likes}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionItem} activeOpacity={0.7}>
          <Ionicons name="chatbubble-outline" size={22} color={COLORS.text} />
          <Text style={styles.actionCount}>{post.comments}</Text>
        </TouchableOpacity>
        <View style={{ flex: 1 }} />
        <TouchableOpacity activeOpacity={0.7}>
          <Ionicons name="bookmark-outline" size={22} color={COLORS.text} />
        </TouchableOpacity>
      </View>

      {/* Caption */}
      <View style={styles.captionSection}>
        <Text style={styles.captionText}>
          <Text style={styles.captionAuthor}>{post.author.name.split(' ')[0]} </Text>
          {post.caption}
        </Text>
        {post.tags.length > 0 && (
          <View style={styles.tagsRow}>
            {post.tags.map((tag) => (
              <TouchableOpacity key={tag} activeOpacity={0.7}>
                <Text style={styles.tag}>#{tag}</Text>
              </TouchableOpacity>
            ))}
          </View>
        )}
      </View>

      <View style={styles.postDivider} />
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
    alignItems: 'center',
    paddingHorizontal: SPACING.base,
    paddingTop: SPACING.md,
    paddingBottom: SPACING.base,
    gap: SPACING.md,
  },
  backBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: COLORS.surface,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: COLORS.border,
  },
  headerEyebrow: {
    fontSize: 10,
    fontWeight: '700',
    color: COLORS.primary,
    letterSpacing: 2.5,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: COLORS.text,
    letterSpacing: 0.3,
  },
  cameraBtn: {
    marginLeft: 'auto',
    width: 40,
    height: 40,
    borderRadius: 20,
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
  postCard: {
    backgroundColor: COLORS.background,
  },
  postHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.base,
    paddingVertical: SPACING.sm,
    gap: SPACING.sm,
  },
  authorAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 1.5,
    borderColor: COLORS.primary,
  },
  authorInfo: {
    flex: 1,
    gap: 2,
  },
  authorName: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.text,
  },
  authorMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  authorHandle: {
    fontSize: 12,
    color: COLORS.textMuted,
  },
  dotSep: {
    fontSize: 12,
    color: COLORS.textMuted,
  },
  postTime: {
    fontSize: 12,
    color: COLORS.textMuted,
  },
  moreBtn: {
    padding: 4,
  },
  postImage: {
    width: '100%',
    aspectRatio: 1,
  },
  postActions: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.base,
    paddingVertical: SPACING.md,
    gap: SPACING.base,
  },
  actionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  actionCount: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.text,
  },
  actionCountLiked: {
    color: '#F87171',
  },
  captionSection: {
    paddingHorizontal: SPACING.base,
    paddingBottom: SPACING.md,
    gap: 6,
  },
  captionText: {
    fontSize: 14,
    color: COLORS.textSecondary,
    lineHeight: 20,
  },
  captionAuthor: {
    fontWeight: '700',
    color: COLORS.text,
  },
  tagsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginTop: 2,
  },
  tag: {
    fontSize: 13,
    color: COLORS.primary,
    fontWeight: '500',
  },
  postDivider: {
    height: 6,
    backgroundColor: COLORS.surface,
  },
});
