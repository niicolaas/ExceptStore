import { ApplicationCommandType, EmbedBuilder } from "discord.js";
import { Command } from "../../interfaces";
import mongoose from "mongoose";
import "../../models/Customer";
import { computeRank } from "../../utils/rankUtils";

const CustomerModel = mongoose.model("customerkingbuilds");

export default {
    data: {
        name: "ranking",
        description: "View the top customers leaderboard",
        type: ApplicationCommandType.ChatInput,
    },
    run: async (_client, interaction) => {
        await interaction.deferReply();

        try {
            const topCustomers = await CustomerModel
                .find({ moneyInvested: { $gt: 0 } })
                .sort({ moneyInvested: -1 })
                .limit(10)
                .lean();

            if (!topCustomers || topCustomers.length === 0) {
                return interaction.editReply({
                    content: "📊 No purchase data yet. Be the first to make a purchase!"
                });
            }

            const medals = ["🥇", "🥈", "🥉"];

            const rows = (topCustomers as any[]).map((c, i) => {
                const rank  = computeRank(c.moneyInvested);
                const pos   = medals[i] ?? `**#${i + 1}**`;
                const spent = `$${c.moneyInvested.toFixed(2)}`;
                return (
                    `${pos} ${rank.emoji}  <@${c.customerid}>\n` +
                    `> 💰 **${spent}** invested · 🛒 **${c.boughts}** purchase${c.boughts !== 1 ? "s" : ""} · \`${rank.name}\``
                );
            });

            const embed = new EmbedBuilder()
                .setColor("#FFD700")
                .setTitle("👑  Except Store — Customer Leaderboard")
                .setDescription(rows.join("\n\n"))
                .setThumbnail(interaction.guild?.iconURL() ?? null)
                .setFooter({
                    text: `Top ${topCustomers.length} customers by total spending`,
                    iconURL: interaction.guild?.iconURL() ?? undefined
                })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });

        } catch (err) {
            console.error("[Ranking] Error:", err);
            await interaction.editReply({ content: "❌ Failed to load leaderboard data." });
        }
    }
} as Command;
