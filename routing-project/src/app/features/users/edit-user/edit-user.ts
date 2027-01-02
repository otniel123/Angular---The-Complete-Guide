import { Component, input, signal } from '@angular/core';
import { CanComponentDeactivate } from '../../../guards/unsaved-changes-guard';

@Component({
  imports: [],
  selector: 'app-edit-user',
  styleUrl: './edit-user.css',
  templateUrl: './edit-user.html',
})
export class EditUser implements CanComponentDeactivate {
  userId = input.required();
  hasUnsavedChanges = signal<boolean>(false);
  section = input();
  mode = input.required();

  canDeactivate(){
    if(this.hasUnsavedChanges()){
      return confirm('Existem alterações não salvas. Deseja sair?')
    }
    return true;
  }
}
