import { Menu } from "../../interfaces"

export default {
    data: {
        id: "noproduct"
    },
    run: async (_client, interaction, _args) => {

        await interaction.reply({
            content: `<:Icones_Gostei:1124068077823336578> None product registered!`,
            ephemeral: true
        })

    }
} as Menu