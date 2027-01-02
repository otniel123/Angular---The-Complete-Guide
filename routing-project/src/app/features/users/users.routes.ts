import { Routes } from "@angular/router";
import { UserList } from "./user-list/user-list";
import { NewUser } from "./new-user/new-user";
import { UserDetails } from "./user-details/user-details";
import { EditUser } from "./edit-user/edit-user";
import { userResolver, userTitleResolver } from "./user.resolver";
import { unsavedChangesGuard } from "../../guards/unsaved-changes-guard";

export const userRoutes: Routes = [
    {
        path: 'list',
        component: UserList
    },
    {
        path: 'new',
        component: NewUser
    },
    {
        path: ':userId',
        component: UserDetails,
        children:[
            {path: 'edit', component: EditUser,
                data: {
                    mode: 'edit'
                }, canDeactivate: [unsavedChangesGuard]
            },
            
        ],
        resolve: {
            user: userResolver
        },
        runGuardsAndResolvers: 'paramsOrQueryParamsChange',
        data: {
            section: 'users',
            permissions: ['read', 'edit']
        },
        title: userTitleResolver
    }
]