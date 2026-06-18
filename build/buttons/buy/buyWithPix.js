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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const discord_js_1 = require("discord.js");
const dotenv_1 = require("dotenv");
const jConfig_1 = __importDefault(require("../../config/jConfig"));
(0, dotenv_1.config)();
exports.default = {
    data: {
        id: "buyWithPix",
    },
    run: (client, interaction, args) => __awaiter(void 0, void 0, void 0, function* () {
        //const name = args[0];
        try {
            const guild = yield client.guilds.cache.get(interaction.guild.id);
            const guildChannels = yield guild.channels.cache;
            const errorUserMessage = "<:icons:1132362259805507774> Você já tem um pedido em aberto!";
            for (const [_channelId, channel] of guildChannels) {
                if (channel.name.includes("purchase")) {
                    let ticketOwnerId = channel.topic;
                    if (ticketOwnerId === interaction.user.id) {
                        yield interaction.reply({
                            content: `${errorUserMessage}`,
                            ephemeral: true,
                        });
                        return;
                    }
                }
                else if (args[1] === true) {
                    if (channel.name.includes(`${args[0]}`)) {
                        yield interaction.reply({
                            content: `<:icons:1132362259805507774> This build has a ticket opened to buy it, bought other build or try again later!`,
                        });
                    }
                }
            }
            const buyChannelName = `purchase-${interaction.user.username.toLowerCase()}-${args[0]}`;
            const buyChannel = yield guild.channels.create({
                name: `${buyChannelName}`,
                type: discord_js_1.ChannelType.GuildText,
                parent: `${jConfig_1.default.json.channels.parentPurchase}`,
                topic: `${interaction.user.id}`,
                permissionOverwrites: [
                    {
                        id: interaction.user.id,
                        allow: [
                            discord_js_1.PermissionFlagsBits.SendMessages,
                            discord_js_1.PermissionFlagsBits.ViewChannel,
                        ],
                    },
                    {
                        id: "1135754614294192139", // SUPPORT PERMISSION
                        allow: [
                            discord_js_1.PermissionFlagsBits.SendMessages,
                            discord_js_1.PermissionFlagsBits.ViewChannel,
                        ],
                    },
                    {
                        id: "1135754266552827904", // SUPPORT PERMISSION
                        allow: [
                            discord_js_1.PermissionFlagsBits.SendMessages,
                            discord_js_1.PermissionFlagsBits.ViewChannel,
                        ],
                    },
                    {
                        id: interaction.guild.roles.everyone,
                        deny: [discord_js_1.PermissionFlagsBits.ViewChannel],
                    },
                ],
            });
            const acceptTerms = new discord_js_1.ButtonBuilder()
                .setCustomId(`acceptTermsPix-${args[2]}-${args[0]}`)
                .setLabel("Aceitar termos")
                .setEmoji("<:success:1132362911466139718>")
                .setStyle(discord_js_1.ButtonStyle.Success);
            const recuseTerms = new discord_js_1.ButtonBuilder()
                .setCustomId("closeTicket")
                .setLabel("Recusar termos")
                .setEmoji("<:error:1132362855233101934>")
                .setStyle(discord_js_1.ButtonStyle.Danger);
            yield buyChannel.send({
                content: `||<@${interaction.user.id}>||`,
                components: [
                    new discord_js_1.ActionRowBuilder().addComponents(acceptTerms, recuseTerms),
                ],
            });
            const successEmbed = new discord_js_1.EmbedBuilder()
                .setDescription("Seu pedido foi criada com sucesso!")
                .setColor("#00c04b");
            const goPurchaseButton = new discord_js_1.ButtonBuilder()
                .setLabel("Ir para o ticket")
                .setURL(buyChannel.url)
                .setStyle(discord_js_1.ButtonStyle.Link);
            yield interaction.reply({
                embeds: [successEmbed],
                components: [new discord_js_1.ActionRowBuilder().addComponents(goPurchaseButton)],
                ephemeral: true,
            });
        }
        catch (err) {
            console.log(`Error on Button buyWithPix: ${err}`);
        }
    }),
};
