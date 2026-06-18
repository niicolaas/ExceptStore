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
const ticketAddUser_1 = __importDefault(require("../../subcommands/tickets/ticketAddUser"));
const ticketRemoveUser_1 = __importDefault(require("../../subcommands/tickets/ticketRemoveUser"));
const ticketLockChannel_1 = __importDefault(require("../../subcommands/tickets/ticketLockChannel"));
const ticketClose_1 = __importDefault(require("../../subcommands/tickets/ticketClose"));
const jConfig_1 = __importDefault(require("../../config/jConfig"));
exports.default = {
    data: {
        name: "ticket",
        description: "Ticket command",
        type: discord_js_1.ApplicationCommandType.ChatInput,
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
    run: (client, interaction) => __awaiter(void 0, void 0, void 0, function* () {
        const user = interaction.options.getUser("user") || undefined;
        switch (interaction.options.getSubcommand()) {
            case "add":
                yield (0, ticketAddUser_1.default)(interaction, user);
                return;
            case "remove":
                yield (0, ticketRemoveUser_1.default)(interaction, user);
                return;
            case "lock":
                yield (0, ticketLockChannel_1.default)(interaction);
                return;
            case "setup":
                const embed = new discord_js_1.EmbedBuilder()
                    .setTitle(`<:Star_2:1124067865503465573> Ticket Central`)
                    .setDescription(`${jConfig_1.default.json.messages.ticketDescription}`)
                    .setFields({
                    name: "<:developer:1124067840698359970> Choose one: ",
                    value: `<:esmeralda:1124067938585030666> Comissions \n <:livro:1124067809115246722> Support \n <:cenoura:1124067907169701979> Verify Purchase`,
                })
                    .setColor("#00FFFF")
                    .setFooter({
                    text: `Service from 2 pm to 9 pm, hour of Brasília Brazil (Except on holidays, Sundays and Saturdays)`,
                });
                const menu = new discord_js_1.StringSelectMenuBuilder()
                    .setPlaceholder("Choose one ticket option")
                    .setOptions({
                    label: `Comissions`,
                    description: "Click to confirm",
                    value: `comissionOption`,
                    emoji: "<:esmeralda:1124067938585030666>",
                }, {
                    label: `Support`,
                    description: "Click to confirm",
                    value: `supportOption`,
                    emoji: "<:livro:1124067809115246722>",
                }, {
                    label: `Verify purchase`,
                    description: "Click to confirm",
                    value: `verifyPurchaseOption`,
                    emoji: "<:cenoura:1124067907169701979>",
                });
                interaction.deferReply();
                const ticketChannel = yield client.channels.fetch(`1135670450127650816`);
                if (ticketChannel == undefined)
                    return;
                if (ticketChannel instanceof discord_js_1.TextChannel ||
                    ticketChannel instanceof discord_js_1.NewsChannel) {
                    yield ticketChannel.send({ embeds: [embed] }).then((msg) => {
                        menu.setCustomId(`ticketCreate-${msg.id}`);
                        msg.edit({
                            components: [
                                new discord_js_1.ActionRowBuilder().addComponents(menu),
                            ],
                        });
                    });
                }
                else {
                    console.error(`O canal <@${ticketChannel.id}> não é um canal de textou ou de noticias.`);
                }
                return;
            case "close":
                (0, ticketClose_1.default)(client, interaction);
                break;
        }
    }),
};
