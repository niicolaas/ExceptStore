import { EmbedBuilder } from "discord.js";
import { Button } from "../../interfaces";
import { activeRaffles } from "../../objects/raffleStore";

export default {
    data: { id: "raffle" },
    run: async (_client, interaction) => {
        const raffleId = interaction.message.id;
        const raffle   = activeRaffles.get(raffleId);

        if (!raffle || raffle.ended) {
            return interaction.reply({
                content: "❌ This raffle has already ended.",
                ephemeral: true
            });
        }

        if (raffle.participants.has(interaction.user.id)) {
            return interaction.reply({
                content: "🎟️ You have **already entered** this raffle! Good luck! 🍀",
                ephemeral: true
            });
        }

        raffle.participants.add(interaction.user.id);
        const totalEntries = raffle.participants.size;

        const current = interaction.message.embeds[0];
        const updated = EmbedBuilder.from(current).setFields(
            { name: "🏆  Prize",   value: `\`${raffle.prize}\``,                                           inline: false },
            { name: "👑  Winners", value: `**${raffle.winners}** winner${raffle.winners > 1 ? "s" : ""}`,  inline: true  },
            { name: "⏰  Ends",    value: `<t:${raffle.endsAt}:R>`,                                        inline: true  },
            {
                name: "🎟️  Entries",
                value: `**${totalEntries}** participant${totalEntries !== 1 ? "s" : ""}`,
                inline: true
            }
        );

        await interaction.update({ embeds: [updated] });

        await interaction.followUp({
            content: `✅ You've successfully entered the raffle for **${raffle.prize}**! Good luck! 🍀`,
            ephemeral: true
        });
    }
} as Button;
