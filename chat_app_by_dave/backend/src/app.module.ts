import { Module } from '@nestjs/common';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { AppController } from './app.controller';
import { DiscordModule } from './discord/discord.module';
import { AppService } from './app.service';

@Module({
  imports: [
    UsersModule, 
    AuthModule, 
    DiscordModule,
    //MusicModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})

export class AppModule {}











// import { Module } from '@nestjs/common';
// import { AppController } from './app.controller';
// import { AppService } from './app.service';
// import { UsersModule } from './users/users.module';
// import { MusicModule } from './music/music.module';
// import { DiscordModule } from './discord/discord.module';
// import { AuthModule } from './auth/auth.module';
// import { ConfigModule } from '@nestjs/config';

// @Module({
//   imports: [
//     ConfigModule.forRoot({ isGlobal: true }),
//     UsersModule, 
//     AuthModule],
//   controllers: [AppController],
//   providers: [AppService],
// })
// export class AppModule {}









// import { Module } from '@nestjs/common';
// import { AuthModule } from './auth/auth.module';
// import { UsersModule } from './users/users.module';

// @Module({
//   imports: [AuthModule, UsersModule],
//   controllers: [],
//   providers: [],
// })
// export class AppModule {}





