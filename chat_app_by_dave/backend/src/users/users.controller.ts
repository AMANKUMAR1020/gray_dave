import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Put,
  UseGuards,
  UsePipes,
  ValidationPipe,
  ParseUUIDPipe,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';

import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';

import { UsersService } from './users.service';
import { CreateUserDto } from '../dto/create-user.dto';
import { UpdateUserDto } from '../dto/update-user.dto';
import { Role } from '../auth/role.enum';
import { AuthGuard } from '../auth/guard/auth.guard';
import { RolesGuard } from '../auth/guard/roles.guard';

import { ClassSerializerInterceptor } from '@nestjs/common';
import { Roles } from '../auth/decorators/public.decorator';

@ApiTags('Users')
//@ApiBearerAuth()
@Controller('users')
@UseInterceptors(ClassSerializerInterceptor)
@UsePipes(
  new ValidationPipe({
    whitelist: false,
    forbidNonWhitelisted: false,
    transform: false,
  }),
)
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  // ===========================
  // GET ALL USERS/ PUBLIC
  // ===========================
  @Get()
  @ApiOperation({ summary: 'Get all users' })
  @ApiResponse({ status: 200, description: 'Users fetched successfully' })
  findAll() {
    return this.usersService.findAll();
  }

  // ===========================
  // GET USER BY USERNAME / PUBLIC
  // ===========================
  @Get(':username')
  @ApiOperation({ summary: 'Get user by username' })
  @ApiResponse({ status: 200, description: 'User found' })
  findOne(@Param('username') username: string) {
    return this.usersService.findOne(username);
  }

  // ===========================
  // CREATE USER (ADMIN ONLY) / PRIVATE
  // ===========================
  @Post()
  @Roles(Role.Admin) //don't use this give error due to admin is not added
  @UseGuards(AuthGuard, RolesGuard)
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Create a new user' })
  @ApiResponse({ status: 201, description: 'User created successfully' })
  create(@Body() createUserDto: CreateUserDto) {
    return this.usersService.create(createUserDto);
  }


  // ===========================
  // FULL UPDATE (PUT)
  // ===========================
  @Put(':id')
  @UseGuards(AuthGuard, RolesGuard)
  @ApiOperation({ summary: 'Replace user data' })
  @ApiResponse({ status: 200, description: 'User updated successfully' })
  updateFull(
    @Param('id') id: number,
    @Body() updateUserDto: UpdateUserDto,
  ) {
    return this.usersService.updateFull(id, updateUserDto);
  }

  // ===========================
  // PARTIAL UPDATE (PATCH)
  // ===========================
  @Patch(':id')
  @UseGuards(AuthGuard, RolesGuard)
  @ApiOperation({ summary: 'Update user partially' })
  @ApiResponse({ status: 200, description: 'User updated successfully' })
  updatePartial(
//    @Param('id', new ParseUUIDPipe()) id: number,
    @Param('id') id: number,
    @Body() updateUserDto: Partial<UpdateUserDto>,
  ) {
    return this.usersService.updatePartial(id, updateUserDto);
  }

  // ===========================
  // DELETE USER (ADMIN ONLY)
  // ===========================
  @Delete(':id')
  // @Roles(Role.Admin)
  @UseGuards(AuthGuard, RolesGuard)
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Delete user (Admin only)' })
  @ApiResponse({ status: 204, description: 'User deleted successfully' })
  @UseGuards(AuthGuard, RolesGuard)
  remove(@Param('id') id: number) {
    return this.usersService.remove(id);
  }
}




















// import { Controller, Get, Post, Body, Patch, Param, Delete, HttpCode, Header, Put } from '@nestjs/common';
// import { UsersService } from './users.service';
// import { CreateUserDto } from './dto/create-user.dto';
// import { UpdateUserDto } from './dto/update-user.dto';
// import { Roles } from 'src/auth/decorators/public.decorator';
// import { Role } from 'src/auth/role.enum';

// @Controller('users')
// export class UsersController {
//   constructor(private readonly usersService: UsersService) {}

//   @Get()
//   @HttpCode(200)
//   @Roles(Role.Admin)
//   @Header('date', `${new Date().toUTCString()}`)
//   @Header('oprating_system', `${process.platform}`)
//   findAll() {
//     return this.usersService.findAll();
//   }


//   @Post()
//   @HttpCode(202)
//   create(@Body() createUserDto: CreateUserDto) {
//     return this.usersService.create(createUserDto);
//   }


//   @Get(':username')
//   @HttpCode(201)
//   @Header('oprating_system', `${process.platform}`)
//   findOne(@Param('username') username: string) {
//     return this.usersService.findOne(username);
//   }

//   @Put(':id')
//   @HttpCode(301)
//   updates(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto) {
// //    console.log(`Updating user with ID: ${id}`);
//     return this.usersService.updates(updateUserDto);
//   }

//   @Patch(':id')
//   @HttpCode(301)
//   update(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto) {
// //    console.log(`Updating user with ID: ${id}`);
//     return this.usersService.update(updateUserDto);
//   }

//   @Delete(':id')
//   remove(@Param('id') id: string) {
//     return this.usersService.remove(+id);
//   }
// }
