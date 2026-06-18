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
const jConfig_1 = __importDefault(require("../config/jConfig"));
class ticketHandler {
    verifyIfUserHasOpenedTicket(interaction, client, args) {
        return __awaiter(this, void 0, void 0, function* () {
            const guild = yield client.guilds.cache.get(interaction.guild.id);
            if (!guild)
                return;
            const guildChannels = yield guild.channels.fetch();
            const ticketChannel = (yield client.channels.fetch(jConfig_1.default.json.channels.ticketChannel));
            const errorMessage = "<:Desligado:1123390698528452689> You already have a ticket opened! Close the actual ticket to open other.";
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
            for (const [_channelId, channel] of guildChannels) {
                if (!channel || !(channel instanceof discord_js_1.TextChannel))
                    continue; // Ensure it's a TextChannel
                if (channel.name.includes("ticket")) {
                    let ticketOwnerId = channel.topic;
                    if (ticketOwnerId === interaction.user.id) {
                        ticketChannel.messages.fetch(args[0]).then((message) => __awaiter(this, void 0, void 0, function* () {
                            message.edit({ embeds: [embed] }).then((msg) => __awaiter(this, void 0, void 0, function* () {
                                menu.setCustomId(`ticketCreate-${msg.id}`);
                                yield msg.edit({
                                    components: [new discord_js_1.ActionRowBuilder().addComponents(menu)],
                                });
                            }));
                        }));
                        interaction.reply({ content: `${errorMessage}`, ephemeral: true });
                        return;
                    }
                }
            }
        });
    }
}
exports.default = ticketHandler;
