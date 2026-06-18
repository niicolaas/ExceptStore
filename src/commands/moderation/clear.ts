import { ApplicationCommandType } from "discord.js";
import { Command } from "../../interfaces";

export default {
    data: {
        name: "clear",
        description: "Clear command",
        type: ApplicationCommandType.ChatInput,
        options: [
            {
                name: 'quantidade',
                description: 'Quantidade de mensagens que deseja remover',
                type: 4,
                required: true
            }
        ]
    },
    permission: ['ManageMessages'],
    run: async (_client, interaction) => {

        const qt = interaction.options.getInteger('quantidade');
        const user = interaction.user;

        if(qt < 1) {
            return await interaction.reply(`:x: ${user} A quantidade tem de ser maior que 0!`);
        } else if(qt > 100) {
            return await interaction.reply(`:x: ${user} Você não poder pagar mais de 100 mensagens!`);
        }

        await interaction.channel.bulkDelete(qt, true).then(async () => {
            const msg = await interaction.reply({content: ":fire: Limpei: " + qt + " mensagens", fetchReply: true})

            if(msg)
                setTimeout(() => {
                msg.delete();
            }, 5000)
        })
    }
} as Command