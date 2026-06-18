import { Button } from "../../interfaces";

export default {
    data: {
        id: "test"
    },
    run: (client, interaction, args) => {
        console.log(args[0]);
        interaction.reply(`Testado com sucesso! ${client.user.username}`);
    }
} as Button