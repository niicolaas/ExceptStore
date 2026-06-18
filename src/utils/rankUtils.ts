export interface RankTier {
    name:    string;
    minSpent: number;
    emoji:   string;
    color:   `#${string}`;
    roleKey: string;
}

export const RANK_TIERS: readonly RankTier[] = [
    { name: "Customer", minSpent: 0,   emoji: "👤", color: "#808080", roleKey: "customer" },
    { name: "Bronze",   minSpent: 50,  emoji: "🥉", color: "#CD7F32", roleKey: "bronze"   },
    { name: "Silver",   minSpent: 150, emoji: "🥈", color: "#C0C0C0", roleKey: "silver"   },
    { name: "Gold",     minSpent: 300, emoji: "🥇", color: "#FFD700", roleKey: "gold"     },
    { name: "Diamond",  minSpent: 500, emoji: "💎", color: "#00BFFF", roleKey: "diamond"  },
] as const;

export function computeRank(moneyInvested: number): RankTier {
    let tier: RankTier = RANK_TIERS[0];
    for (const t of RANK_TIERS) {
        if (moneyInvested >= t.minSpent) tier = t;
        else break;
    }
    return tier;
}

export function getRankTierByName(name: string): RankTier {
    return RANK_TIERS.find(t => t.name === name) ?? RANK_TIERS[0];
}
