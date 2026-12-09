import { Component } from '@angular/core';
import { FormArray, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-funcionario-component',
  styleUrl: './funcionario-component.css',
  templateUrl: './funcionario-component.html',
})
export class FuncionarioComponent {
  form = new FormGroup({
    nome: new FormControl('', [Validators.required]),
    email: new FormControl('', [Validators.required]),
    cargo: new FormControl('', [Validators.required]),
    experiencias: new FormArray([
      this.criarExperiencia()
    ])
  })

  criarExperiencia(){
    return new FormGroup({
        empresa: new FormControl(''),
        cargoExercido: new FormControl(''),
        dataInicio: new FormControl(''),
        dataTermino: new FormControl('')
      })
  }

  get experiencias(){
    return this.form.get('experiencias') as FormArray;
  }

  adicionarExperiencia(){
    this.experiencias.push(this.criarExperiencia())
  }

  removerExperiencia(index: number){
    this.experiencias.removeAt(index);
  }
}
