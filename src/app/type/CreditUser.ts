export type SocialPlatform = 'github' | 'x' | 'qq' | 'telegram' | 'discord' | 'line';

export interface SocialLink {
    platform: SocialPlatform;
    handle: string;  // 用户名
}

export interface CreditUser {
    nickname: string;
    tags: string[];
    avatar: string;
    email?: string;
    socials: SocialLink[];
}