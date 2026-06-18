import { ApplicationCommandType, EmbedBuilder, PermissionFlagsBits } from "discord.js";
import { Command } from "../../interfaces";
import ms from "ms";

export default {
    data: {
        name: "mute",
        description: "Mute um membro infrator",
        type: ApplicationCommandType.ChatInput,
        options: [
            {
                name: 'user',
                description: 'Aplique um banimento neste usuário',
                type: 6,
                required: true
            },
            {
                name: 'tempo',
                description: 'Tempo de mute do usuário',
                type: 4,
                required: true
            },
            {
                name: 'motivo',
                description: 'Coloque um motivo para punir este usuário',
                type: 3
            }
        ],
    },
    permission: ['ManageMessages'],
    run: async (_client, interaction) => {

        const user = interaction.options.getUser('user');
        const member = interaction.guild.members.fetch(user.id);
        const time = interaction.options.getInteger('tempo');
        const convertedTime = ms(time);
        var reason = interaction.options.getString('motivo') || "Sem motivo aparente";

        if (typeof reason === undefined || reason == null) reason = "Sem motivo aparente";

        const errEmbed = new EmbedBuilder()
            .setDescription(`Alguma coisa deu errado, tente novamente depois.`)
            .setColor(0xc72c3b);

        const successEmbed = new EmbedBuilder()
            .setTitle("**:white_check_mark: Mutado com sucesso!**")
            .setDescription(`Usuário mutado ${user}`)
            .addFields(
                { name: "Motivo", value: `${reason}`, inline: true },
                { name: "Duração", value: `${time}`, inline: true }
            );

        if (!interaction.guild.members.me.permissions.has(PermissionFlagsBits.ModerateMembers))
            return interaction.reply({ embeds: [errEmbed], ephemeral: true })

        if (!convertedTime)
            return interaction.reply({ embeds: [errEmbed], ephemeral: true })

        try {
            await member.timeout(convertedTime, reason);

            interaction.reply({ embeds: [successEmbed], ephemeral: true })
        } catch (err) {
            console.log(err);
        }
    }
} as Command