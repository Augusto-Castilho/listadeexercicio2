import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-ex1',
  imports: [FormsModule, CommonModule],
  standalone: true,
  templateUrl: './ex1.html',
  styleUrl: './ex1.css',
})
export class Ex1 {
  numero: number | null = null;
  numeros: number[] = [];
  soma: number = 0;
  media: number = 0;

  adicionarNumero() {
    const n = Number(this.numero);
    if (!isNaN(n)) {
      this.numeros.push(n);
      this.atualizarCalculos();
      this.numero = null; // Limpa o input
    }
  }

  removerNumero(index: number) {
    this.numeros.splice(index, 1);
    this.atualizarCalculos();
  }

  atualizarCalculos() {
    const total = this.numeros.reduce((acc, curr) => acc + curr, 0);
    this.soma = total;
    this.media = this.numeros.length > 0 ? total / this.numeros.length : 0;
  }
}
