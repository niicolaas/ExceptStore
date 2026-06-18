import jConfig from "../../config/jConfig";
import { Menu } from "../../interfaces";
import {
  EmbedBuilder,
  StringSelectMenuBuilder,
  ActionRowBuilder,
  ButtonBuilder,
  ChannelType,
  PermissionFlagsBits,
  ButtonStyle,
} from "discord.js";

export default {
  data: {
    id: "ticketCreate",
  },
  run: async (client, interaction, args) => {
    try {
      const guild = await client.guilds.cache.get(interaction.guild.id);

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

      let ticketOption;

      switch (interaction.values[0]) {
        case "comissionOption":
          ticketOption = "Comissions";
          break;
        case "supportOption":
          ticketOption = "Support";
          break;
        case "verifyPurchaseOption":
          ticketOption = "Verify Purchase";
          break;
      }

      const ticketChannelName = `${ticketOption}-${interaction.user.username.toLowerCase()}-ticket`;

      const ticketChannel = await guild.channels.create({
        name: `${ticketChannelName}`,
        type: ChannelType.GuildText,
        parent: jConfig.json.channels.parentTicket,
        topic: `${interaction.user.id}`,
        permissionOverwrites: [
          {
            id: interaction.user.id,
            allow: [
              PermissionFlagsBits.SendMessages,
              PermissionFlagsBits.ViewChannel,
            ],
          },
          {
            id: "1135754614294192139", // SUPPORT PERMISSION
            allow: [
              PermissionFlagsBits.SendMessages,
              PermissionFlagsBits.ViewChannel,
            ],
          },
          {
            id: "1135754266552827904", // SUPPORT PERMISSION
            allow: [
              PermissionFlagsBits.SendMessages,
              PermissionFlagsBits.ViewChannel,
            ],
          },
          {
            id: interaction.guild.roles.everyone,
            deny: [PermissionFlagsBits.ViewChannel],
          },
        ],
      });

      if (interaction.values[0] == "comissionOption") {
        ticketChannel.send({
          content: `${jConfig.json.messages.commissionsTicket}`,
        });
      } else if (interaction.values[0] == "supportOption") {
        ticketChannel.send({
          content: `${jConfig.json.messages.supportTicket}`,
        });
      }

      const ticketEmbedFinal = new EmbedBuilder()
        .setTitle("Your Ticket")
        .setDescription(
          "This is your TICKET, a member of our team will speak with you shortly."
        )
        .setColor("#00FFFF")
        .addFields({
          name: "Type of ticket",
          value: `${ticketOption}`,
          inline: true,
        })
        .setThumbnail(
          interaction.user.displayAvatarURL({ dynamic: true, size: 1024 })
        )
        .setTimestamp();

      const closeTicketBtn = new ButtonBuilder()
        .setCustomId("closeTicket")
        .setLabel("Close Ticket")
        .setEmoji("<:Desligado:1123390698528452689>")
        .setStyle(ButtonStyle.Danger);

      await ticketChannel.send({
        content: `||<@${interaction.user.id}>||`,
        embeds: [ticketEmbedFinal],
        components: [new ActionRowBuilder().addComponents(closeTicketBtn)],
      });

      const successEmbed = new EmbedBuilder()
        .setDescription("Your ticket has been created!")
        .setColor("#00c04b");

      const goTicketButton = new ButtonBuilder()
        .setLabel("Go to ticket")
        .setURL(ticketChannel.url)
        .setStyle(ButtonStyle.Link);

      await client.channels.cache
        .get(jConfig.json.channels.ticketChannel)
        .messages.fetch(args[0])
        .then(async (message: any) => {
          message.edit({ embeds: [embed] }).then((msg: any) => {
            menu.setCustomId(`ticketCreate-${msg.id}`);
            msg.edit({
              components: [new ActionRowBuilder().addComponents(menu)],
            });
          });
        });

      await interaction.reply({
        embeds: [successEmbed],
        components: [new ActionRowBuilder().addComponents(goTicketButton)],
        ephemeral: true,
      });
    } catch (err) {
      console.error(err);
    }
  },
} as Menu;
