import { Service } from '@angular/core';
import { dummyUsers } from './dummy.users';

@Service()
export class UserService {
    get users(){
        return dummyUsers;
    }
}
