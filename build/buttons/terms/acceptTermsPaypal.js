"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
const discord_js_1 = require("discord.js");
exports.default = {
    data: {
        id: 'acceptTermsPaypal'
    },
    run: (_client, interaction) => __awaiter(void 0, void 0, void 0, function* () {
        const buyEmbedMessage = new discord_js_1.EmbedBuilder()
            .setTitle("Buy Product Ticket")
            .setDescription("This is your ticket, to purchase this you selected **Paypal**, pay to the account below and send on this chat the payment receipt!")
            .setFields({ name: `<:paypal:1132355710647283852> E-Mail: `, value: `${process.env.PAYPAL_EMAIL}` })
            .setColor("#00FFFF")
            .setThumbnail(interaction.user.displayAvatarURL({ dynamic: true, size: 1024 }))
            .setTimestamp();
        const closeTicket = new discord_js_1.ButtonBuilder()
            .setCustomId('closeTicket')
            .setLabel('Close Ticket')
            .setEmoji('<:Desligado:1123390698528452689>')
            .setStyle(discord_js_1.ButtonStyle.Danger);
        yield interaction.channel.send({ content: `<:Parceria:1132363167914283090> The user ${interaction.user} accepted the terms of services store with success!` });
        yield interaction.update({ embeds: [buyEmbedMessage], components: [new discord_js_1.ActionRowBuilder().setComponents(closeTicket)] });
    })
};
