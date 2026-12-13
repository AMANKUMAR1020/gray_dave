import { Body, Controller,Get,Post, Param, Patch, Delete,Query } from '@nestjs/common';

import { UsersService } from './users.service';

@Controller('users')
export class UsersController {
   
   constructor(private readonly userService: UsersService){}

   @Get()//GET /users   or  /usres?role=value
   findAll(@Query('role') role?: 'INTERN' | 'ENGINEER' | 'ADMIN'){
    return this.userService.findAll(role)
   }
   
   @Get(':id') //GET /users/:id
   findOne(@Param('id') id:string){

      return this.userService.findOne(+id)
   }


   @Post()//POST /users
   create(@Body() user: {name: string,email:string,
      role : 'INTERN' | 'ENGINEER' | 'ADMIN'}){
      return this.userService.create(user)
   }
   
   
   
   @Patch(':id') //PATCH /users/:id
   update(@Param('id') id:string, @Body() userUpdate:{name?: string, email?:string, role ?: 'INTERN' | 'ENGINEER' | 'ADMIN'}){
    return this.userService.update(+id, userUpdate)
   }
   

   @Delete(':id') //DELETE /users/:id
   delete(@Param('id') id:string){
      return this.userService.delete(+id)
   }   

}







// import { Body, Controller,Get,Post, Param, Patch, Delete,Query } from '@nestjs/common';

// import { UsersService } from './users.service';

// @Controller('users')
// export class UsersController {
   
//    constructor(private readonly userService: UsersService){}

//    @Get()//GET /users   or  /usres?role=value
//    findAll(@Query('role') role?: 'INTERN' | 'ENGINEER' | 'ADMIN'){
//     return this.userService.findAll(role)
//    }
   
//    @Get(':interns') //GET /users/interns
//    findAllInterns(){
//     return []
//    }
   
//    @Get(':id') //GET /users/:id
//    findOne(@Param('id') id:string){
//     return {id}
//    }


//    @Post()//POST /users
//    create(@Body() user: {}){
//     return user
//    }
   
   
   
//    @Patch(':id') //PATCH /users/:id
//    update(@Param('id') id:string, @Body() userUpdate:{}){
//     return {id, ...userUpdate}
//    }
   

//    @Delete(':id') //DELETE /users/:id
//    delete(@Param('id') id:string){
//     return {id}
//    }   

// }






// import { Body, Controller,Get,Post, Param, Patch, Delete } from '@nestjs/common';

// @Controller('users')
// export class UsersController {
//     /*
//     GET /users/:id
//     POST /users
//     PATCH /users/:id
//     DELETE /users/:id
//     */

//    @Get()//GET /users
//    findAll(){
//     return []
//    }
   
//    @Get(':interns') //GET /users/interns
//    findAllInterns(){
//     return []
//    }
   
//    @Get(':id') //GET /users/:id
//    findOne(@Param('id') id:string){
//     return {id}
//    }


//    @Post()//POST /users
//    create(@Body() user: {}){
//     return user
//    }
   
   
   
//    @Patch(':id') //PATCH /users/:id
//    update(@Param('id') id:string, @Body() userUpdate:{}){
//     return {id, ...userUpdate}
//    }
   

//    @Delete(':id') //DELETE /users/:id
//    delete(@Param('id') id:string){
//     return {id}
//    }   

// }
