import { Component } from '@angular/core';
import { PessoaComponent } from './pessoa/pessoa.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [PessoaComponent],
  template: `
    <div class="container">
      <h1>Cadastro de Pessoa</h1>
      <app-pessoa></app-pessoa>
    </div>
  `,
  styles: [`
    .container { max-width: 880px; margin: 24px auto; padding: 12px; }
  `]
})
export class App {}
