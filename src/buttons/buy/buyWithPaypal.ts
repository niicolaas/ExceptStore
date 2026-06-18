import {
    ActionRowBuilder,
    ButtonBuilder,
    ButtonStyle,
    ChannelType,
    EmbedBuilder,
    PermissionFlagsBits
} from "discord.js";
import { Button } from "../../interfaces";
import { config } from "dotenv";
import mongoose from "mongoose";
import "../../models/BotConfig";
import jConfig from "../../config/jConfig";

config();

const BotConfig = mongoose.model("botconfigkingbuilds");

async function getTerms(): Promise<string> {
    try {
        const doc = await BotConfig.findOne({ key: "termsEnglish" });
        if (doc?.value) return doc.value;
    } catch {}
    return jConfig.json.messages.termsInEnglish || "No Terms of Service configured.";
}

export default {
    data: {
        id: "buyWithPaypal"
    },
    run: async (client, interaction, args) => {
        try {
            const guild        = client.guilds.cache.get(interaction.guild.id);
            const guildChannels = guild.channels.cache;

            for (const [_channelId, channel] of guildChannels) {
                if (channel.name.includes("purchase")) {
                    const ticketOwnerId = channel.topic;
                    if (ticketOwnerId === interaction.user.id) {
                        await interaction.reply({
                            content: "<:icons:1132362259805507774> You already have an open purchase order!",
                            ephemeral: true
                        });
                        return;
                    }
                }
            }

            const buyChannelName = `purchase-${interaction.user.username.toLowerCase()}-${args[0]}`;

            const buyChannel = await guild.channels.create({
                name: buyChannelName,
                type: ChannelType.GuildText,
                parent: jConfig.json.channels.parentPurchase,
                topic: interaction.user.id,
                permissionOverwrites: [
                    {
                        id: interaction.user.id,
                        allow: [PermissionFlagsBits.SendMessages, PermissionFlagsBits.ViewChannel]
                    },
                    {
                        id: "1135754614294192139",
                        allow: [PermissionFlagsBits.SendMessages, PermissionFlagsBits.ViewChannel]
                    },
                    {
                        id: "1135754266552827904",
                        allow: [PermissionFlagsBits.SendMessages, PermissionFlagsBits.ViewChannel]
                    },
                    {
                        id: interaction.guild.roles.everyone,
                        deny: [PermissionFlagsBits.ViewChannel]
                    }
                ]
            });

            const termsText    = await getTerms();
            const termsPreview = termsText.length > 4000
                ? termsText.slice(0, 3990) + "\n\n**[...]**"
                : termsText;

            const termsMessage = new EmbedBuilder()
                .setTitle("📋  Terms of Service")
                .setDescription(termsPreview)
                .setColor("#800080")
                .setFooter({ text: "Please read and accept the terms before proceeding." })
                .setTimestamp();

            const acceptTerms = new ButtonBuilder()
                .setCustomId("acceptTermsPaypal")
                .setLabel("Accept Terms")
                .setEmoji("<:success:1132362911466139718>")
                .setStyle(ButtonStyle.Success);

            const recuseTerms = new ButtonBuilder()
                .setCustomId("closeTicket")
                .setLabel("Refuse Terms")
                .setEmoji("<:error:1132362855233101934>")
                .setStyle(ButtonStyle.Danger);

            await buyChannel.send({
                content: `||<@${interaction.user.id}>||`,
                embeds: [termsMessage],
                components: [new ActionRowBuilder().addComponents(acceptTerms, recuseTerms)]
            });

            const successEmbed = new EmbedBuilder()
                .setDescription("✅ Your purchase ticket has been created!")
                .setColor("#00c04b");

            const goPurchaseButton = new ButtonBuilder()
                .setLabel("Go to purchase")
                .setURL(buyChannel.url)
                .setStyle(ButtonStyle.Link);

            await interaction.reply({
                embeds: [successEmbed],
                components: [new ActionRowBuilder().addComponents(goPurchaseButton)],
                ephemeral: true
            });

        } catch (err: any) {
            console.error(`Error on Button buyWithPaypal: ${err}`);
        }
    }
} as Button;
