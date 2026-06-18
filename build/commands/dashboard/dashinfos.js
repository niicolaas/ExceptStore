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
const month_1 = __importDefault(require("../../subcommands/dashboard/month"));
exports.default = {
    data: {
        name: 'dashinfos',
        description: 'See specify store infos',
        type: discord_js_1.ApplicationCommandType.ChatInput,
        options: [
            {
                name: "month",
                type: 3,
                description: 'Select a month to see the infos',
                required: true,
                choices: [
                    {
                        name: 'January',
                        value: '0'
                    },
                    {
                        name: 'February',
                        value: '1'
                    },
                    {
                        name: 'March',
                        value: '2'
                    },
                    {
                        name: 'April',
                        value: '3'
                    },
                    {
                        name: 'May',
                        value: '4'
                    },
                    {
                        name: 'June',
                        value: '5'
                    },
                    {
                        name: 'July',
                        value: '6'
                    },
                    {
                        name: 'August',
                        value: '7'
                    },
                    {
                        name: 'September',
                        value: '8'
                    },
                    {
                        name: 'October',
                        value: '9'
                    },
                    {
                        name: 'November',
                        value: '10'
                    },
                    {
                        name: 'December',
                        value: '11'
                    },
                ],
            },
        ],
    },
    permission: ['Administrator'],
    run: (_client, interaction) => __awaiter(void 0, void 0, void 0, function* () {
        const month = interaction.options.getString('month');
        (0, month_1.default)(interaction, parseInt(month));
    })
};
