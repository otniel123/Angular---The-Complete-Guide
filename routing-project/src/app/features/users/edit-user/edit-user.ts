import { Component, input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-edit-user',
  styleUrl: './edit-user.css',
  templateUrl: './edit-user.html',
})
export class EditUser {
  userId = input.required();
  section = input();
  mode = input.required();
}
