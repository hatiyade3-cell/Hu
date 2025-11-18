const { Client, GatewayIntentBits } = require('discord.js');

const WELCOME_MESSAGE = `こんにちは！サーバーへようこそ！
自己紹介をしないとチャンネルが見れないのでチャンネルの上にあるテンプレートに沿って自己紹介をお願いします！(https://discord.com/channels/1438546982963773442/1438867687404081246)
そしてルールも必ず確認お願いします！`;

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers,
  ],
});

client.once('clientReady', () => {
  console.log(`ボットが起動しました: ${client.user.tag}`);
});

client.on('guildMemberAdd', async (member) => {
  try {
    await member.send(WELCOME_MESSAGE);
    console.log(`ウェルカムメッセージを送信しました: ${member.user.tag}`);
  } catch (error) {
    console.error(`DMの送信に失敗しました (${member.user.tag}):`, error.message);
  }
});

const token = process.env.DISCORD_BOT_TOKEN;

if (!token) {
  console.error('エラー: DISCORD_BOT_TOKENの環境変数が設定されていません。');
  process.exit(1);
}

client.login(token);
