import {
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle,
  ChannelType,
  EmbedBuilder,
  PermissionFlagsBits,
} from "discord.js";
import { Button } from "../../interfaces";
import { config } from "dotenv";
import jConfig from "../../config/jConfig";

config();

export default {
  data: {
    id: "buyWithPix",
  },
  run: async (client, interaction, args) => {
    //const name = args[0];

    try {
      const guild = await client.guilds.cache.get(interaction.guild.id);
      const guildChannels = await guild.channels.cache;

      const errorUserMessage =
        "<:icons:1132362259805507774> Você já tem um pedido em aberto!";

      for (const [_channelId, channel] of guildChannels) {
        if (channel.name.includes("purchase")) {
          let ticketOwnerId = channel.topic;
          if (ticketOwnerId === interaction.user.id) {
            await interaction.reply({
              content: `${errorUserMessage}`,
              ephemeral: true,
            });
            return;
          }
        } else if (args[1] === true) {
          if (channel.name.includes(`${args[0]}`)) {
            await interaction.reply({
              content: `<:icons:1132362259805507774> This build has a ticket opened to buy it, bought other build or try again later!`,
            });
          }
        }
      }

      const buyChannelName = `purchase-${interaction.user.username.toLowerCase()}-${
        args[0]
      }`;

      const buyChannel = await guild.channels.create({
        name: `${buyChannelName}`,
        type: ChannelType.GuildText,
        parent: `${jConfig.json.channels.parentPurchase}`,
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

      const acceptTerms = new ButtonBuilder()
        .setCustomId(`acceptTermsPix-${args[2]}-${args[0]}`)
        .setLabel("Aceitar termos")
        .setEmoji("<:success:1132362911466139718>")
        .setStyle(ButtonStyle.Success);

      const recuseTerms = new ButtonBuilder()
        .setCustomId("closeTicket")
        .setLabel("Recusar termos")
        .setEmoji("<:error:1132362855233101934>")
        .setStyle(ButtonStyle.Danger);

      await buyChannel.send({
        content: `||<@${interaction.user.id}>||`,
        components: [
          new ActionRowBuilder().addComponents(acceptTerms, recuseTerms),
        ],
      });

      const successEmbed = new EmbedBuilder()
        .setDescription("Seu pedido foi criada com sucesso!")
        .setColor("#00c04b");

      const goPurchaseButton = new ButtonBuilder()
        .setLabel("Ir para o ticket")
        .setURL(buyChannel.url)
        .setStyle(ButtonStyle.Link);

      await interaction.reply({
        embeds: [successEmbed],
        components: [new ActionRowBuilder().addComponents(goPurchaseButton)],
        ephemeral: true,
      });
    } catch (err: any) {
      console.log(`Error on Button buyWithPix: ${err}`);
    }
  },
} as Button;
