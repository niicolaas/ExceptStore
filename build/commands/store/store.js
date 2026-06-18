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
const productRemove_1 = __importDefault(require("../../subcommands/store/productRemove"));
const productAdd_1 = __importDefault(require("../../subcommands/store/productAdd"));
const productDelivery_1 = __importDefault(require("../../subcommands/store/productDelivery"));
exports.default = {
    data: {
        name: "store",
        description: "Store system",
        type: discord_js_1.ApplicationCommandType.ChatInput,
        options: [
            {
                name: "create",
                type: 1,
                description: "Create a store Map Product",
                options: [
                    {
                        name: 'name',
                        description: 'Map name',
                        type: 3,
                        required: true
                    },
                    {
                        name: 'description',
                        description: 'Map description',
                        type: 3,
                        required: true
                    },
                    {
                        name: 'builder',
                        description: 'Builder that maked this map',
                        type: 6,
                        required: true
                    },
                    {
                        name: 'isunique',
                        description: 'If the map for one-time purchase',
                        type: 5,
                        required: true,
                    },
                    {
                        name: 'pricereal',
                        description: 'Price in Real, example: 10',
                        type: 10,
                        required: true
                    },
                    {
                        name: 'pricedolar',
                        description: 'Price in Dolar, example: 10',
                        type: 10,
                        required: true
                    },
                    {
                        name: 'dimensions',
                        description: 'Example: 300x300',
                        type: 3,
                        required: true
                    },
                    {
                        name: 'download',
                        description: 'Download link',
                        type: 3,
                        required: true
                    },
                    {
                        name: 'image',
                        description: 'Map image',
                        type: 11,
                        required: true
                    },
                    {
                        name: 'color',
                        description: 'Hexcode color for message',
                        type: 3
                    }
                ]
            },
            {
                name: "remove",
                type: 1,
                description: "Remove a store Product"
            },
            {
                name: "deliver",
                type: 1,
                description: "Delivery to user the map what it bought"
            }
        ]
    },
    permission: ['Administrator'],
    run: (_client, interaction) => __awaiter(void 0, void 0, void 0, function* () {
        switch (interaction.options.getSubcommand()) {
            case 'create':
                const name = interaction.options.getString('name').toLowerCase();
                const description = interaction.options.getString('description');
                const builder = interaction.options.getUser('builder');
                const isunique = interaction.options.getBoolean('isunique');
                const pricereal = interaction.options.getNumber('pricereal');
                const pricedolar = interaction.options.getNumber('pricedolar');
                const dimensions = interaction.options.getString('dimensions');
                const download = interaction.options.getString('download');
                const mapimage = interaction.options.getAttachment('image');
                const color = interaction.options.getString('color') || null;
                yield (0, productAdd_1.default)(interaction, name, description, builder, isunique, pricereal, pricedolar, dimensions, download, mapimage, color);
                return;
            case 'remove':
                yield (0, productRemove_1.default)(interaction);
                return;
            case 'deliver':
                yield (0, productDelivery_1.default)(interaction);
                return;
        }
    })
};
