import { Injectable, Service, signal } from '@angular/core';

@Injectable({
    providedIn: 'root'
})
export class AuthService {
    private isUserAuthenticated = signal<boolean>(false);
    randomNumber = Math.random();

    get isAutheticated(){
        return this.isUserAuthenticated();
    }

    login(){
        this.isUserAuthenticated.set(true);
    }

    logout(){
        this.isUserAuthenticated.set(false);
    }

    hasRole(){
        if(this.randomNumber > 0.5){
            return true;
        }
        return false;
    }
}
