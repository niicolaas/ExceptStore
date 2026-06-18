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
const discord_js_2 = require("discord.js");
const jConfig_1 = __importDefault(require("../../config/jConfig"));
exports.default = {
    data: {
        name: "suggestion",
        description: "Suggestion command to setup the suggestion message!",
        type: discord_js_1.ApplicationCommandType.ChatInput,
        options: [],
    },
    permission: ["Administrator"],
    run: (_client, interaction) => __awaiter(void 0, void 0, void 0, function* () {
        const suggestionMessage = new discord_js_1.EmbedBuilder()
            .setTitle(`<:Star_2:1124067865503465573> Community Suggestions`)
            .setDescription(`${jConfig_1.default.json.messages.suggestionDescription}`)
            .setColor("#32CD32")
            .setImage("https://skinmc.net/achievement/19/Got+an+Idea%3F/Make+your+suggestion");
        const suggestionBtn = new discord_js_2.ButtonBuilder()
            .setCustomId(`suggestionBtn`)
            .setEmoji("<:livro:1124067809115246722>")
            .setStyle(discord_js_1.ButtonStyle.Success)
            .setLabel("Make a Suggestion");
        yield interaction.reply({
            embeds: [suggestionMessage],
            components: [new discord_js_2.ActionRowBuilder().addComponents(suggestionBtn)],
        });
    }),
};
