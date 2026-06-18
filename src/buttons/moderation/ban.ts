import { EmbedBuilder } from "discord.js";
import { Button } from "../../interfaces";

export default {
    data: {
        id: "ban"
    },
    run: async (_client, interaction, args) => {
        return await interaction.guild.members.ban(args[1]).then(() => {
            const banConfirmationMsg = new EmbedBuilder()
                .setColor('#FF0000')
                .setTitle(`Punição `)
                .setDescription(`O Usuário ${args[0]} foi **expulso** com sucesso!`)
                .addFields(
                    { name: " Usuário: ", value: `${args[0]}` },
                    { name: " Id do usuário: ", value: `${args[1]}`},
                    { name: " Motivo: ", value: `${args[2]}` }
                )
                .setImage(`https://media.tenor.com/TbfChfHKkOUAAAAC/ban-button.gif`)
                .setTimestamp()
                .setFooter({ text: 'Informações de expulsão de ' + interaction.user.username, iconURL: interaction.user.displayURL });

            interaction.update({embeds: [banConfirmationMsg], components: []})
        }).catch((err: string) => {
            interaction.channel.send("[ERROR] Error ocurred while trying kick the user. " + err)
        })
    }
} as Button