"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const discord_js_1 = require("discord.js");
exports.default = {
    data: {
        name: "ping",
        description: "Tests command",
        type: 1,
        cooldown: 5000
    },
    run: (client, interaction) => {
        const button = new discord_js_1.ButtonBuilder()
            .setCustomId("test-t1")
            .setLabel('Confirm Ban')
            .setStyle(discord_js_1.ButtonStyle.Success);
        interaction.reply({
            content: `pong, the ping is ${client.user.username}`,
            components: [new discord_js_1.ActionRowBuilder().addComponents(button)]
        });
    }
};
