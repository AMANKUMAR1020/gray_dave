import { Injectable } from '@nestjs/common';

@Injectable()
export class UsersService {
     users = [
        {
        "id":1,
        "name":'aman',
        "email":"235",
        "role":'ADMIN'
        },
        {
        "id":2,
        "name":'aman2',
        "email":"235",
        "role":'INTERN'
        },
        {
        "id":3,
        "email":"235",
        "name":'aman3',
        "role":'ENGINEER'
        },
        {
        "id":4,
        "name":'aman4',
        "email":"235",
        "role":'INTERN'
        },
        {
        "id":5,
        "name":'aman5',
        "email":"235",
        "role":'ENGINEER'
        },
    ]

    findAll(role ?: 'INTERN' | 'ENGINEER' | 'ADMIN'){
        if(role){
            return this.users.filter(user =>user.role == role)
        }
        return this.users
    }
    findOne(id:number){
        const user = this.users.find(user => user.id === id)
        return user
    }
    
    create(user: {name: string,email:string,
         role : 'INTERN' | 'ENGINEER' | 'ADMIN'}){
            const userByHighestId = 
            [...this.users].sort((a,b) => b.id - a.id)
            const newUser = {
                id: userByHighestId[0].id + 1,
                ...user
            }
            this.users.push(newUser)
            return newUser
         }

    update(id:number, updateUser: {name?: string, email?:
        string, role ?: 'INTERN' | 'ENGINEER' | 'ADMIN'}){

            this.users = this.users.map(user =>{
                if(user.id === id){
                    return {...user, ...updateUser}
                }
                return user
            })
            return this.findOne(id)
        }
    
    delete(id: number){
        const removedUser = this.findOne(id)

        this.users = this.users.filter(user => user.id !== id)

        return removedUser
    }
}
