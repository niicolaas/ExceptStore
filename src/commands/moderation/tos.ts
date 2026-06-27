import { ApplicationCommandType, EmbedBuilder } from "discord.js";
import { Command } from "../../interfaces";
import mongoose from "mongoose";
import "../../models/BotConfig";
import jConfig from "../../config/jConfig";

const BotConfig = mongoose.model("botconfigkingbuilds");

export default {
    data: {
        name: "tos",
        description: "Manage the Terms of Service",
        type: ApplicationCommandType.ChatInput,
        options: [
            {
                name: "view",
                type: 1,
                description: "View the current Terms of Service",
                options: []
            },
            {
                name: "set",
                type: 1,
                description: "Update the Terms of Service content",
                options: [
                    {
                        name: "content",
                        description: "The new Terms of Service text",
                        type: 3,
                        required: true
                    }
                ]
            }
        ]
    },
    permission: ["Administrator"],
    run: async (_client, interaction) => {
        const sub = interaction.options.getSubcommand();

        if (sub === "view") {
            try {
                const doc = await BotConfig.findOne({ key: "termsPortuguese" });
                const terms = doc?.value ?? jConfig.json.messages.termsInPortuguese ?? "Nenhum Termo de Serviço configurado.";

                const buffer = Buffer.from(terms, "utf-8");

                const embed = new EmbedBuilder()
                    .setColor("#800080")
                    .setTitle("📋  Termos de Serviço")
                    .setDescription("> Os Termos de Serviço completos estão anexados abaixo como arquivo de texto.")
                    .addFields({
                        name: "📝  Prévia",
                        value: terms.length > 1000 ? terms.slice(0, 997) + "..." : terms
                    })
                    .setImage("https://i.imgur.com/IieBKur.png")
                    .setFooter({ text: "Except Store • Termos de Serviço", iconURL: interaction.guild?.iconURL() ?? undefined })
                    .setTimestamp();

                await interaction.reply({
                    embeds: [embed],
                    files: [{ attachment: buffer, name: "termos-de-servico.txt" }]
                });
            } catch (err) {
                console.error("[ToS View] Error:", err);
                await interaction.reply({ content: "❌ Falha ao recuperar os Termos de Serviço.", ephemeral: true });
            }
        }

        if (sub === "set") {
            const content = interaction.options.getString("content", true);

            try {
                await BotConfig.findOneAndUpdate(
                    { key: "termsPortuguese" },
                    { key: "termsPortuguese", value: content },
                    { upsert: true, new: true }
                );

                const embed = new EmbedBuilder()
                    .setColor("#00C851")
                    .setTitle("✅  Terms of Service Updated")
                    .setDescription("> The Terms of Service have been successfully updated.")
                    .addFields({
                        name: "📝  New Content Preview",
                        value: content.length > 1020 ? content.slice(0, 1017) + "..." : content
                    })
                    .setFooter({
                        text: `Updated by ${interaction.user.username}`,
                        iconURL: interaction.user.displayAvatarURL()
                    })
                    .setTimestamp();

                await interaction.reply({ embeds: [embed], ephemeral: true });
            } catch (err) {
                console.error("[ToS Set] Error:", err);
                await interaction.reply({ content: "❌ Failed to update the Terms of Service.", ephemeral: true });
            }
        }
    }
} as Command;
