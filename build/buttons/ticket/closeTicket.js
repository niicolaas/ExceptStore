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
const discord_html_transcripts_1 = require("discord-html-transcripts");
exports.default = {
    data: {
        id: "closeTicket",
    },
    run: (client, interaction, _args) => __awaiter(void 0, void 0, void 0, function* () {
        const successEmbed = new discord_js_1.EmbedBuilder()
            .setDescription("The ticket will be closed in 10 seconds!")
            .setColor("#FF0000");
        yield interaction.reply({ embeds: [successEmbed] });
        const transcript = yield (0, discord_html_transcripts_1.createTranscript)(interaction.channel, {
            limit: -1,
            filename: `ticket-${interaction.user.username}.html`,
        });
        const transcriptEmbed = new discord_js_1.EmbedBuilder()
            .setTitle(`${interaction.guild.name}'s Transcripts`)
            .addFields({ name: `Closed by`, value: `${interaction.user.username}` })
            .setColor("Aqua")
            .setTimestamp();
        const channel = yield client.channels.fetch(`1172633728456065025`);
        if (channel instanceof discord_js_1.TextChannel || channel instanceof discord_js_1.NewsChannel) {
            yield channel.send({ embeds: [transcriptEmbed], files: [transcript] });
        }
        else {
            console.error(`<#1172633728456065025> Channel is not a Text or News channel.`);
        }
        setTimeout(() => __awaiter(void 0, void 0, void 0, function* () {
            try {
                yield interaction.channel.delete();
            }
            catch (err) {
                console.error(err);
                return;
            }
        }), 10000);
    }),
};
