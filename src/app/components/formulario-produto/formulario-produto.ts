import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Produto {
  nome: string;
  preco: number;
}

@Component({
  selector: 'app-formulario-produto',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './formulario-produto.html',
  styleUrl: './formulario-produto.css'
})
export class FormularioProduto {
  nomeProduto: string = '';
  precoProduto: number = 0;
  
  produtos: Produto[] = [];

  salvar(): void {
    if (this.nomeProduto) {
      this.produtos.push({
        nome: this.nomeProduto,
        preco: this.precoProduto
      });
      
      // Limpa os campos após salvar
      this.nomeProduto = '';
      this.precoProduto = 0;
    }
  }
}
