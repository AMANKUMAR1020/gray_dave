import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {

  getHello(): string {
    return 'Hello World! this is new world, <h1> This is Nest.js server project </h1>';
  }
}