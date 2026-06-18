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
const jConfig_1 = __importDefault(require("../../config/jConfig"));
exports.default = (client, interaction) => __awaiter(void 0, void 0, void 0, function* () {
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
    interaction.deferReply();
    const ticketChannel = yield client.channels.fetch(jConfig_1.default.json.channels.ticketChannel);
    if (ticketChannel == undefined)
        return;
    if (ticketChannel instanceof discord_js_1.TextChannel ||
        ticketChannel instanceof discord_js_1.NewsChannel) {
        yield ticketChannel.send({ embeds: [embed] }).then((msg) => __awaiter(void 0, void 0, void 0, function* () {
            menu.setCustomId(`ticketCreate-${msg.id}`);
            yield msg.edit({
                components: [
                    new discord_js_1.ActionRowBuilder().addComponents(menu),
                ],
            });
        }));
    }
    else {
        console.error(`O canal <@${ticketChannel.id}> não é um canal de textou ou de noticias.`);
    }
});
