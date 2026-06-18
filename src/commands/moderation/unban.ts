import { ApplicationCommandType, EmbedBuilder } from "discord.js";
import { Command } from "../../interfaces";

export default {
    data: {
        name: "unban",
        description: "Unban command",
        type: ApplicationCommandType.ChatInput,
        options: [
            {
                name: 'user',
                description: 'Remova o banimento deste usuário',
                type: 6,
                required: true
            }
        ]
    },
    permission: ['Administrator'],
    run: async (_client, interaction) => {

        const user = interaction.options.getUser('user');

        return await interaction.guild.members.unban(user.id).then(() => {
            const unbanConfirmationMsg = new EmbedBuilder()
                .setColor('#FF0000')
                .setTitle(`Punição `)
                .setDescription(`${interaction.user} Você desbaniu o usuário do id ${user.id} com sucesso`)
                .setTimestamp()
                .setFooter({ text: 'Informações de unban de ' + interaction.user.username, iconURL: interaction.user.displayURL });
        
            
            interaction.update({embeds: [unbanConfirmationMsg], components: []})
        }).catch((err: string) => {
            if(err.toString().includes("Unknown Ban")) {
                interaction.reply("<:icons:1132362259805507774> Este usuário não está banido!");
                return;
            }
            
            interaction.reply(`<:icons:1132362259805507774> **${user.id}**, não é um id válido!`)
        })
    }
} as Command