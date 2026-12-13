import { Injectable } from '@nestjs/common';
import { CreateUserDto } from '../dto/create-user.dto';
import { UpdateUserDto } from '../dto/update-user.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {
  
  private readonly users = [
    {
      userId: 1,
      username: 'john',
      password: 'changeme',
      role: 'user',
    },
    {
      userId: 2,
      username: 'maria',
      password: 'guess',
      role: 'admin',
    },
    {
      userId: 3,
      username: 'tom',
      password: 'pass',
      role: 'user',
    },
    {
      userId: 4,
      username: 'jessi',
      password: 'pass',
      role: 'admin',
    },
  ];

  private userIdCounter = this.users.length + 1;

  async create(newUsers: CreateUserDto): Promise<CreateUserDto> {
    const saltOrRounds = 10;
    const hash = await bcrypt.hash(newUsers.password, saltOrRounds);
    newUsers.password = hash;
    const user = {...newUsers, userId: this.userIdCounter++};
    this.users.push(user)//'This action adds a new user';
    return user;
  }
  
  findAll() {
    return this.users;//JSON.stringify(this.users); //`This action returns all users ${this.users}`;
  }

  async findOne(username: string): Promise<CreateUserDto | undefined> {
    const getUser = this.users.find(user => user.username === username);
    return getUser;
  }

  async findById(id: number): Promise<CreateUserDto | undefined> {
    const getUser = this.users.find(user => user.userId == id);
    return getUser;
  }
  
  async updateFull(id: number, updateUserDto: UpdateUserDto): Promise<CreateUserDto | undefined | string> {
    if (!updateUserDto.userId) {
      return 'User ID is required for update';
    }

    const existingUser = await this.findById(updateUserDto.userId);

    if (!existingUser) {
      return 'User not found';
    }

    const index = this.users.findIndex(user => user.userId == updateUserDto.userId);
    if (index === -1) {
      return 'User index not found';
    }
    this.users[index] = { ...existingUser, ...updateUserDto };
    return this.users[index];
  }

  async updatePartial(id: number, updateUserDto: Partial<UpdateUserDto>): Promise<CreateUserDto | undefined | string> {
    if (!updateUserDto.userId) {
      return 'User ID is required for update';
    }

    const existingUser = await this.findById(updateUserDto.userId);

    if (!existingUser) {
      return 'User not found';
    }

    if(existingUser.username != updateUserDto.username){
      existingUser.username == updateUserDto.username
    }
    if(existingUser.password != updateUserDto.password){
      existingUser.password == updateUserDto.password
    }
    if(existingUser.role != updateUserDto.role){
      existingUser.role == updateUserDto.role
    }

    const index = this.users.findIndex(user => user.userId == updateUserDto.userId);
    if (index === -1) {
      return 'User index not found';
    }
    this.users[index] = { ...existingUser, ...updateUserDto };
    return this.users[index];
  }

  remove(id: number) {
    return `This action removes a #${id} user`;
  }
  
}
