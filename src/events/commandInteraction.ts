import { CommandInteraction, EmbedBuilder, NewsChannel, PermissionFlagsBits, PermissionsBitField, TextChannel } from "discord.js";
import Client from "../classes/client";
import ms from "ms";
import config from "../config.json";

export default async (client: Client, interaction: CommandInteraction) => {
    if (interaction.isCommand()) {

        const command = client.commands.get(interaction.commandName);

        if (!command) return;

        try {

            const cooldown = client.cooldown;

            const logs = new EmbedBuilder()
                .setColor('#FF0000')
                .setTitle(`[LOGS] LOGS GENERATION`)
                .setDescription(`${interaction.user} Utilizou o comando **${command.data.name}**`)
                .setTimestamp()
                .setFooter({ text: 'Id do usuário ' + interaction.user.id, iconURL: interaction.user.defaultAvatarURL });

            if (command.data.cooldown) {
                if (command.data.cooldown === undefined) return;

                // Verify if user is on cooldown Collection, if he is in, he receive a cooldown message
                if (cooldown.has(`slash-${interaction.commandName}${interaction.user.id}`)) return interaction.reply({ content: "Você precisa esperar <duration>!".replace('<duration>', ms(<number>cooldown.get(`slash-${interaction.commandName}${interaction.user.id}`) - Date.now(), { long: true })) })
                // Verify if user has been permissions to execute this command
                if (command.permission) {
                    if (!interaction.memberPermissions?.has(PermissionsBitField.resolve(command.permission || []))) {
                        const userPerms = new EmbedBuilder()
                            .setDescription(`:x: ${interaction.user}, Você não tem a permissão \`${command.permission}\`!`)
                            .setColor('Red')
                        return interaction.reply({ embeds: [userPerms] })
                    }
                }

                // Verify if the bot has the administrator permission
                if (!interaction.guild?.members.cache.get(<string>client.user?.id)?.permissions.has(PermissionsBitField.resolve(PermissionFlagsBits.Administrator))) {
                    const botPerms = new EmbedBuilder()
                        .setDescription(`:x: ${interaction.user}, Eu não tenho a permissão de Administrador!`)
                        .setColor('Red')
                    return interaction.reply({ embeds: [botPerms] })
                }

                if (config.logs.activated) {
                    const channel = await client.channels.fetch(config.logs.log_channel_id);

                    if (channel instanceof TextChannel || channel instanceof NewsChannel) {
                        await channel.send({embeds: [logs]});
                    } else {
                        console.error(`O canal ${config.logs.log_channel_id} não é um canal de textou ou de noticias.`);
                    }
                }

                cooldown.set(`slash-${interaction.commandName}${interaction.user.id}`, Date.now() + command.data.cooldown)
                setTimeout(() => {
                    cooldown.delete(`slash-${interaction.commandName}${interaction.user.id}`)
                }, command.data.cooldown);
                command.run(client, interaction);
            } else {
                // Verify if the bot has the administrator permission
                if (!interaction.guild?.members.cache.get(<string>client.user?.id)?.permissions.has(PermissionsBitField.resolve(PermissionFlagsBits.Administrator))) {
                    const botPerms = new EmbedBuilder()
                        .setDescription(`:x: ${interaction.user}, Eu não tenho a permissão de Administrador!`)
                        .setColor('Red')
                    return interaction.reply({ embeds: [botPerms] })
                }

                command.run(client, interaction);
            }
        } catch (e) {
            if (interaction.replied) interaction.followUp("Some error occured while running this command!");
            else interaction.reply("Some error occured while running this command!");
        }
    }
}