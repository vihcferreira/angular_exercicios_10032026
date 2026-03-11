import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './components/header/header';
import { Footer } from './components/footer/footer';
import { Home } from './components/home/home';
import { CardProduto } from './components/card-produto/card-produto';
import { FormularioProduto } from './components/formulario-produto/formulario-produto';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Footer, Home, CardProduto, FormularioProduto],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  tratarCompra(nomeProduto: string){
    alert(`Obrigado por comprar: ${nomeProduto}`);
  }
}
