import { ActionRowBuilder, ApplicationCommandType, ButtonBuilder, ButtonStyle, EmbedBuilder } from "discord.js";
import { Command } from "../../interfaces";

export default {
    data: {
        name: "ban",
        description: "Ban command",
        type: ApplicationCommandType.ChatInput,
        options: [
            {
                name: 'user',
                description: 'Aplique um banimento neste usuário',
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

        const banMessage = new EmbedBuilder()
            .setColor('#FF0000')
            .setTitle(`:tools: Punição `)
            .setDescription(`${interaction.user} Você deseja efetuar este banimento?`)
            .addFields(
                { name: ":fish: Usuário: ", value: `${user}` },
                { name: ":clipboard: Motivo: ", value: `${reason}` }
            )
            .setTimestamp()
            .setFooter({ text: 'Informações de banimento de ' + interaction.user.username, iconURL: interaction.user.displayURL });

        const button = new ButtonBuilder()
            .setLabel('Banir')
            .setStyle(ButtonStyle.Success)
            .setCustomId(`ban-${user.username}-${user.id}-${reason}`)
            .setEmoji('<:862857801038692353:1124067660846616656>');

        await interaction.reply({ embeds: [banMessage], components: [new ActionRowBuilder().addComponents(button)] })
    }
} as Command