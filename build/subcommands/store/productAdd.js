"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const discord_js_1 = require("discord.js");
const productsHandler_1 = __importDefault(require("../../handlers/productsHandler"));
exports.default = (interaction, name, description, builder, isunique, pricereal, pricedollar, dimensions, download, mapimage, color) => __awaiter(void 0, void 0, void 0, function* () {
    let cores = [
        "#FF5733",
        "#1ABC9C",
        "#3498DB",
        "#9B59B6",
        "#F1C40F",
        "#E67E22",
    ];
    const productService = new productsHandler_1.default();
    const productName = yield productService.getProductByName(name);
    if (productName)
        return yield interaction.reply({
            content: `<:icons:1132362259805507774> Já existe um produto com este nome *${name}*`,
            ephemeral: true,
        });
    if (color === null || !color)
        color = cores[Math.floor(Math.random() * cores.length)];
    let image = mapimage.url;
    yield productService.createProduct(name, description, builder, isunique, pricereal, pricedollar, dimensions, download, color, image);
    const confirmMessage = new discord_js_1.EmbedBuilder()
        .setTitle(`<:tag:1132362541021016135> ${name} - Confirm product creation!`)
        .setDescription(description)
        .addFields({
        name: `:flag_br: Price in Real: `,
        value: `R$${pricereal}`,
        inline: true,
    }, {
        name: `:flag_us: Price in Dollar: `,
        value: `$${pricedollar}`,
        inline: true,
    }, { name: ` `, value: ` `, inline: true }, {
        name: `:triangular_ruler: Dimensions`,
        value: `${dimensions}`,
        inline: true,
    }, {
        name: `<:members:1132350885201195008> Builder`,
        value: `${builder}`,
        inline: true,
    })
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
    const createBtn = new discord_js_1.ButtonBuilder()
        .setCustomId(`createProductBtn-${name}`)
        .setEmoji(`<:expAttachment:1132361932599472149>`)
        .setLabel(`Create`)
        .setStyle(discord_js_1.ButtonStyle.Success);
    const cancelBtn = new discord_js_1.ButtonBuilder()
        .setCustomId(`cancelProductBtn-${name}`)
        .setEmoji(`<:expContextMenuDeleteMessage:1132362032084156459>`)
        .setLabel(`Cancel`)
        .setStyle(discord_js_1.ButtonStyle.Danger);
    yield interaction.reply({
        embeds: [confirmMessage],
        components: [new discord_js_1.ActionRowBuilder().addComponents(createBtn, cancelBtn)],
    });
});
