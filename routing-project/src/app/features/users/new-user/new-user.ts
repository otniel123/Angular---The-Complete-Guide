import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  imports: [],
  selector: 'app-new-user',
  styleUrl: './new-user.css',
  templateUrl: './new-user.html',
})
export class NewUser {
  private router = inject(Router);

  cadastrarUsuario(){
    this.router.navigate(['/users/list'], {
      queryParams: {
        order: 'asc'
      }
    })
  }
}
