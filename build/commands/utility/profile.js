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
const yourProfile_1 = __importDefault(require("../../subcommands/profile/yourProfile"));
const otherProfile_1 = __importDefault(require("../../subcommands/profile/otherProfile"));
exports.default = {
    data: {
        name: "profile",
        description: "See client profiles",
        type: discord_js_1.ApplicationCommandType.ChatInput,
        cooldown: 5000,
        options: [
            {
                name: "your",
                type: 1,
                description: 'See your profile',
                options: [],
            },
            {
                name: "other",
                type: 1,
                description: 'See other profile',
                options: [
                    {
                        name: 'user',
                        description: 'User that you want to see profile',
                        type: 6,
                        required: true
                    },
                ],
            },
        ]
    },
    run: (_client, interaction) => __awaiter(void 0, void 0, void 0, function* () {
        switch (interaction.options.getSubcommand()) {
            case 'your':
                yield (0, yourProfile_1.default)(interaction);
                return;
            case 'other':
                const user = interaction.options.getUser('user');
                yield (0, otherProfile_1.default)(interaction, user);
                return;
        }
    })
};
