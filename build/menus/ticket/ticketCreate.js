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
const jConfig_1 = __importDefault(require("../../config/jConfig"));
const discord_js_1 = require("discord.js");
exports.default = {
    data: {
        id: "ticketCreate",
    },
    run: (client, interaction, args) => __awaiter(void 0, void 0, void 0, function* () {
        try {
            const guild = yield client.guilds.cache.get(interaction.guild.id);
            const embed = new discord_js_1.EmbedBuilder()
                .setTitle(`<:Star_2:1124067865503465573> Ticket Central`)
                .setDescription(`${jConfig_1.default.json.messages.ticketDescription}`)
                .setFields({
                name: "<:developer:1124067840698359970> Choose one: ",
                value: `<:esmeralda:1124067938585030666> Comissions \n <:livro:1124067809115246722> Support \n <:cenoura:1124067907169701979> Verify Purchase`,
            })
                .setColor("#00FFFF")
                .setFooter({
                text: `Service from 2 pm to 9 pm, hour of Brasília Brazil (Except on holidays, Sundays and Saturdays)`,
            });
            const menu = new discord_js_1.StringSelectMenuBuilder()
                .setPlaceholder("Choose one ticket option")
                .setOptions({
                label: `Comissions`,
                description: "Click to confirm",
                value: `comissionOption`,
                emoji: "<:esmeralda:1124067938585030666>",
            }, {
                label: `Support`,
                description: "Click to confirm",
                value: `supportOption`,
                emoji: "<:livro:1124067809115246722>",
            }, {
                label: `Verify purchase`,
                description: "Click to confirm",
                value: `verifyPurchaseOption`,
                emoji: "<:cenoura:1124067907169701979>",
            });
            let ticketOption;
            switch (interaction.values[0]) {
                case "comissionOption":
                    ticketOption = "Comissions";
                    break;
                case "supportOption":
                    ticketOption = "Support";
                    break;
                case "verifyPurchaseOption":
                    ticketOption = "Verify Purchase";
                    break;
            }
            const ticketChannelName = `${ticketOption}-${interaction.user.username.toLowerCase()}-ticket`;
            const ticketChannel = yield guild.channels.create({
                name: `${ticketChannelName}`,
                type: discord_js_1.ChannelType.GuildText,
                parent: jConfig_1.default.json.channels.parentTicket,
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
            if (interaction.values[0] == "comissionOption") {
                ticketChannel.send({
                    content: `${jConfig_1.default.json.messages.commissionsTicket}`,
                });
            }
            else if (interaction.values[0] == "supportOption") {
                ticketChannel.send({
                    content: `${jConfig_1.default.json.messages.supportTicket}`,
                });
            }
            const ticketEmbedFinal = new discord_js_1.EmbedBuilder()
                .setTitle("Your Ticket")
                .setDescription("This is your TICKET, a member of our team will speak with you shortly.")
                .setColor("#00FFFF")
                .addFields({
                name: "Type of ticket",
                value: `${ticketOption}`,
                inline: true,
            })
                .setThumbnail(interaction.user.displayAvatarURL({ dynamic: true, size: 1024 }))
                .setTimestamp();
            const closeTicketBtn = new discord_js_1.ButtonBuilder()
                .setCustomId("closeTicket")
                .setLabel("Close Ticket")
                .setEmoji("<:Desligado:1123390698528452689>")
                .setStyle(discord_js_1.ButtonStyle.Danger);
            yield ticketChannel.send({
                content: `||<@${interaction.user.id}>||`,
                embeds: [ticketEmbedFinal],
                components: [new discord_js_1.ActionRowBuilder().addComponents(closeTicketBtn)],
            });
            const successEmbed = new discord_js_1.EmbedBuilder()
                .setDescription("Your ticket has been created!")
                .setColor("#00c04b");
            const goTicketButton = new discord_js_1.ButtonBuilder()
                .setLabel("Go to ticket")
                .setURL(ticketChannel.url)
                .setStyle(discord_js_1.ButtonStyle.Link);
            yield client.channels.cache
                .get(jConfig_1.default.json.channels.ticketChannel)
                .messages.fetch(args[0])
                .then((message) => __awaiter(void 0, void 0, void 0, function* () {
                message.edit({ embeds: [embed] }).then((msg) => {
                    menu.setCustomId(`ticketCreate-${msg.id}`);
                    msg.edit({
                        components: [new discord_js_1.ActionRowBuilder().addComponents(menu)],
                    });
                });
            }));
            yield interaction.reply({
                embeds: [successEmbed],
                components: [new discord_js_1.ActionRowBuilder().addComponents(goTicketButton)],
                ephemeral: true,
            });
        }
        catch (err) {
            console.error(err);
        }
    }),
};
