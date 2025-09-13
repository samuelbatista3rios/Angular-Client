export interface Pessoa {
  id?: number;
  nome: string;
  data_nascimento: string;    // "YYYY-MM-DD"
  cpf: string;          // "999.999.999-99"
  sexo: 'M' | 'F';
  altura: number;       // em metros (ex: 1.75)
  peso?: number;        // opcional
}
