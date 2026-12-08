import { Component } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { email } from '@angular/forms/signals';

function equalValues(controlName1: string, controlName2: string){
  return (control: AbstractControl) =>{
    const val1 = control.get(controlName1)?.value;
    const val2 = control.get(controlName2)?.value;

    if(val1 === val2){
     return null;
    }

    return {valuesNotEqual: true}
    }
}

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-user-component',
  styleUrl: './user-component.css',
  templateUrl: './user-component.html',
})
export class UserComponent {
  form = new FormGroup({
    nome: new FormControl('', [Validators.required, Validators.minLength(3)]),
    email: new FormControl('', [Validators.required, Validators.email]),
    senha: new FormControl('', [Validators.required, Validators.minLength(8)]),
    confirmaSenha: new FormControl('', [Validators.required, Validators.minLength(8)])
  }, [equalValues('senha', 'confirmaSenha')])

  salvar(){
    if(this.form.invalid){
      alert("Formulario invalido")
    }
    console.log(this.form)
  }

  getSalvarDisabled(){
    return this.form.invalid
  }
}
