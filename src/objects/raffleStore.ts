export interface RaffleData {
    prize: string;
    winners: number;
    hostId: string;
    hostUsername: string;
    hostAvatarURL: string;
    participants: Set<string>;
    messageId: string;
    channelId: string;
    guildId: string;
    endsAt: number;
    ended: boolean;
}

export const activeRaffles = new Map<string, RaffleData>();
