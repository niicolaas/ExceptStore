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

      let ticketOption;

      switch (interaction.values[0]) {
        case "duvidaOption":
          ticketOption = "duvida";
          break;
        case "orcamentoOption":
          ticketOption = "orcamento";
          break;
        default:
          return;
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
            id: jConfig.json.roles.staff, // SUPPORT PERMISSION
            allow: [
              PermissionFlagsBits.SendMessages,
              PermissionFlagsBits.ViewChannel,
            ],
          },
          /*{
            id: "1135754266552827904", // SUPPORT PERMISSION
            allow: [
              PermissionFlagsBits.SendMessages,
              PermissionFlagsBits.ViewChannel,
            ],
          },*/
          {
            id: interaction.guild.roles.everyone,
            deny: [PermissionFlagsBits.ViewChannel],
          },
        ],
      });

      if (interaction.values[0] === "orcamentoOption") {
        ticketChannel.send({
          content: `${jConfig.json.messages.commissionsTicket}`,
        });
      } else if (interaction.values[0] === "duvidaOption") {
        ticketChannel.send({
          content: `${jConfig.json.messages.supportTicket}`,
        });
      }

      const ticketLabel = ticketOption === "orcamento" ? "Orçamento" : "Dúvida";

      const ticketEmbedFinal = new EmbedBuilder()
        .setTitle("Seu Ticket foi criado!")
        .setDescription(
          "Um membro da nossa equipe falará com você em breve."
        )
        .setColor("#00FFFF")
        .addFields({
          name: "Tipo de atendimento",
          value: ticketLabel,
          inline: true,
        })
        .setThumbnail(
          interaction.user.displayAvatarURL({ dynamic: true, size: 1024 })
        )
        .setTimestamp();

      const closeTicketBtn = new ButtonBuilder()
        .setCustomId("closeTicket")
        .setLabel("Fechar ticket")
        .setEmoji("<:Desligado:1123390698528452689>")
        .setStyle(ButtonStyle.Danger);

      await ticketChannel.send({
        content: `||<@${interaction.user.id}>||`,
        embeds: [ticketEmbedFinal],
        components: [new ActionRowBuilder().addComponents(closeTicketBtn)],
      });

      const successEmbed = new EmbedBuilder()
        .setDescription("Seu ticket foi criado!")
        .setColor("#00c04b");

      const goTicketButton = new ButtonBuilder()
        .setLabel("Ir para o ticket")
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
