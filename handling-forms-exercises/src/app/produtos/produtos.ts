import { Component } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

function valueGreaterThanZero(controlName: string){
  return (control: AbstractControl)=>{
    const val = control.get(controlName)?.value;

    if(val > 0){
      return null;
    }

    return {valueNotGraterThanZero: true}
  }
}

function valueNotNegative(controlName: string){
  return(control: AbstractControl)=>{
    const val = control.get(controlName)?.value

    if(val >= 0){
      return null
    }

    return {valueNegative: true}
  }
}

function valutNotGreaterThan10000(controlName: string){
  return(control: AbstractControl)=>{
    const val = control.get(controlName)?.value

    if(val <= 10000){
      return null;
    }

    return {valueGreaterThan10000: true}
  }
}

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-produtos',
  styleUrl: './produtos.css',
  templateUrl: './produtos.html',
})
export class Produtos {
  form = new FormGroup({
    nome: new FormControl('', [Validators.required]),
    descricao: new FormControl('', [Validators.minLength(10)]),
    preco: new FormControl('', [valueGreaterThanZero('preco'), valutNotGreaterThan10000('preco')]),
    quantidadeEstoque: new FormControl('', [valueNotNegative('quantidadeEstoque')]),
    categoria: new FormControl('', [Validators.required])
  })
}
