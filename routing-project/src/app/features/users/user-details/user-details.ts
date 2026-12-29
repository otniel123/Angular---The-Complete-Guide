import { Component, computed, DestroyRef, inject, input, OnInit } from '@angular/core';
import { ActivatedRoute, RouterOutlet } from '@angular/router';
import { UserService } from '../user.service';
import { User } from '../user.interface';
import { required } from '@angular/forms/signals';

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
  selectedUser = computed(() =>
    this.users.find(u => u.userId === this.userId())
  );
  userId = input.required();
  section = input.required();
  tab = input();

  ngOnInit(): void {

    console.log("UserId: " + this.userId());
    console.log("Section: " + this.section());
    console.log("Tab: " + this.tab())
    
    // const subscriptionParamMap = this.route.paramMap.subscribe(params =>{
    //   const id = params.get('userId')
    //   this.selectedUser = this.users.filter(u => {
    //     return u.userId === id
    //   });
    //   console.log("ID do usuário selecionado: " + id)
    //   console.log(this.selectedUser)
    //   console.log(this.users)
    // })

    // const tab = this.route.snapshot.queryParams['tab'];
    // console.log("queryParam tab com snapshot: " + tab)

    // this.destroyRef.onDestroy(() => subscriptionParamMap.unsubscribe());
  }
}
