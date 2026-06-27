import {
    ApplicationCommandOptionType,
    ApplicationCommandType,
    ColorResolvable,
    EmbedBuilder,
    TextChannel
} from "discord.js";
import { Command } from "../../interfaces";

const TIPO_LABELS: Record<string, string> = {
    bot_discord:   "🤖  Bot Discord",
    plugin_mc:     "🧱  Plugin Minecraft",
    website:       "🌐  Website",
    api_backend:   "⚙️  API / Backend",
    config_server: "🖥️  Config. de Servidor",
    design_ui:     "🎨  Design / UI",
    outro:         "📦  Outro"
};

export default {
    data: {
        name: "portfolio",
        description: "Gerenciar o portfólio de projetos entregues",
        type: ApplicationCommandType.ChatInput,
        options: [
            {
                name: "postar",
                type: 1,
                description: "Publicar um projeto entregue no portfólio",
                options: [
                    {
                        name: "titulo",
                        description: "Nome do projeto entregue",
                        type: ApplicationCommandOptionType.String,
                        required: true
                    },
                    {
                        name: "cliente",
                        description: "Nome do cliente",
                        type: ApplicationCommandOptionType.String,
                        required: true
                    },
                    {
                        name: "descricao",
                        description: "Descreva o que foi desenvolvido e entregue",
                        type: ApplicationCommandOptionType.String,
                        required: true
                    },
                    {
                        name: "tipo",
                        description: "Tipo de serviço prestado",
                        type: ApplicationCommandOptionType.String,
                        required: true,
                        choices: [
                            { name: "🤖 Bot Discord",          value: "bot_discord" },
                            { name: "🧱 Plugin Minecraft",     value: "plugin_mc" },
                            { name: "🌐 Website",              value: "website" },
                            { name: "⚙️ API / Backend",        value: "api_backend" },
                            { name: "🖥️ Configuração de Servidor", value: "config_server" },
                            { name: "🎨 Design / UI",          value: "design_ui" },
                            { name: "📦 Outro",                value: "outro" }
                        ]
                    },
                    {
                        name: "imagem",
                        description: "Screenshot ou imagem do projeto entregue",
                        type: ApplicationCommandOptionType.Attachment,
                        required: true
                    },
                    {
                        name: "tecnologias",
                        description: "Tecnologias utilizadas (ex: TypeScript, Node.js, MongoDB)",
                        type: ApplicationCommandOptionType.String,
                        required: false
                    },
                    {
                        name: "prazo",
                        description: "Prazo de entrega (ex: 3 dias, 1 semana)",
                        type: ApplicationCommandOptionType.String,
                        required: false
                    },
                    {
                        name: "valor",
                        description: "Valor do projeto (ex: R$500 / $100)",
                        type: ApplicationCommandOptionType.String,
                        required: false
                    },
                    {
                        name: "cor",
                        description: "Cor da embed em hex (ex: #7C3AED). Padrão: roxo",
                        type: ApplicationCommandOptionType.String,
                        required: false
                    },
                    {
                        name: "canal",
                        description: "Canal onde publicar (padrão: canal atual)",
                        type: ApplicationCommandOptionType.Channel,
                        required: false
                    }
                ]
            }
        ]
    },
    permission: ["Administrator"],
    run: async (_client, interaction) => {
        if (interaction.options.getSubcommand() !== "postar") return;

        await interaction.deferReply({ ephemeral: true });

        try {
            const titulo      = interaction.options.getString("titulo", true);
            const cliente     = interaction.options.getString("cliente", true);
            const descricao   = interaction.options.getString("descricao", true);
            const tipo        = interaction.options.getString("tipo", true);
            const imagem      = interaction.options.getAttachment("imagem", true);
            const tecnologias = interaction.options.getString("tecnologias");
            const prazo       = interaction.options.getString("prazo");
            const valor       = interaction.options.getString("valor");
            const corInput    = interaction.options.getString("cor") ?? "#7C3AED";
            const canalAlvo   = interaction.options.getChannel("canal") as TextChannel | null;

            const canal = (canalAlvo ?? interaction.channel) as TextChannel;
            const cor   = /^#[0-9A-Fa-f]{6}$/.test(corInput) ? corInput : "#7C3AED";
            const tipoLabel = TIPO_LABELS[tipo] ?? "📦  Outro";

            const descricaoFormatada = descricao
                .split("\n")
                .map((linha: string) => `> ${linha}`)
                .join("\n");

            const embed = new EmbedBuilder()
                .setColor(cor as ColorResolvable)
                .setAuthor({
                    name: "✅  Projeto Entregue  •  Except Store",
                    iconURL: interaction.guild?.iconURL() ?? undefined
                })
                .setTitle(`🚀  ${titulo}`)
                .setDescription(`${descricaoFormatada}\n​`)
                .addFields(
                    { name: "📦  Tipo de Serviço", value: tipoLabel,          inline: true },
                    { name: "👤  Cliente",          value: `\`${cliente}\``,  inline: true }
                );

            if (tecnologias && prazo) {
                embed.addFields(
                    { name: "🛠️  Tecnologias",       value: tecnologias, inline: true },
                    { name: "⏱️  Prazo de Entrega",   value: prazo,       inline: true }
                );
            } else {
                if (tecnologias) embed.addFields({ name: "🛠️  Tecnologias",     value: tecnologias, inline: true });
                if (prazo)       embed.addFields({ name: "⏱️  Prazo de Entrega", value: prazo,       inline: true });
            }

            if (valor) {
                embed.addFields({ name: "💰  Investimento", value: `\`${valor}\``, inline: true });
            }

            embed
                .setImage(imagem.url)
                .setThumbnail("https://i.imgur.com/cM7hePm.png")
                .setFooter({
                    text: `📁  Except Store Portfolio  •  Publicado por ${interaction.user.username}`,
                    iconURL: interaction.user.displayAvatarURL()
                })
                .setTimestamp();

            await canal.send({ embeds: [embed] });

            await interaction.editReply({
                content: `✅  Projeto **${titulo}** publicado com sucesso em ${canal}!`
            });

        } catch (err) {
            console.error("[Portfolio] Erro ao publicar:", err);
            await interaction.editReply({ content: "❌ Erro ao publicar o projeto no portfólio." });
        }
    }
} as Command;
