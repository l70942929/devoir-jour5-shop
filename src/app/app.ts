import { Component, computed, signal } from '@angular/core';
import { Header } from './components/header/header';
import { Container} from './components/container/container';
import { Footer} from './components/footer/footer';
import { Product } from './models/product';

@Component({
  selector: 'app-root',
  imports: [Header , Container , Footer],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('shop-app');

  favorites = signal<Product[]>([]);
  favoritesCount = computed(() => this.favorites().length);

  onFavoriteAdded(product: Product){
    if (!this.favorites().some(f => f.id === product.id)) {
      this.favorites.update(list => [...list, product]);
    } else {
      console.log('Produit déjà en favoris :', product.name);
    }
  }

  formatPrice(price: number | undefined): string {
    return price ? `${price} FCFA` : '';
  }
}
