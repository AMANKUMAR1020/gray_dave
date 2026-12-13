import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Post,
  Request,
  UseGuards,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { Public } from './decorators/public.decorator';
import { AuthGuard } from './guard/auth.guard';
import { ApiOperation, ApiResponse } from '@nestjs/swagger';
import { CreateUserDto } from 'src/dto/create-user.dto';
import { UsersService } from 'src/users/users.service';

@Controller('auth')
export class AuthController {
  constructor(
    private authService: AuthService,
    private usersService: UsersService) {}

  @Public()
  @HttpCode(HttpStatus.OK)
  @Post('signup')
  @ApiOperation({ summary: 'signup with username, password and roles' })
  @ApiResponse({ status: 200, description: 'signin with auth/signin' })
  async signUp(@Body() createUserDto: CreateUserDto) {

    const token = await this.authService.signUp(createUserDto);
    return token ? this.usersService.create(createUserDto) : 'Soomething went wrong';
    
  }

  @Public()
  @HttpCode(HttpStatus.OK)
  @Post('login')
  @ApiOperation({ summary: 'signin with username and password ' })
  @ApiResponse({ status: 200, description: 'signin with auth/signin' })
  signIn(@Body() signInDto: Record<string, any>) {
    return this.authService.signIn(signInDto.username, signInDto.password);
  }


  @Get('profile')
  @UseGuards(AuthGuard)
  @ApiOperation({ summary: 'visiting to profile with authersitaion' })
  @ApiResponse({ status: 200, description: 'user profile with auth' })
  getProfile(@Request() req) {
    console.log('req in profile ', req);
    return req.user;
  }

  @Get('logout')
  @ApiOperation({ summary: 'logout process' })
  @ApiResponse({ status: 200, description: 'logout successfull' })
  getLogout(@Request() req) {
    return this.authService.logout(req);
  }
}









// import {
//   Body,
//   Controller,
//   Get,
//   HttpCode,
//   HttpStatus,
//   Post,
//   Request,
//   UseGuards
// } from '@nestjs/common';
// import { AuthGuard } from './auth.guard';
// import { AuthService } from './auth.service';

// @Controller('auth')
// export class AuthController {
//   constructor(private authService: AuthService) {}

//   @HttpCode(HttpStatus.OK)
//   @Post('login')
//   signIn(@Body() signInDto: Record<string, any>) {
//     return this.authService.signIn(signInDto.username, signInDto.password);
//   }

//   @UseGuards(AuthGuard)
//   @Get('profile')
//   getProfile(@Request() req) {
//     return req.user;
//   }
// }




/*
[Nest] 16120  - 29/12/2025, 3:52:53 am   ERROR [ExceptionHandler] UnknownDependenciesException [Error]: Nest can't resolve dependencies of the AuthService (?, JwtService). Please make sure that the argument UsersService at index [0] is available in the AuthModule context.

Potential solutions:
- Is AuthModule a valid NestJS module?
- If UsersService is a provider, is it part of the current AuthModule?
- If UsersService is exported from a separate @Module, is that module imported within AuthModule?
  @Module({
    imports: [ the Module containing UsersService  ]
  })

For more common dependency resolution issues, see: [https://docs.nestjs.com/faq/common-errors](https://docs.nestjs.com/faq/common-errors)
    at Injector.lookupComponentInParentModules (D:\dell_code\chat app\backend\node_modules\@nestjs\core\injector\injector.js:286:19)
    at async resolveParam (D:\dell_code\chat app\backend\node_modules\@nestjs\core\injector\injector.js:140:38)
    at async Promise.all (index 0)
    at async Injector.resolveConstructorParams (D:\dell_code\chat app\backend\node_modules\@nestjs\core\injector\injector.js:169:27)
    at async Injector.loadInstance (D:\dell_code\chat app\backend\node_modules\@nestjs\core\injector\injector.js:75:13)
    at async Injector.loadProvider (D:\dell_code\chat app\backend\node_modules\@nestjs\core\injector\injector.js:103:9)
    at async D:\dell_code\chat app\backend\node_modules\@nestjs\core\injector\instance-loader.js:56:13
    at async Promise.all (index 3)
    at async InstanceLoader.createInstancesOfProviders (D:\dell_code\chat app\backend\node_modules\@nestjs\core\injector\instance-loader.js:55:9)
    at async D:\dell_code\chat app\backend\node_modules\@nestjs\core\injector\instance-loader.js:40:13 {
  type: 'AuthService',
  context: {
    index: 0,
    dependencies: [
      [class UsersService],
      [class JwtService]
    ],
    name: [class UsersService]
  },
  metadata: {
    id: '47e1e0060f5f2ebb24d6e'
  },
  moduleRef: {
    id: '22fdd91ff186e0768b9c4'
  }
}



auth.controller.ts

import { Body, Controller, Post, HttpCode, HttpStatus } from '@nestjs/common';
import { AuthService } from './auth.service';


@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}


  @HttpCode(HttpStatus.OK)
  @Post('login')
  signIn(@Body() signInDto: Record<string, any>) {
    return this.authService.signIn(signInDto.username, signInDto.password);
  }
}

auth,module.ts
// import { Module } from '@nestjs/common';
// import { AuthService } from './auth.service';
// import { UsersModule } from '../users/users.module';
// import { JwtModule } from '@nestjs/jwt';
// import { AuthController } from './auth.controller';
// import { jwtConstants } from './constants';


// @Module({
//   imports: [
//     JwtModule.register({
//       global: true,
//       secret: jwtConstants.secret,
//       signOptions: { expiresIn: '60s' },
//     }),
//     UsersModule,
//   ],
//   providers: [AuthService],
//   controllers: [AuthController],
//   exports: [AuthService],
// })
// export class AuthModule {}




import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { UsersModule } from '../users/users.module';
import { JwtModule } from '@nestjs/jwt';
import { AuthController } from './auth.controller';
import { jwtConstants } from './constants';


@Module({
  imports: [
    UsersModule,
    JwtModule.register({
      global: true,
      secret: jwtConstants.secret,
      signOptions: { expiresIn: '60s' },
    }),
  ],
  providers: [AuthService],
  controllers: [AuthController],
  exports: [AuthService],
})
export class AuthModule {}

auth,service.ts

import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { JwtService } from '@nestjs/jwt';


@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService
  ) {}


  async signIn(
    username: string,
    pass: string,
  ): Promise<{ access_token: string }> {
    const user = await this.usersService.findOne(username);
    if (user?.password !== pass) {
      throw new UnauthorizedException();
    }
    const payload = { sub: user.userId, username: user.username };
    return {
      access_token: await this.jwtService.signAsync(payload),
    };
  }
}

users.controller.ts
import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';


@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}


  @Post()
  create(@Body() createUserDto: CreateUserDto) {
    return this.usersService.create(createUserDto);
  }


  @Get()
  findAll() {
    return this.usersService.findAll();
  }


  @Get(':username')
  findOne(@Param('username') username: string) {
    return this.usersService.findOne(username);
  }


  @Patch(':id')
  update(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto) {
    return this.usersService.update(+id, updateUserDto);
  }


  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.usersService.remove(+id);
  }
}


users.module.ts
import { Module } from '@nestjs/common';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';
//import { AuthModule } from 'src/auth/auth.module';


@Module({
//  imports: [AuthModule],
  controllers: [UsersController],
  providers: [UsersService],
})
export class UsersModule {}

users.service.ts
import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';


export type User = any;


@Injectable()
export class UsersService {
  
  private readonly users = [
    {
      userId: 1,
      username: 'john',
      password: 'changeme',
    },
    {
      userId: 2,
      username: 'maria',
      password: 'guess',
    },
  ];


  create(createUserDto: CreateUserDto) {
    return 'This action adds a new user';
  }


  findAll() {
    return `This action returns all users`;
  }


  async findOne(username: string): Promise<User | undefined> {
    const getUser = this.users.find(user => user.username === username);
    return getUser;
  }
  


  update(id: number, updateUserDto: UpdateUserDto) {
    return `This action updates a #${id} user`;
  }


  remove(id: number) {
    return `This action removes a #${id} user`;
  }
  
}

app.module.ts
import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';


@Module({
  imports: [UsersModule, AuthModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
*/