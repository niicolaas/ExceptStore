import { Button } from "../../interfaces";
import {
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle,
  ColorResolvable,
  EmbedBuilder,
  NewsChannel,
  TextChannel,
} from "discord.js";
import productHandler from "../../handlers/productsHandler";
import jConfig from "../../config/jConfig";

export default {
  data: {
    id: "createProductBtn",
  },
  run: async (client, interaction, args) => {
    const name = args[0];

    console.log(name);

    const productService = new productHandler();
    const product = await productService.getProductByName(name);

    if (!product)
      return interaction.reply({
        content: `<:Icones_Gostei:1124068077823336578> The map with ${name} doest not exist!`,
      });

    console.log(product);

    const color: ColorResolvable = product.color as ColorResolvable;

    const confirmedMessage = new EmbedBuilder()
      .setTitle(`<:tag:1132362541021016135> ${name} - ${product.dimensions}`)
      .setDescription(product.description)
      .addFields(
        {
          name: `:flag_br: Price in Real: `,
          value: `R$${product.pricereal}`,
          inline: true,
        },
        {
          name: `:flag_us: Price in Dollar: `,
          value: `$${product.pricedollar}`,
          inline: true,
        },
        { name: ` `, value: ` `, inline: true },
        {
          name: `:triangular_ruler: Dimensions`,
          value: `${product.dimensions}`,
          inline: true,
        },
        {
          name: `<:members:1132350885201195008> Builder`,
          value: `<@${product.builder}>`,
          inline: true,
        }
      )
      .setImage(product.image)
      .setColor(color);

    const channel = await client.channels.fetch(
      jConfig.json.channels.storeChannel
    );

    if (channel instanceof TextChannel || channel instanceof NewsChannel) {
      const seeChannel = new ButtonBuilder()
        .setStyle(ButtonStyle.Link)
        .setLabel("Go to Store")
        .setURL(channel.url);

      var isunique = false;

      if (product.isunique) {
        confirmedMessage.addFields({
          name: `<:livro:1124067809115246722> Type: `,
          value: `Unique - Can only bought one time`,
        });
        isunique = true;
      } else {
        confirmedMessage.addFields({
          name: `<:livro:1124067809115246722> Type: `,
          value: `Shared - No bought limit`,
        });
      }

      await interaction.update({
        content: `<:success:1132362911466139718> The product ${name} has been created with success!`,
        ephemeral: true,
        embeds: [],
        components: [new ActionRowBuilder().setComponents(seeChannel)],
      });

      await channel
        .send({
          embeds: [confirmedMessage],
          components: [
            new ActionRowBuilder<ButtonBuilder>({
              components: [
                new ButtonBuilder({
                  customId: `buyWithPix-${name}-${isunique}-${product.pricereal}`,
                  label: "Comprar com pix",
                  style: ButtonStyle.Success,
                  emoji: "<:pix:1173790150506070126>",
                }),
                new ButtonBuilder({
                  customId: `buyWithPaypal-${name}-${isunique}-${product.pricedollar}`,
                  label: "Buy with Paypal",
                  style: ButtonStyle.Primary,
                  emoji: "<:paypal:1132355710647283852>",
                }),
              ],
            }),
          ],
        })
        .then(async (msg) => {
          await productService.editProductMessageIdByName(name, msg.id);
        })
        .catch((err) => {
          interaction.channel.send(`Error to save message id: ${err}`);
          console.log(err);
        });
    } else {
      console.error(
        `<:icons:1132362259805507774> The channel <#1135023224250454158> its not a news or text channel!`
      );
    }
  },
} as Button;
