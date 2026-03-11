import { Component, input, output, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-card-produto',
  imports: [CommonModule],
  templateUrl: './card-produto.html',
  styleUrl: './card-produto.css',
})
export class CardProduto implements OnInit {
  nome = input.required<string>();
  preco = input<number>(0);
  disponivel = input<boolean>(true);

  aoComprar = output<string>();

  ngOnInit(): void {
    console.log(`Produto ${this.nome} carregado com sucesso`);
  }

  comprar(): void {
    this.aoComprar.emit(this.nome());
  }
}
