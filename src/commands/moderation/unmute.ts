import { ApplicationCommandType, EmbedBuilder, PermissionFlagsBits } from "discord.js";
import { Command } from "../../interfaces";

export default {
    data: {
        name: "unmute",
        description: "Desmutar um membro",
        type: ApplicationCommandType.ChatInput,
        options: [
            {
                name: 'user',
                description: 'Remover o mute de um usuário',
                type: 6,
                required: true
            },
        ],
    },
    permission: ['ManageMessages'],
    run: async (_client, interaction) => {

        const user = interaction.options.getUser('user');
        const member = interaction.guild.members.fetch(user.id);

        const errEmbed = new EmbedBuilder()
            .setDescription(`Alguma coisa deu errado, tente novamente depois.`)
            .setColor(0xc72c3b);

        const successEmbed = new EmbedBuilder()
            .setTitle("**:white_check_mark: Desmutou com sucesso!**")
            .setDescription(`Usuário desmutado ${user}`);

        if (!interaction.guild.members.me.permissions.has(PermissionFlagsBits.ModerateMembers))
            return interaction.reply({ embeds: [errEmbed], ephemeral: true })

        try {
            await member.timeout(null);

            interaction.reply({ embeds: [successEmbed], ephemeral: true })
        } catch (err) {
            console.log(err);
        }
    }
} as Command