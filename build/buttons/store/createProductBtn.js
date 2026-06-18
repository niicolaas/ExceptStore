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
const jConfig_1 = __importDefault(require("../../config/jConfig"));
exports.default = {
    data: {
        id: "createProductBtn",
    },
    run: (client, interaction, args) => __awaiter(void 0, void 0, void 0, function* () {
        const name = args[0];
        console.log(name);
        const productService = new productsHandler_1.default();
        const product = yield productService.getProductByName(name);
        if (!product)
            return interaction.reply({
                content: `<:Icones_Gostei:1124068077823336578> The map with ${name} doest not exist!`,
            });
        console.log(product);
        const color = product.color;
        const confirmedMessage = new discord_js_1.EmbedBuilder()
            .setTitle(`<:tag:1132362541021016135> ${name} - ${product.dimensions}`)
            .setDescription(product.description)
            .addFields({
            name: `:flag_br: Price in Real: `,
            value: `R$${product.pricereal}`,
            inline: true,
        }, {
            name: `:flag_us: Price in Dollar: `,
            value: `$${product.pricedollar}`,
            inline: true,
        }, { name: ` `, value: ` `, inline: true }, {
            name: `:triangular_ruler: Dimensions`,
            value: `${product.dimensions}`,
            inline: true,
        }, {
            name: `<:members:1132350885201195008> Builder`,
            value: `<@${product.builder}>`,
            inline: true,
        })
            .setImage(product.image)
            .setColor(color);
        const channel = yield client.channels.fetch(jConfig_1.default.json.channels.storeChannel);
        if (channel instanceof discord_js_1.TextChannel || channel instanceof discord_js_1.NewsChannel) {
            const seeChannel = new discord_js_1.ButtonBuilder()
                .setStyle(discord_js_1.ButtonStyle.Link)
                .setLabel("Go to Store")
                .setURL(channel.url);
            var isunique = false;
            if (product.isunique) {
                confirmedMessage.addFields({
                    name: `<:livro:1124067809115246722> Type: `,
                    value: `Unique - Can only bought one time`,
                });
                isunique = true;
            }
            else {
                confirmedMessage.addFields({
                    name: `<:livro:1124067809115246722> Type: `,
                    value: `Shared - No bought limit`,
                });
            }
            yield interaction.update({
                content: `<:success:1132362911466139718> The product ${name} has been created with success!`,
                ephemeral: true,
                embeds: [],
                components: [new discord_js_1.ActionRowBuilder().setComponents(seeChannel)],
            });
            yield channel
                .send({
                embeds: [confirmedMessage],
                components: [
                    new discord_js_1.ActionRowBuilder({
                        components: [
                            new discord_js_1.ButtonBuilder({
                                customId: `buyWithPix-${name}-${isunique}-${product.pricereal}`,
                                label: "Comprar com pix",
                                style: discord_js_1.ButtonStyle.Success,
                                emoji: "<:pix:1173790150506070126>",
                            }),
                            new discord_js_1.ButtonBuilder({
                                customId: `buyWithPaypal-${name}-${isunique}-${product.pricedollar}`,
                                label: "Buy with Paypal",
                                style: discord_js_1.ButtonStyle.Primary,
                                emoji: "<:paypal:1132355710647283852>",
                            }),
                        ],
                    }),
                ],
            })
                .then((msg) => __awaiter(void 0, void 0, void 0, function* () {
                yield productService.editProductMessageIdByName(name, msg.id);
            }))
                .catch((err) => {
                interaction.channel.send(`Error to save message id: ${err}`);
                console.log(err);
            });
        }
        else {
            console.error(`<:icons:1132362259805507774> The channel <#1135023224250454158> its not a news or text channel!`);
        }
    }),
};
