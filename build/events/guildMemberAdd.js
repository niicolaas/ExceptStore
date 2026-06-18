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
exports.default = (client, guildMember) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const autoRoleId = "1135018430471340145";
        yield guildMember.roles.add(autoRoleId);
        const welcomeEmbed = new discord_js_1.EmbedBuilder()
            .setTitle(`👑 Welcome to King Builds!`)
            .setDescription(`Welcome to the kingdom, ${guildMember}! We are thrilled to have you here.\n\nBefore you start exploring, make sure to visit our essential channels below:`)
            .addFields({
            name: `🛒 Official Store`,
            value: `Head over to <#1135023224250454158> to browse our high-quality builds or place an order.`,
        }, {
            name: `📜 Server Rules`,
            value: `Please read through <#1135676168356495480> to understand our community guidelines.`,
        }, {
            name: `🔔 Role Alerts`,
            value: `Select your notification preferences in <#1135677190340628500> so you never miss an update or product launch.`,
        })
            .setThumbnail(guildMember.user.displayAvatarURL({ size: 1024 }))
            .setColor("#F1C40F")
            .setTimestamp();
        const buttonsRow = new discord_js_1.ActionRowBuilder().addComponents(new discord_js_1.ButtonBuilder()
            .setLabel("Visit Store")
            .setStyle(discord_js_1.ButtonStyle.Link)
            .setURL(`https://discord.com/channels/${guildMember.guild.id}/1135023224250454158`)
            .setEmoji("🛒"), new discord_js_1.ButtonBuilder()
            .setLabel("Read Rules")
            .setStyle(discord_js_1.ButtonStyle.Link)
            .setURL(`https://discord.com/channels/${guildMember.guild.id}/1135676168356495480`)
            .setEmoji("📜"), new discord_js_1.ButtonBuilder()
            .setLabel("Get Roles")
            .setStyle(discord_js_1.ButtonStyle.Link)
            .setURL(`https://discord.com/channels/${guildMember.guild.id}/1135677190340628500`)
            .setEmoji("🔔"));
        client.channels.cache.get(`1124384136849797130`).send({
            content: `<@${guildMember.id}>`,
            embeds: [welcomeEmbed],
            components: [buttonsRow],
        });
    }
    catch (err) {
        console.error(err);
    }
});
