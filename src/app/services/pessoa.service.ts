import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Pessoa } from '../models/pessoa';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class PessoaService {
  private http = inject(HttpClient);
  private baseUrl = '/api/pessoas';

  incluir(p: Pessoa): Observable<Pessoa> {
    return this.http.post<Pessoa>(`${this.baseUrl}/incluir/`, p);
  }

  listar(): Observable<Pessoa[]> {
    return this.http.get<Pessoa[]>(`${this.baseUrl}/`);
  }

  alterar(p: Pessoa): Observable<Pessoa> {
    return this.http.put<Pessoa>(`${this.baseUrl}/alterar/`, p);
  }

  excluir(id: number): Observable<{ deleted: boolean }> {
    return this.http.delete<{ deleted: boolean }>(`${this.baseUrl}/excluir/${id}/`);
  }

  pesquisar(id: number): Observable<Pessoa> {
    return this.http.get<Pessoa>(`${this.baseUrl}/pesquisar/${id}/`);
  }

  pesoIdeal(p: Pick<Pessoa, 'sexo' | 'altura'>): Observable<{ peso_ideal: number }> {
    return this.http.post<{ peso_ideal: number }>(`${this.baseUrl}/peso-ideal/`, p);
  }
}
