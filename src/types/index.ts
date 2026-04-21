export interface Member {
  id: string;
  name: string;
  handle: string;
  handicap: number;
  favoriteCourse: string;
  avatar: string;
  coverImage: string;
  bio: string;
  location: string;
  memberSince: string;
  stats: MemberStats;
  badges: string[];
}

export interface MemberStats {
  rounds: number;
  avgScore: number;
  birdies: number;
  eagles: number;
  tournaments: number;
  bestScore: number;
}

export interface Event {
  id: string;
  title: string;
  subtitle: string;
  course: string;
  location: string;
  date: string;
  time: string;
  spotsLeft: number;
  totalSpots: number;
  image: string;
  type: 'scramble' | 'stroke' | 'match' | 'social';
  featured: boolean;
  entryFee: string;
  description: string;
}

export interface Post {
  id: string;
  author: Member;
  image: string;
  caption: string;
  likes: number;
  comments: number;
  timeAgo: string;
  liked: boolean;
  tags: string[];
}

export interface LeaderboardEntry {
  rank: number;
  member: Member;
  avgScore: number;
  rounds: number;
  trend: 'up' | 'down' | 'same';
  points: number;
}

export type RootTabParamList = {
  HomeTab: undefined;
  EventsTab: undefined;
  LeaderboardTab: undefined;
  MembersTab: undefined;
  ProfileTab: undefined;
};

export type HomeStackParamList = {
  Home: undefined;
  Feed: undefined;
};

export type MembersStackParamList = {
  Members: undefined;
  MemberDetail: { memberId: string };
};
