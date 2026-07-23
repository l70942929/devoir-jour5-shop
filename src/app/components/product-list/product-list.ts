import { Component } from '@angular/core';
import { ProductItem } from '../product-item/product-item';
import { Product } from '../../models/product';

@Component({
  selector: 'app-product-list',
  imports: [ ProductItem],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css',
})
export class ProductList {
  products: Product[] = [
    { id: 1, name: 'Robe traditionnelle', price: 25000,
      image: '/assets/images/products/product-1.jpg' },
    { id: 2, name: 'Sac en raphia', price: 12000,
      image: '/assets/images/products/product-2.jpg' },
    { id: 3, name: 'Sandales en cuir', price: 18000,
      image: '/assets/images/products/product-3.jpg' },
    { id: 4, name: 'Boubou homme', price: 35000,
      image: '/assets/images/products/product-4.jpg' },
    { id: 5, name: 'Bijou perlé', price: 8500,
      image: '/assets/images/products/product-5.jpg' },
    { id: 6, name: 'Tissu pagne', price: 15000,
      image: '/assets/images/products/product-6.jpg' },
    { id: 7, name: 'Chapeau Bamiléké', price: 22000,
      image: '/assets/images/products/product-7.jpg' },
    { id: 8, name: 'Collier en bois', price: 9500,
      image: '/assets/images/products/product-8.jpg' },
  ];
}
