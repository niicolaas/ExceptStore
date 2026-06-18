import { ActionRowBuilder, ApplicationCommandType, ButtonBuilder, ButtonStyle, EmbedBuilder } from "discord.js";
import { Command } from "../../interfaces";

export default {
    data: {
        name: "kick",
        description: "Kick command",
        type: ApplicationCommandType.ChatInput,
        options: [
            {
                name: 'user',
                description: 'Aplique uma expulsão neste usuário',
                type: 6,
                required: true
            },
            {
                name: 'motivo',
                description: 'Coloque um motivo para punir este usuário',
                type: 3
            }
        ]
    },
    permission: ['Administrator'],
    run: async (_client, interaction) => {

        const user = interaction.options.getUser('user');
        var reason = interaction.options.getString('motivo') || "Sem motivo aparente";

        if (typeof reason === undefined || reason == null) reason = "Sem motivo aparente";

        const kickMessage = new EmbedBuilder()
            .setColor('#FF0000')
            .setTitle(`:tools: Punição `)
            .setDescription(`${interaction.user} Você deseja efetuar esta expulsão?`)
            .addFields(
                { name: ":fish: Usuário: ", value: `${user}` },
                { name: ":clipboard: Motivo: ", value: `${reason}` }
            )
            .setTimestamp()
            .setFooter({ text: 'Informações de expulsão de ' + interaction.user.username, iconURL: interaction.user.displayURL });

        const button = new ButtonBuilder()
            .setLabel('Expulsar')
            .setStyle(ButtonStyle.Success)
            .setCustomId(`kick-${user.username}-${user.id}-${reason}`)
            .setEmoji('<:862857801038692353:1124067660846616656>');

        await interaction.reply({ embeds: [kickMessage], components: [new ActionRowBuilder().addComponents(button)] })
    }
} as Command