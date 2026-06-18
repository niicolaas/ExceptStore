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
        id: "suggestionModal",
    },
    run: (client, interaction) => __awaiter(void 0, void 0, void 0, function* () {
        const user = interaction.user;
        const suggestionInput = interaction.fields.getTextInputValue("suggestionInput");
        if (suggestionInput.length >= 400)
            return yield interaction.reply({
                content: `Your suggestion length is **${suggestionInput.length}** and the limit is **120**.`,
                ephemeral: true,
            });
        const channel = yield client.channels.fetch("1135676530975068231");
        const userName = user.username
            .toLowerCase()
            .replace(/ /g, "-")
            .replace(/[^a-z0-9-]/g, "")
            .substring(0, 20);
        if (channel instanceof discord_js_1.TextChannel || channel instanceof discord_js_1.NewsChannel) {
            const suggestionMsg = new discord_js_1.EmbedBuilder()
                .setTitle(`<:livro:1124067809115246722> Suggestion's`)
                .setDescription(`${suggestionInput}`)
                .setColor("#FFFF55")
                .setThumbnail(`${user.displayAvatarURL({ size: 1024 })}`)
                .setImage(`https://skinmc.net/achievement/11/Suggestion+By/${userName}`)
                .setTimestamp();
            yield interaction.reply({
                content: `<:icons:1132362259805507774> You send your suggestion with success! See your suggestion on: <#1135676530975068231>`,
                ephemeral: true,
            });
            yield channel.send({ embeds: [suggestionMsg] }).then((msg) => __awaiter(void 0, void 0, void 0, function* () {
                msg.react("<:head_check_verde:1511185101504118844>");
                msg.react("<:no:1511181414748524594>");
            }));
        }
    }),
};
