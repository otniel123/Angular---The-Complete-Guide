import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

@Component({
  imports: [],
  selector: 'app-endereco-component',
  styleUrl: './endereco-component.css',
  templateUrl: './endereco-component.html',
})
export class EnderecoComponent {
  form = new FormGroup({
    cep: new FormControl('', [Validators.required]),
    rua: new FormControl('', [Validators.required]),
    numero: new FormControl('', [Validators.required]),
    estado: new FormControl('', [Validators.required]),
    cidade: new FormControl('', [Validators.required])
  })
}
