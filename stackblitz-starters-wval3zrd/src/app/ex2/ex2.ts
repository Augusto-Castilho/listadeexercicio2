import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-ex2',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './ex2.html',
  styleUrl: './ex2.css',
})
export class Ex2 {
  nomeProduto: string = '';
  precoProduto: number | null = null;

  lista: { nome: string; preco: number }[] = [];
  total: number = 0;

  adicionarProduto() {
    const nome = this.nomeProduto.trim();
    const preco = Number(this.precoProduto);

    if (nome && !isNaN(preco) && preco >= 0) {
      this.lista.push({ nome, preco });
      this.atualizarTotal();
      this.nomeProduto = '';
      this.precoProduto = null;
    }
  }

  removerProduto(index: number) {
    this.lista.splice(index, 1);
    this.atualizarTotal();
  }

  atualizarTotal() {
    this.total = this.lista.reduce((acc, item) => acc + item.preco, 0);
  }
}
