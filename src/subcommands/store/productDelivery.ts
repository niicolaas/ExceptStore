import mongoose from "mongoose";
import "../../models/Product";
import "../../models/StoreData";
import {
    ActionRowBuilder,
    ButtonBuilder,
    ButtonStyle,
    EmbedBuilder,
    TextChannel
} from "discord.js";
import customerHandler from "../../handlers/customerHandler";
import jConfig from "../../config/jConfig";

const Product   = mongoose.model("productkingbuilds");
const StoreData = mongoose.model("storedatakingbuilds");

export default async (interaction: any) => {
    const channel     = interaction.channel as TextChannel;
    const client      = interaction.client;
    const channelName = channel.name.split("-");

    if (!channel.name.includes("purchase")) {
        return interaction.reply({
            content: "❌ This command must be used inside a **purchase** ticket channel.",
            ephemeral: true
        });
    }

    await interaction.deferReply();

    try {
        const product = await Product.findOne({ name: channelName[2] });

        if (!product) {
            return interaction.editReply({
                content: `❌ Product **${channelName[2]}** was not found in the database.`
            });
        }

        const userid     = channel.topic as string;
        const guildId    = channel.guild.id;
        const amountPaid = (interaction.options.getNumber("amount") as number | null)
            ?? Number(product.pricedollar);

        // Update customer stats, rank, and role
        const clientService = new customerHandler();
        await clientService.updateCustomerAfterPurchase(
            userid,
            amountPaid,
            client,
            guildId,
            channel
        );

        // Update monthly store revenue
        const date  = new Date();
        const month = date.getMonth();
        const year  = date.getFullYear();

        let storeData = await StoreData.findOne({ year, month });
        if (!storeData) storeData = await StoreData.create({ year, month });

        storeData.purchases   += 1;
        storeData.totalearned += amountPaid;
        await storeData.save();

        // Remove unique product from the store
        if (product.isunique && product.messageid) {
            try {
                const storeChannel = await client.channels.fetch(
                    jConfig.json.channels.storeChannel
                ) as TextChannel;
                const msg = await storeChannel.messages.fetch(product.messageid);
                await msg.delete();
                await Product.deleteOne({ name: product.name });
            } catch (err) {
                console.error("[ProductDelivery] Unique product cleanup error:", err);
            }
        }

        // Receipt embed
        const receiptEmbed = new EmbedBuilder()
            .setColor("#00C851")
            .setTitle("🎉  Purchase Confirmed!")
            .setDescription(
                `> Thank you for your purchase, <@${userid}>!\n` +
                `> Your download link is available below. Do **not** share it with anyone.`
            )
            .addFields(
                { name: "🗺️  Product",       value: `\`${product.name}\``,                             inline: true },
                { name: "👤  Buyer",          value: `${channelName[1]}`,                               inline: true },
                { name: "💳  Payment",        value: "<:paypal:1132355710647283852> PayPal",             inline: true },
                { name: "💰  Amount Paid",    value: `**$${amountPaid.toFixed(2)}**`,                   inline: true },
                { name: "📅  Date",           value: `<t:${Math.floor(Date.now() / 1000)}:F>`,          inline: true }
            )
            .setThumbnail(product.image ?? null)
            .setFooter({ text: "Except Store Store • Thank you for your purchase!" })
            .setTimestamp();

        const closeTicketBtn = new ButtonBuilder()
            .setCustomId("closeTicket")
            .setEmoji("<:icons:1132362259805507774>")
            .setStyle(ButtonStyle.Danger)
            .setLabel("Close Ticket");

        const downloadBtn = new ButtonBuilder()
            .setCustomId(`downloadBtn-${channelName[2]}`)
            .setEmoji("<:expAttachment:1132361932599472149>")
            .setStyle(ButtonStyle.Primary)
            .setLabel("Download Map");

        await interaction.editReply({
            embeds: [receiptEmbed],
            components: [new ActionRowBuilder().addComponents(closeTicketBtn, downloadBtn)]
        });

    } catch (err) {
        console.error("[ProductDelivery] Error:", err);
        await interaction.editReply({ content: "❌ An error occurred during delivery." });
    }
};
