import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-ex3',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './ex3.html',
  styleUrl: './ex3.css',
})
export class Ex3 {
  nome: string = '';
  nomes: string[] = [];

  adicionarNome() {
    const nomeLimpo = this.nome.trim();
    if (nomeLimpo) {
      this.nomes.push(nomeLimpo);
      this.nome = '';
    }
  }

  removerNome(index: number) {
    this.nomes.splice(index, 1);
  }
}
