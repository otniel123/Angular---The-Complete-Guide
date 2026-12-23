import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { UserService } from '../user.service';

@Component({
  imports: [RouterLink],
  selector: 'app-user-list',
  templateUrl: './user-list.html',
  styleUrl: './user-list.css',
})
export class UserList implements OnInit {

  private userService = inject(UserService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  private originalUsers = [...this.userService.users];

  users = [...this.originalUsers];
  order = signal<'asc' | 'desc'>('desc');

  ngOnInit(): void {
    this.route.queryParamMap.subscribe(params => {
      const order = params.get('order') === 'asc' ? 'asc' : 'desc';

      this.order.set(order);

      this.users = [...this.originalUsers].sort((a, b) =>
        order === 'asc'
          ? a.userName.localeCompare(b.userName)
          : b.userName.localeCompare(a.userName)
      );
    });
  }

  onClickOrderButton(): void {
    const nextOrder = this.order() === 'asc' ? 'desc' : 'asc';

    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { order: nextOrder }
    });
  }
}