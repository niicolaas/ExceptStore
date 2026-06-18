import {
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle,
  EmbedBuilder,
} from "discord.js";
import productHandler from "../../handlers/productsHandler";

export default async (
  interaction: any,
  name: any,
  description: any,
  builder: any,
  isunique: any,
  pricereal: any,
  pricedollar: any,
  dimensions: any,
  download: any,
  mapimage: any,
  color: any
) => {
  let cores = [
    "#FF5733",
    "#1ABC9C",
    "#3498DB",
    "#9B59B6",
    "#F1C40F",
    "#E67E22",
  ];

  const productService = new productHandler();

  const productName = await productService.getProductByName(name);

  if (productName)
    return await interaction.reply({
      content: `<:icons:1132362259805507774> Já existe um produto com este nome *${name}*`,
      ephemeral: true,
    });
  if (color === null || !color)
    color = cores[Math.floor(Math.random() * cores.length)];

  let image = mapimage.url;

  await productService.createProduct(
    name,
    description,
    builder,
    isunique,
    pricereal,
    pricedollar,
    dimensions,
    download,
    color,
    image
  );

  const confirmMessage = new EmbedBuilder()
    .setTitle(`<:tag:1132362541021016135> ${name} - Confirm product creation!`)
    .setDescription(description)
    .addFields(
      {
        name: `:flag_br: Price in Real: `,
        value: `R$${pricereal}`,
        inline: true,
      },
      {
        name: `:flag_us: Price in Dollar: `,
        value: `$${pricedollar}`,
        inline: true,
      },
      { name: ` `, value: ` `, inline: true },
      {
        name: `:triangular_ruler: Dimensions`,
        value: `${dimensions}`,
        inline: true,
      },
      {
        name: `<:members:1132350885201195008> Builder`,
        value: `${builder}`,
        inline: true,
      }
    )
    .setImage(image)
    .setColor(color);

  if (isunique)
    confirmMessage.addFields({
      name: `<:livro:1124067809115246722> Type: `,
      value: `Unique - Can only bought one time`,
    });
  else
    confirmMessage.addFields({
      name: `<:livro:1124067809115246722> Type: `,
      value: `Shared - No bought limit`,
    });

  const createBtn = new ButtonBuilder()
    .setCustomId(`createProductBtn-${name}`)
    .setEmoji(`<:expAttachment:1132361932599472149>`)
    .setLabel(`Create`)
    .setStyle(ButtonStyle.Success);

  const cancelBtn = new ButtonBuilder()
    .setCustomId(`cancelProductBtn-${name}`)
    .setEmoji(`<:expContextMenuDeleteMessage:1132362032084156459>`)
    .setLabel(`Cancel`)
    .setStyle(ButtonStyle.Danger);

  await interaction.reply({
    embeds: [confirmMessage],
    components: [new ActionRowBuilder().addComponents(createBtn, cancelBtn)],
  });
};
