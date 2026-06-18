import { ActionRowBuilder, ButtonBuilder, ButtonStyle, EmbedBuilder } from "discord.js";
import { Button } from "../../interfaces";

export default {
    data: {
        id: 'acceptTermsPaypal'
    },
    run: async (_client, interaction) => {

        const buyEmbedMessage = new EmbedBuilder()
            .setTitle("Buy Product Ticket")
            .setDescription("This is your ticket, to purchase this you selected **Paypal**, pay to the account below and send on this chat the payment receipt!")
            .setFields(
                { name: `<:paypal:1132355710647283852> E-Mail: `, value: `${process.env.PAYPAL_EMAIL}` }
            )
            .setColor("#00FFFF")
            .setThumbnail(interaction.user.displayAvatarURL({ dynamic: true, size: 1024 }))
            .setTimestamp();

        const closeTicket = new ButtonBuilder()
            .setCustomId('closeTicket')
            .setLabel('Close Ticket')
            .setEmoji('<:Desligado:1123390698528452689>')
            .setStyle(ButtonStyle.Danger);


        await interaction.channel.send({ content: `<:Parceria:1132363167914283090> The user ${interaction.user} accepted the terms of services store with success!` })
        await interaction.update({ embeds: [buyEmbedMessage], components: [new ActionRowBuilder().setComponents(closeTicket)] });

    }
} as Button