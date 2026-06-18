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
        const embed = new EmbedBuilder()
          .setTitle(`<:Star_2:1124067865503465573> Ticket Central`)
          .setDescription(`${jConfig.json.messages.ticketDescription}`)
          .setFields({
            name: "<:developer:1124067840698359970> Choose one: ",
            value: `<:esmeralda:1124067938585030666> Comissions \n <:livro:1124067809115246722> Support \n <:cenoura:1124067907169701979> Verify Purchase`,
          })
          .setColor("#00FFFF")
          .setFooter({
            text: `Service from 2 pm to 9 pm, hour of Brasília Brazil (Except on holidays, Sundays and Saturdays)`,
          });

        const menu = new StringSelectMenuBuilder()
          .setPlaceholder("Choose one ticket option")
          .setOptions(
            {
              label: `Comissions`,
              description: "Click to confirm",
              value: `comissionOption`,
              emoji: "<:esmeralda:1124067938585030666>",
            },
            {
              label: `Support`,
              description: "Click to confirm",
              value: `supportOption`,
              emoji: "<:livro:1124067809115246722>",
            },
            {
              label: `Verify purchase`,
              description: "Click to confirm",
              value: `verifyPurchaseOption`,
              emoji: "<:cenoura:1124067907169701979>",
            }
          );

        interaction.deferReply();

        const ticketChannel = await client.channels.fetch(
          `1135670450127650816`
        );

        if (ticketChannel == undefined) return;

        if (
          ticketChannel instanceof TextChannel ||
          ticketChannel instanceof NewsChannel
        ) {
          await ticketChannel.send({ embeds: [embed] }).then((msg) => {
            menu.setCustomId(`ticketCreate-${msg.id}`);
            msg.edit({
              components: [
                new ActionRowBuilder<StringSelectMenuBuilder>().addComponents(
                  menu
                ),
              ],
            });
          });
        } else {
          console.error(
            `O canal <@${ticketChannel.id}> não é um canal de textou ou de noticias.`
          );
        }
        return;
      case "close":
        ticketClose(client, interaction);
        break;
    }
  },
} as Command;
