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
const dotenv_1 = require("dotenv");
(0, dotenv_1.config)();
exports.default = {
    data: {
        id: 'buyWithPaypal'
    },
    run: (client, interaction, args) => __awaiter(void 0, void 0, void 0, function* () {
        //const name = args[0];
        try {
            const guild = yield client.guilds.cache.get(interaction.guild.id);
            const guildChannels = guild.channels.cache;
            const errorUserMessage = "<:icons:1132362259805507774> You already have an open purchase order!";
            for (const [_channelId, channel] of guildChannels) {
                if (channel.name.includes('purchase')) {
                    let ticketOwnerId = channel.topic;
                    if (ticketOwnerId === interaction.user.id) {
                        yield interaction.reply({ content: `${errorUserMessage}`, ephemeral: true });
                        return;
                    }
                }
                else if (args[1] === true) {
                    if (channel.name.includes(`${args[0]}`)) {
                        yield interaction.reply({ content: `<:icons:1132362259805507774> This build has a ticket opened to buy it, bought other build or try again later!` });
                    }
                }
            }
            const buyChannelName = `purchase-${interaction.user.username.toLowerCase()}-${args[0]}`;
            const buyChannel = yield guild.channels.create({
                name: `${buyChannelName}`,
                type: discord_js_1.ChannelType.GuildText,
                parent: `1172307649711321129`,
                topic: `${interaction.user.id}`,
                permissionOverwrites: [
                    {
                        id: interaction.user.id,
                        allow: [discord_js_1.PermissionFlagsBits.SendMessages, discord_js_1.PermissionFlagsBits.ViewChannel]
                    },
                    {
                        id: "1135754614294192139", // SUPPORT PERMISSION
                        allow: [discord_js_1.PermissionFlagsBits.SendMessages, discord_js_1.PermissionFlagsBits.ViewChannel]
                    },
                    {
                        id: "1135754266552827904", // SUPPORT PERMISSION
                        allow: [discord_js_1.PermissionFlagsBits.SendMessages, discord_js_1.PermissionFlagsBits.ViewChannel]
                    },
                    {
                        id: interaction.guild.roles.everyone,
                        deny: [discord_js_1.PermissionFlagsBits.ViewChannel]
                    }
                ]
            });
            const termsMessage = new discord_js_1.EmbedBuilder()
                .setTitle("Terms of Service")
                .setDescription(`We wont refund the money for the purchased pre-made build because of how digital products works
                We wont refund the money if you just changed your mind and decided to cancel commission
                We will refund the money if we miss the deadline. 10  of the amount without fees will be refunded for each day after the original deadline: 10 % if it took 1 more day, 20 % if it took 2 days, 30 % if 3 days and so on.Upon 70 % of the amount.
                With exception if the delay is caused by you
                We wont refund the money if you re not satisfied with the quality of the product / service, but were open to making any corrections and changes to make you satisfied 🙂`)
                .setColor("#800080")
                .setTimestamp();
            const acceptTerms = new discord_js_1.ButtonBuilder()
                .setCustomId('acceptTermsPaypal')
                .setLabel('Accept Terms')
                .setEmoji('<:success:1132362911466139718>')
                .setStyle(discord_js_1.ButtonStyle.Success);
            const recuseTerms = new discord_js_1.ButtonBuilder()
                .setCustomId('closeTicket')
                .setLabel('Recuse Terms')
                .setEmoji('<:error:1132362855233101934>')
                .setStyle(discord_js_1.ButtonStyle.Danger);
            yield buyChannel.send({ content: `||<@${interaction.user.id}>||`, embeds: [termsMessage], components: [new discord_js_1.ActionRowBuilder().addComponents(acceptTerms, recuseTerms)] });
            const successEmbed = new discord_js_1.EmbedBuilder()
                .setDescription('Your purchase has been created with success!')
                .setColor("#00c04b");
            const goPurchaseButton = new discord_js_1.ButtonBuilder()
                .setLabel("Go to purchase")
                .setURL(buyChannel.url)
                .setStyle(discord_js_1.ButtonStyle.Link);
            yield interaction.reply({ embeds: [successEmbed], components: [new discord_js_1.ActionRowBuilder().addComponents(goPurchaseButton)], ephemeral: true });
        }
        catch (err) {
            console.log(`Error on Button buyWithPaypal: ${err}`);
        }
    })
};
