import { ResolveFn } from "@angular/router";
import { User } from "./user.interface";
import { inject } from "@angular/core";
import { UserService } from "./user.service";

export const userResolver: ResolveFn<User> = (route, state) =>{
    const userId = route.paramMap.get('userId')
    const userService = inject(UserService);

    const user = userService.users.find(user => user.userId === userId);

    if(!user){
        throw new Error('Usuário não encontrado');
    }

    return user;

}

export const userTitleResolver: ResolveFn<string> = (route, state) =>{
    const userId = route.paramMap.get('userId');
    const userService = inject(UserService);
    
    const userName = userService.users.find(user => user.userId === userId)?.userName;

    if(!userName){
        throw new Error('User not found')
    }

    return userName;

}