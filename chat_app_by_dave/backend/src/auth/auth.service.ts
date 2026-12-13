import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../users/users.service';
import * as bcrypt from 'bcrypt';
import { CreateUserDto } from 'src/dto/create-user.dto';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
  ) {}

  async signUp(user: CreateUserDto) {

    const findUser = await this.usersService.findOne(user.username);
    
    if (findUser) {
      throw new UnauthorizedException('User already exists');
    }
    const payload = { username: user.username, role: user.role };

    return {
      access_token: await this.jwtService.signAsync(payload),
    };
  }

  async signIn(username: string, pass: string) {
    const user = await this.usersService.findOne(username);
    const saltOrRounds = 10;
    const hash = await bcrypt.hash(pass, saltOrRounds);
    const isMatch = await bcrypt.compare(pass, hash);


    if (isMatch == false || !user) {
      throw new UnauthorizedException();
    }
    const payload = { username: user.username, sub: user.userId, role: user.role };

    return {
      access_token: await this.jwtService.signAsync(payload),
    };
  }

  async logout(req: any){
    console.log(req, this)
    return {message: 'logout successful'};
  }
}






// import { Injectable, UnauthorizedException } from '@nestjs/common';
// import { UsersService } from '../users/users.service';
// import { JwtService } from '@nestjs/jwt';

// @Injectable()
// export class AuthService {
//   constructor(private usersService: UsersService,private jwtService: JwtService) {}

//   async signIn(username: string, pass: string,): Promise<{ access_token: string }> {
//     const user = await this.usersService.findOne(username);
//     if (user?.password !== pass) {
//       throw new UnauthorizedException();
//     }
//     const payload = { sub: user.userId, username: user.username };
//     return {
//       access_token: await this.jwtService.signAsync(payload),
//     };
//   }

//   async getProfile(user: any) {
//     return {"user":user}//{"user":user, "jwt": `${this.jwtService.signAsync({ sub: user.userId, username: user.username })}`};
//   }
// }
