import { Component, DestroyRef, inject, OnInit } from '@angular/core';
import { ActivatedRoute, RouterOutlet } from '@angular/router';
import { UserService } from '../user.service';
import { User } from '../user.interface';

@Component({
  imports: [RouterOutlet],
  selector: 'app-user-details',
  styleUrl: './user-details.css',
  templateUrl: './user-details.html',
})
export class UserDetails implements OnInit{
  private route = inject(ActivatedRoute)
  private destroyRef = inject(DestroyRef)
  private userService = inject(UserService)
  users = this.userService.users;
  selectedUser: User[] | undefined;

  ngOnInit(): void {
    
    const subscriptionParamMap = this.route.paramMap.subscribe(params =>{
      const id = params.get('userId')
      this.selectedUser = this.users.filter(u => {
        return u.userId === id
      });
      console.log("ID do usuário selecionado: " + id)
      console.log(this.selectedUser)
      console.log(this.users)
    })

    const tab = this.route.snapshot.queryParams['tab'];
    console.log("queryParam tab com snapshot: " + tab)

    this.destroyRef.onDestroy(() => subscriptionParamMap.unsubscribe());
  }
}
