import { ActionRowBuilder, ButtonBuilder, ButtonStyle } from "discord.js";
import { Command } from "../../interfaces";

export default {
    data: {
        name: "ping",
        description: "Tests command",
        type: 1,
        cooldown: 5000
    },
    run: (client, interaction) => {

        const button = new ButtonBuilder()
            .setCustomId("test-t1")
            .setLabel('Confirm Ban')
            .setStyle(ButtonStyle.Success);

        interaction.reply({
            content: `pong, the ping is ${client.user.username}`,
            components: [new ActionRowBuilder().addComponents(button)]
        });
    }
} as Command