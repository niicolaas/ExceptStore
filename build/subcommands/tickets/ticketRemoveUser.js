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
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (interaction, user) => __awaiter(void 0, void 0, void 0, function* () {
    if (interaction.channel.parentId !== '1141096667161034762') {
        return yield interaction.reply({
            content: `<:icons:1132362259805507774> This channel is not a ticket!`
        });
    }
    yield interaction.channel.permissionOverwrites.create(user.id, {
        2048: false,
        1024: false
    });
    yield interaction.reply({
        content: `<:862857801038692353:1124067660846616656> User removed from the ticket successful!`
    });
});
