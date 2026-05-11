const {
  Client,
  GatewayIntentBits,
  SlashCommandBuilder,
  PermissionFlagsBits,
  REST,
  Routes,
  EmbedBuilder
} = require("discord.js");

require("dotenv").config();

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.GuildMembers,
    GatewayIntentBits.MessageContent
  ]
});

client.once("ready", () => {
  console.log(`${client.user.tag} is online.`);
});

// INTERACTIONS
client.on("interactionCreate", async interaction => {

  if (!interaction.isChatInputCommand()) return;

  // =========================
  // FLIGHT SCHEDULE
  // =========================

  if (interaction.commandName === "schedule") {

    const route = interaction.options.getString("route");
    const boarding = interaction.options.getString("boarding");
    const departure = interaction.options.getString("departure");
    const aircraft = interaction.options.getString("aircraft");
    const link = interaction.options.getString("link");

    const embed = new EmbedBuilder()
      .setColor("Green")
      .setDescription(
`## <:Calendar:1497921637515919441> FLIGHT SCHEDULED

> Flight Route: ${route}
> Boarding Time: ${boarding}
> Departure Time: ${departure}
> Aircraft: ${aircraft}

→ [Current Departure Information](${link})`
      )
      .setFooter({ text: "Transavia Group" })
      .setTimestamp();

    await interaction.channel.send({ embeds: [embed] });

    await interaction.reply({
      content: "Flight schedule sent.",
      ephemeral: true
    });
  }

  // =========================
  // SERVER OPEN
  // =========================

  if (interaction.commandName === "open") {

    const airport = interaction.options.getString("airport");

    const embed = new EmbedBuilder()
      .setColor("Blue")
      .setDescription(
`## <:Link:1498731820190269470> SERVER OPEN

> The server is now open for all passengers.
> Please note that boarding will close in **15 minutes**.
> We wish you a pleasant flight with Transavia Group!

→ [${airport}](${airport}) ||@here||`
      )
      .setFooter({ text: "Transavia Group" })
      .setTimestamp();

    await interaction.channel.send({ embeds: [embed] });

    await interaction.reply({
      content: "Server open announcement sent.",
      ephemeral: true
    });
  }

  // =========================
  // FINAL CALL
  // =========================

  if (interaction.commandName === "finalcall") {

    const link = interaction.options.getString("link");

    const embed = new EmbedBuilder()
      .setColor("Red")
      .setDescription(
`## <:Alert:1497311035667779716> FINAL CALL

> This is the final call for all remaining passengers to join.
> The server will lock in **5 minutes**.
> Please proceed immediately to avoid missing your flight.

→ [Current Departure Information](${link}) ||@here||`
      )
      .setFooter({ text: "Transavia Group" })
      .setTimestamp();

    await interaction.channel.send({ embeds: [embed] });

    await interaction.reply({
      content: "Final call sent.",
      ephemeral: true
    });
  }

  // =========================
  // CLEAR COMMAND
  // =========================

  if (interaction.commandName === "clear") {

    if (!interaction.memberPermissions.has(PermissionFlagsBits.ManageMessages)) {
      return interaction.reply({
        content: "You do not have permission.",
        ephemeral: true
      });
    }

    const amount = interaction.options.getInteger("amount");

    await interaction.channel.bulkDelete(amount, true);

    await interaction.reply({
      content: `Deleted ${amount} messages.`,
      ephemeral: true
    });
  }

  // =========================
  // KICK COMMAND
  // =========================

  if (interaction.commandName === "kick") {

    if (!interaction.memberPermissions.has(PermissionFlagsBits.KickMembers)) {
      return interaction.reply({
        content: "You do not have permission.",
        ephemeral: true
      });
    }

    const user = interaction.options.getMember("user");
    const reason = interaction.options.getString("reason") || "No reason provided";

    await user.kick(reason);

    await interaction.reply({
      content: `${user.user.tag} has been kicked.`
    });
  }

  // =========================
  // BAN COMMAND
  // =========================

  if (interaction.commandName === "ban") {

    if (!interaction.memberPermissions.has(PermissionFlagsBits.BanMembers)) {
      return interaction.reply({
        content: "You do not have permission.",
        ephemeral: true
      });
    }

    const user = interaction.options.getMember("user");
    const reason = interaction.options.getString("reason") || "No reason provided";

    await user.ban({ reason });

    await interaction.reply({
      content: `${user.user.tag} has been banned.`
    });
  }

  // =========================
  // APPLICATION ACCEPT
  // =========================

  if (interaction.commandName === "accept") {

    const user = interaction.options.getUser("user");

    const embed = new EmbedBuilder()
      .setColor("Green")
      .setTitle("Application Accepted")
      .setDescription(
`🎉 Congratulations!

Your application for Transavia Group has been accepted.

Welcome to the team!
A staff member will contact you shortly.`
      )
      .setFooter({ text: "Transavia Management" })
      .setTimestamp();

    await user.send({ embeds: [embed] });

    await interaction.reply({
      content: `Acceptance DM sent to ${user.tag}.`,
      ephemeral: true
    });
  }

  // =========================
  // APPLICATION DENY
  // =========================

  if (interaction.commandName === "deny") {

    const user = interaction.options.getUser("user");

    const embed = new EmbedBuilder()
      .setColor("Red")
      .setTitle("Application Result")
      .setDescription(
`Thank you for applying to Transavia Group.

After reviewing your application, we have decided not to accept it at this time.

You are welcome to apply again in the future.`
      )
      .setFooter({ text: "Transavia Management" })
      .setTimestamp();

    await user.send({ embeds: [embed] });

    await interaction.reply({
      content: `Rejection DM sent to ${user.tag}.`,
      ephemeral: true
    });
  }

});

// SLASH COMMANDS

const commands = [

  new SlashCommandBuilder()
    .setName("schedule")
    .setDescription("Send a flight schedule")
    .addStringOption(option =>
      option.setName("route")
      .setDescription("Flight route")
      .setRequired(true))
    .addStringOption(option =>
      option.setName("boarding")
      .setDescription("Boarding time")
      .setRequired(true))
    .addStringOption(option =>
      option.setName("departure")
      .setDescription("Departure time")
      .setRequired(true))
    .addStringOption(option =>
      option.setName("aircraft")
      .setDescription("Aircraft")
      .setRequired(true))
    .addStringOption(option =>
      option.setName("link")
      .setDescription("Event link")
      .setRequired(true)),

  new SlashCommandBuilder()
    .setName("open")
    .setDescription("Open the server")
    .addStringOption(option =>
      option.setName("airport")
      .setDescription("Airport link")
      .setRequired(true)),

  new SlashCommandBuilder()
    .setName("finalcall")
    .setDescription("Send final call")
    .addStringOption(option =>
      option.setName("link")
      .setDescription("Event link")
      .setRequired(true)),

  new SlashCommandBuilder()
    .setName("clear")
    .setDescription("Delete messages")
    .addIntegerOption(option =>
      option.setName("amount")
      .setDescription("Amount of messages")
      .setRequired(true)),

  new SlashCommandBuilder()
    .setName("kick")
    .setDescription("Kick a member")
    .addUserOption(option =>
      option.setName("user")
      .setDescription("User")
      .setRequired(true))
    .addStringOption(option =>
      option.setName("reason")
      .setDescription("Reason")
      .setRequired(false)),

  new SlashCommandBuilder()
    .setName("ban")
    .setDescription("Ban a member")
    .addUserOption(option =>
      option.setName("user")
      .setDescription("User")
      .setRequired(true))
    .addStringOption(option =>
      option.setName("reason")
      .setDescription("Reason")
      .setRequired(false)),

  new SlashCommandBuilder()
    .setName("accept")
    .setDescription("Accept an application")
    .addUserOption(option =>
      option.setName("user")
      .setDescription("Applicant")
      .setRequired(true)),

  new SlashCommandBuilder()
    .setName("deny")
    .setDescription("Deny an application")
    .addUserOption(option =>
      option.setName("user")
      .setDescription("Applicant")
      .setRequired(true))

].map(command => command.toJSON());

const rest = new REST({ version: "10" }).setToken(process.env.TOKEN);

(async () => {
  try {

    console.log("Registering slash commands...");

    await rest.put(
      Routes.applicationGuildCommands(
        process.env.CLIENT_ID,
        process.env.GUILD_ID
      ),
      { body: commands }
    );

    console.log("Slash commands registered.");

  } catch (error) {
    console.error(error);
  }
})();

client.login(process.env.TOKEN);