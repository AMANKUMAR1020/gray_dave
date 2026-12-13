import { Module } from '@nestjs/common';
import { DiscordController } from './discord.controller';
import { DiscordService } from './discord.service';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { NecordModule } from 'necord';
import { IntentsBitField } from 'discord.js';

@Module({
  imports: [
    ConfigModule,
    NecordModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: async (configService: ConfigService) => {
        const token = process.env.DISCORD_BOT_TOKEN//configService.get<string>('DISCORD_TOKEN');
        const guildId = process.env.DISCORD_DEVELOPMENT_GUILD_ID//configService.get<string>('DISCORD_DEVELOPMENT_GUILD_ID');
        
        if (!token) {
          throw new Error('DISCORD_BOT_TOKEN is required in .env');
        }

        return {
          token, // Guaranteed string now
          intents: [IntentsBitField.Flags.Guilds],
          development: guildId ? [guildId] : [],
        };
      },
      inject: [ConfigService],
    }),
  ],
  controllers: [DiscordController],
  providers: [DiscordService],
  exports: [DiscordService],
})
export class DiscordModule {}
