import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Pessoa } from '../models/pessoa';
import { PessoaService } from '../services/pessoa.service';

@Component({
  selector: 'app-pessoa',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
  <h2>Cadastro de Pessoa</h2>

  <form (ngSubmit)="onIncluir()">
    <div>
      <label>Nome:</label>
      <input type="text" [(ngModel)]="pessoa.nome" name="nome" required />
    </div>

    <div>
      <label>Data de Nascimento:</label>
      <input type="date" [(ngModel)]="pessoa.data_nascimento" name="data_nascimento" required />
    </div>

    <div>
      <label>CPF:</label>
      <input type="text" [(ngModel)]="pessoa.cpf" name="cpf" required />
    </div>

    <div>
      <label>Sexo:</label>
      <select [(ngModel)]="pessoa.sexo" name="sexo" required>
        <option value="M">Masculino</option>
        <option value="F">Feminino</option>
      </select>
    </div>

    <div>
      <label>Altura (m):</label>
      <input type="number" step="0.01" [(ngModel)]="pessoa.altura" name="altura"
             (blur)="formatarAltura()" required />
    </div>

    <div>
      <label>Peso (kg):</label>
      <input type="number" step="0.1" [(ngModel)]="pessoa.peso" name="peso"
             (blur)="formatarPeso()" />
    </div>

    <hr />

    <div class="actions">
      <button type="button" class="incluir" (click)="onIncluir()">Incluir</button>
      <button type="button" class="alterar" (click)="onAlterar()" [disabled]="!pessoa.id">Alterar</button>
     <button type="button" class="peso" (click)="onPesoIdeal()">Peso Ideal</button>
      <button type="button" class="limpar" (click)="onLimpar()">Limpar</button>
    </div>
  </form>

  <hr />

  <!-- 🔍 Pesquisa -->
  <div>
    <input type="text" [(ngModel)]="termoPesquisa" name="pesquisa" placeholder="Pesquisar por nome, CPF ou ID" />
    <button type="button" class="pesquisar" (click)="onPesquisar()">Pesquisar</button>
    <button type="button" class="limpar" (click)="carregarPessoas()">Limpar Pesquisa</button>
  </div>

  <div *ngIf="mensagem" class="result">{{ mensagem }}</div>

  <!-- Listagem de Pessoas -->
  <h3 style="margin-top:30px;">Lista de Pessoas</h3>
  <table *ngIf="pessoas.length > 0" class="tabela">
    <thead>
      <tr>
        <th>ID</th>
        <th>Nome</th>
        <th>CPF</th>
        <th>Sexo</th>
        <th>Altura (m)</th>
        <th>Peso (kg)</th>
        <th>Ações</th>
      </tr>
    </thead>
    <tbody>
      <tr *ngFor="let p of pessoas">
        <td>{{ p.id }}</td>
        <td>{{ p.nome }}</td>
        <td>{{ p.cpf }}</td>
        <td>{{ p.sexo }}</td>
        <td>{{ p.altura | number:'1.2-2' }}</td>
        <td>{{ p.peso   | number:'1.2-2' }}</td>
        <td>
          <button class="alterar small" (click)="onEditar(p)">Editar</button>
          <button class="excluir small" (click)="onExcluirDireto(p.id!)">Excluir</button>
        </td>
      </tr>
    </tbody>
  </table>

  <!-- Popup Peso Ideal -->
  <div class="popup-backdrop" *ngIf="showPesoIdeal">
    <div class="popup">
      <h3>Peso Ideal</h3>
      <p>{{ pesoIdealMsg }}</p>
      <button (click)="showPesoIdeal=false">Fechar</button>
    </div>
  </div>
  `,
  styles: 
  [`:host {
  display: block;
  max-width: 700px;
  margin: 40px auto;
  padding: 30px;
  background: #ffffff;
  border-radius: 16px;
  box-shadow: 0 6px 20px rgba(0,0,0,0.1);
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

h2 {
  text-align: center;
  margin-bottom: 28px;
  color: #1f2937;
  font-size: 26px;
  font-weight: 700;
}

form {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

label {
  font-weight: 600;
  margin-bottom: 6px;
  display: block;
  color: #374151;
}

input, select {
  width: 100%;
  padding: 12px 14px;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  font-size: 15px;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}

input:focus, select:focus {
  border-color: #2563eb;
  box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.2);
  outline: none;
}

/* Ações em grid 2x2 */
.actions {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
  margin-top: 14px;
}

button {
  padding: 12px;
  font-size: 14px;
  font-weight: 600;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: transform 0.2s ease, opacity 0.2s ease;
}

button:hover:not([disabled]) {
  transform: translateY(-2px);
  opacity: 0.9;
}

button:active:not([disabled]) {
  transform: translateY(1px);
}

button[disabled] {
  opacity: 0.6;
  cursor: not-allowed;
}

/* Botões coloridos */
button.incluir { background: #16a34a; color: #fff; }
button.alterar { background: #3b82f6; color: #fff; }
button.excluir { background: #ef4444; color: #fff; }
button.pesquisar { background: #a855f7; color: #fff; }
button.peso { background: #f59e0b; color: #fff; }
button.limpar { background: #6b7280; color: #fff; }
button.small { padding: 6px 10px; font-size: 12px; margin-left: 4px; }

/* 🔍 Pesquisa */
.pesquisa {
  margin: 25px 0;
  display: flex;
  gap: 12px;
}

.pesquisa input {
  flex: 1;
}

/* Resultados */
.result {
  margin-top: 20px;
  padding: 12px;
  border-radius: 8px;
  background: #f0f9ff;
  border: 1px solid #93c5fd;
  font-size: 14px;
  color: #1e40af;
  text-align: center;
}

/* Tabela */
table.tabela {
  width: 100%;
  border-collapse: collapse;
  margin-top: 15px;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0,0,0,0.05);
}

table.tabela th, table.tabela td {
  padding: 12px 14px;
  border-bottom: 1px solid #e5e7eb;
  text-align: center;
  font-size: 14px;
}

table.tabela th {
  background: #f9fafb;
  color: #374151;
  font-weight: 600;
}

table.tabela tr:nth-child(even) { background: #f3f4f6; }
table.tabela tr:hover { background: #e0f2fe; }

/* Popup */
.popup-backdrop {
  position: fixed; top: 0; left: 0; right: 0; bottom: 0;
  background: rgba(0,0,0,0.4);
  backdrop-filter: blur(3px);
  display: flex; align-items: center; justify-content: center;
  z-index: 1000;
}

.popup {
  background: #fff;
  padding: 28px 20px;
  border-radius: 14px;
  box-shadow: 0 4px 16px rgba(0,0,0,0.3);
  text-align: center;
  width: 300px;
  animation: fadeIn 0.25s ease;
}

.popup h3 {
  margin-bottom: 12px;
  font-size: 18px;
  color: #1f2937;
}

.popup p { margin-bottom: 18px; font-size: 15px; }

.popup button {
  background: #3b82f6;
  color: #fff;
  padding: 10px 16px;
  border-radius: 6px;
}

@keyframes fadeIn {
  from { opacity: 0; transform: scale(0.95); }
  to { opacity: 1; transform: scale(1); }
}
`]
})
export class PessoaComponent implements OnInit {
  pessoa: Pessoa = this.novaPessoa();
  pessoas: Pessoa[] = [];
  mensagem = '';
  termoPesquisa: string = '';

  // popup
  showPesoIdeal = false;
  pesoIdealMsg = '';

  constructor(private service: PessoaService) {}

  ngOnInit() {
    this.carregarPessoas();
  }

  novaPessoa(): Pessoa {
    return { nome: '', data_nascimento: '', cpf: '', sexo: 'M', altura: 0, peso: undefined };
  }

  carregarPessoas() {
    this.service.listar().subscribe({
      next: (res) => this.pessoas = res,
      error: () => this.mensagem = 'Erro ao carregar lista'
    });
  }

  onEditar(p: Pessoa) {
    this.pessoa = { ...p };
    this.mensagem = `Editando pessoa #${p.id}`;
  }

  onExcluirDireto(id: number) {
    this.service.excluir(id).subscribe({
      next: () => {
        this.mensagem = 'Pessoa excluída com sucesso';
        this.carregarPessoas();
      },
      error: () => this.mensagem = 'Erro ao excluir pessoa'
    });
  }

  onIncluir() {
    this.service.incluir(this.pessoa).subscribe({
      next: (res) => {
        this.mensagem = `Pessoa incluída com ID: ${res.id}`;
        this.onLimpar();
        this.carregarPessoas();
      },
      error: () => this.mensagem = 'Erro ao incluir'
    });
  }

  onAlterar() {
    if (!this.pessoa.id) return;
    this.service.alterar(this.pessoa).subscribe({
      next: () => {
        this.mensagem = 'Pessoa alterada com sucesso';
        this.onLimpar();
        this.carregarPessoas();
      },
      error: () => this.mensagem = 'Erro ao alterar'
    });
  }

  onExcluir() {
    if (!this.pessoa.id) return;
    this.onExcluirDireto(this.pessoa.id);
  }

  // 🔍 Pesquisa flexível
  onPesquisar() {
    if (!this.termoPesquisa.trim()) {
      this.mensagem = 'Digite algo para pesquisar';
      return;
    }
    const termo = this.termoPesquisa.toLowerCase();
    const resultados = this.pessoas.filter(p =>
      p.nome.toLowerCase().includes(termo) ||
      p.cpf.includes(termo) ||
      (p.id && String(p.id) === termo)
    );
    if (resultados.length > 0) {
      this.mensagem = `${resultados.length} pessoa(s) encontrada(s)`;
      this.pessoas = resultados;
    } else {
      this.mensagem = 'Nenhuma pessoa encontrada';
    }
  }

  // ✅ Popup com resultado
  onPesoIdeal() {
    if (!this.pessoa.altura || !this.pessoa.sexo) return;
    this.service.pesoIdeal({ sexo: this.pessoa.sexo, altura: this.pessoa.altura }).subscribe({
      next: (res) => {
        this.pesoIdealMsg = `Peso ideal: ${res.peso_ideal.toFixed(2)} kg`;
        this.showPesoIdeal = true;
      },
      error: () => this.mensagem = 'Erro ao calcular peso ideal'
    });
  }

  // 🔢 Formatar altura/peso sempre com 2 casas
  formatarAltura() {
    if (this.pessoa.altura) {
      this.pessoa.altura = parseFloat(this.pessoa.altura.toFixed(2));
    }
  }

  formatarPeso() {
    if (this.pessoa.peso) {
      this.pessoa.peso = parseFloat(this.pessoa.peso.toFixed(2));
    }
  }

  onLimpar() {
    this.pessoa = this.novaPessoa();
  }
}
