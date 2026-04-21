import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { View, StyleSheet } from 'react-native';

import { COLORS } from '../constants/theme';
import type { RootTabParamList, HomeStackParamList, MembersStackParamList } from '../types';

import HomeScreen from '../screens/HomeScreen';
import FeedScreen from '../screens/FeedScreen';
import EventsScreen from '../screens/EventsScreen';
import LeaderboardScreen from '../screens/LeaderboardScreen';
import MembersScreen from '../screens/MembersScreen';
import MemberDetailScreen from '../screens/MemberDetailScreen';
import ProfileScreen from '../screens/ProfileScreen';

const Tab = createBottomTabNavigator<RootTabParamList>();
const HomeStack = createNativeStackNavigator<HomeStackParamList>();
const MembersStack = createNativeStackNavigator<MembersStackParamList>();

function HomeNavigator() {
  return (
    <HomeStack.Navigator screenOptions={{ headerShown: false }}>
      <HomeStack.Screen name="Home" component={HomeScreen} />
      <HomeStack.Screen name="Feed" component={FeedScreen} />
    </HomeStack.Navigator>
  );
}

function MembersNavigator() {
  return (
    <MembersStack.Navigator screenOptions={{ headerShown: false }}>
      <MembersStack.Screen name="Members" component={MembersScreen} />
      <MembersStack.Screen name="MemberDetail" component={MemberDetailScreen} />
    </MembersStack.Navigator>
  );
}

type TabIconName = keyof typeof Ionicons.glyphMap;

const TAB_ICONS: Record<string, { active: TabIconName; inactive: TabIconName }> = {
  HomeTab: { active: 'home', inactive: 'home-outline' },
  EventsTab: { active: 'calendar', inactive: 'calendar-outline' },
  LeaderboardTab: { active: 'trophy', inactive: 'trophy-outline' },
  MembersTab: { active: 'people', inactive: 'people-outline' },
  ProfileTab: { active: 'person', inactive: 'person-outline' },
};

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarStyle: styles.tabBar,
          tabBarBackground: () => <View style={styles.tabBarBg} />,
          tabBarActiveTintColor: COLORS.primary,
          tabBarInactiveTintColor: COLORS.textMuted,
          tabBarLabelStyle: styles.tabLabel,
          tabBarItemStyle: styles.tabItem,
          tabBarIcon: ({ focused, color, size }) => {
            const icons = TAB_ICONS[route.name];
            const iconName = focused ? icons.active : icons.inactive;
            return <Ionicons name={iconName} size={size - 2} color={color} />;
          },
        })}
      >
        <Tab.Screen name="HomeTab" component={HomeNavigator} options={{ title: 'Home' }} />
        <Tab.Screen name="EventsTab" component={EventsScreen} options={{ title: 'Events' }} />
        <Tab.Screen name="LeaderboardTab" component={LeaderboardScreen} options={{ title: 'Leaderboard' }} />
        <Tab.Screen name="MembersTab" component={MembersNavigator} options={{ title: 'Members' }} />
        <Tab.Screen name="ProfileTab" component={ProfileScreen} options={{ title: 'Profile' }} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    position: 'absolute',
    borderTopWidth: 0,
    height: 80,
    paddingBottom: 16,
    paddingTop: 8,
  },
  tabBarBg: {
    flex: 1,
    backgroundColor: COLORS.surface,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: COLORS.border,
  },
  tabLabel: {
    fontSize: 11,
    fontWeight: '500',
    letterSpacing: 0.2,
  },
  tabItem: {
    paddingTop: 2,
  },
});
