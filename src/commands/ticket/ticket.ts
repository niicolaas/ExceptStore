import {
  ActionRowBuilder,
  EmbedBuilder,
  NewsChannel,
  StringSelectMenuBuilder,
  TextChannel,
  ApplicationCommandType,
} from "discord.js";
import { Command } from "../../interfaces";
import ticketAddUser from "../../subcommands/tickets/ticketAddUser";
import ticketRemoveUser from "../../subcommands/tickets/ticketRemoveUser";
import ticketLockChannel from "../../subcommands/tickets/ticketLockChannel";
import ticketClose from "../../subcommands/tickets/ticketClose";
import jConfig from "../../config/jConfig";

export default {
  data: {
    name: "ticket",
    description: "Ticket command",
    type: ApplicationCommandType.ChatInput,
    options: [
      {
        name: "add",
        type: 1,
        description: "Add user on ticket",
        options: [
          {
            name: "user",
            description: "User that you went to add",
            type: 6,
            required: true,
          },
        ],
      },
      {
        name: "remove",
        type: 1,
        description: "Remove user on ticket",
        options: [
          {
            name: "user",
            description: "User that you went to remove",
            type: 6,
            required: true,
          },
        ],
      },
      {
        name: "lock",
        type: 1,
        description: "Lock the channel for nothing send message",
        options: [],
      },
      {
        name: "setup",
        type: 1,
        description: "Create ticket message",
        options: [],
      },
      {
        name: "close",
        type: 1,
        description: "Close ticket",
        options: [],
      },
    ],
  },
  permission: ["Administrator"],
  run: async (client, interaction) => {
    const user = interaction.options.getUser("user") || undefined;

    switch (interaction.options.getSubcommand()) {
      case "add":
        await ticketAddUser(interaction, user);
        return;
      case "remove":
        await ticketRemoveUser(interaction, user);
        return;
      case "lock":
        await ticketLockChannel(interaction);
        return;
      case "setup":
        await interaction.deferReply({ ephemeral: true });

        const embed = new EmbedBuilder()
          .setTitle(`<:Star_2:1124067865503465573> Ticket Central`)
          .setDescription(`${jConfig.json.messages.ticketDescription}`)
          .setFields({
            name: "<:developer:1124067840698359970> Escolha uma opção:",
            value: `<:livro:1124067809115246722> Dúvida \n <:esmeralda:1124067938585030666> Orçamento`,
          })
          .setImage("https://i.imgur.com/Q6oAYKe.png")
          .setColor("#00FFFF")
          .setFooter({
            text: `Atendimento das 14h às 21h (Horário de Brasília) — Exceto feriados, sábados e domingos`,
          });

        const menu = new StringSelectMenuBuilder()
          .setPlaceholder("Selecione o tipo de atendimento")
          .setOptions(
            {
              label: `Dúvida`,
              description: "Tire suas dúvidas conosco",
              value: `duvidaOption`,
              emoji: "<:livro:1124067809115246722>",
            },
            {
              label: `Orçamento`,
              description: "Solicite um orçamento",
              value: `orcamentoOption`,
              emoji: "<:esmeralda:1124067938585030666>",
            }
          );

        let ticketChannel;
        try {
          ticketChannel = await client.channels.fetch(
            jConfig.json.channels.ticketChannel
          );
        } catch (err) {
          console.error(`Erro ao buscar o canal de ticket: ${err}`);
          await interaction.editReply({ content: "❌ Canal de ticket não encontrado ou sem permissão de acesso." });
          return;
        }

        if (!ticketChannel) {
          await interaction.editReply({ content: "❌ Canal de ticket não encontrado." });
          return;
        }

        if (
          ticketChannel instanceof TextChannel ||
          ticketChannel instanceof NewsChannel
        ) {
          await ticketChannel.send({ embeds: [embed] }).then(async (msg) => {
            menu.setCustomId(`ticketCreate-${msg.id}`);
            await msg.edit({
              components: [
                new ActionRowBuilder<StringSelectMenuBuilder>().addComponents(
                  menu
                ),
              ],
            });
          });
          await interaction.editReply({ content: "✅ Mensagem de ticket enviada com sucesso!" });
        } else {
          console.error(`O canal ${ticketChannel.id} não é um canal de texto ou de notícias.`);
          await interaction.editReply({ content: "❌ O canal configurado não é um canal de texto válido." });
        }
        return;
      case "close":
        ticketClose(client, interaction);
        break;
    }
  },
} as Command;
