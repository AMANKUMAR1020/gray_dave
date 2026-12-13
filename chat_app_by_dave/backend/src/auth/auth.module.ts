import { Module } from '@nestjs/common';
import { APP_GUARD } from '@nestjs/core';
import { JwtModule } from '@nestjs/jwt';
import { UsersModule } from '../users/users.module';
import { AuthController } from './auth.controller';
import { AuthGuard } from './guard/auth.guard';
import { AuthService } from './auth.service';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { jwtConstants } from './constants';
//import { jwtConstants } from './constants';
console.log('jwtConstants.secret ', jwtConstants.secret);

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    JwtModule.registerAsync({
      global: true,
      useFactory: async (configService: ConfigService) => ({
        secret: configService.get<string>('SECRET_KEY'),
        signOptions: { expiresIn: '60s' },
      }),
      inject: [ConfigService],
    }),
    UsersModule,
  ],
  providers: [
    AuthService,
  ],
  controllers: [AuthController],
  exports: [AuthService],
})
export class AuthModule {}


















// import { Module } from '@nestjs/common';
// import { APP_GUARD } from '@nestjs/core';
// import { JwtModule } from '@nestjs/jwt';
// import { UsersModule } from '../users/users.module';
// import { AuthController } from './auth.controller';
// import { AuthGuard } from './auth.guard';
// import { AuthService } from './auth.service';
// import { jwtConstants } from './constants';

// @Module({
//   imports: [
//     JwtModule.register({
//       global: true,
//       secret: jwtConstants.secret,
//       signOptions: { expiresIn: '60s' },
//     }),
//     UsersModule,
//   ],
//   providers: [
//     AuthService,
//     {
//       provide: APP_GUARD,
//       useClass: AuthGuard,
//     },
//   ],
//   controllers: [AuthController],
//   exports: [AuthService],
// })
// export class AuthModule {}







// import { Module } from '@nestjs/common';
// import { AuthService } from './auth.service';
// import { UsersModule } from '../users/users.module';
// import { JwtModule } from '@nestjs/jwt';
// import { AuthController } from './auth.controller';
// import { jwtConstants } from './constants';

// @Module({
//   imports: [
//     UsersModule,
//     JwtModule.register({
//       global: true,
//       secret: jwtConstants.secret,
//       signOptions: { expiresIn: '60s' },
//     }),
//   ],
//   providers: [AuthService],
//   controllers: [AuthController],
//   exports: [AuthService],
// })
// export class AuthModule {}









// import { Module } from '@nestjs/common';
// import { AuthService } from './auth.service';
// import { UsersModule } from '../users/users.module';
// import { JwtModule } from '@nestjs/jwt';
// import { AuthController } from './auth.controller';
// import { jwtConstants } from './constants';

// @Module({
//   imports: [
//     JwtModule.register({
//       global: true,
//       secret: jwtConstants.secret,
//       signOptions: { expiresIn: '60s' },
//     }),
//     UsersModule,
//   ],
//   providers: [AuthService],
//   controllers: [AuthController],
//   exports: [AuthService],
// })
// export class AuthModule {}




