import { Component, output, signal } from '@angular/core';
import { Product } from '../../models/product';
import { ProductItem } from '../product-item/product-item';
import { ModalProductView } from '../modal-product-view/modal-product-view';


@Component({
  selector: 'app-product-list',
  imports: [ ProductItem, ModalProductView],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css',
})
export class ProductList {
  products= signal<Product[]>([
    { 
      id: 1, 
      name: 'Robe traditionnelle', 
      description: 'Tissée à la main, motifs Bamileké',
      soldPrice: 22000,
      regularPrice: 28000,
      imageUrl: '/assets/images/products/ROBE.jpg' ,
      createdAt: new Date('2026-01-15'),
      categories: ['vetement' , 'femme' , 'traditionnel']
    },

    { 
      id: 2, 
      name: 'Sac en raphia',
      description: 'Tressée en fibre de raphia original',
      soldPrice: 12000,
      regularPrice: 18000,
      imageUrl: '/assets/images/products/SAC RAPHIA.jpg', 
      createdAt: new Date('2026-02-10'),
      categories: ['accessoires' , 'artisanat']
    },

    { 
      id: 3, 
      name: 'Sandales en cuir',
      description: 'Sandales artisanales en cuir veritable', 
      soldPrice: 18000,
      regularPrice: 24000,
      imageUrl: '/assets/images/products/SANDALE EN CUIRE.jpg',
      createdAt: new Date('2026-02-19'),
      categories: ['chaussures' , 'mixtes' , 'cuir'] 
    
    },

    { 
      id: 4, 
      name: 'Boubou homme',
      description: 'Tenue traditionnelle élégante en coton, broderies soignées',
      soldPrice: 35000,
      regularPrice: 41000,
      imageUrl: '/assets/images/products/boubou-homme.jpg', 
      createdAt: new Date('2026-01-20'),
      categories: ['vetement' , 'homme' , 'traditionnel']
    },
    
    { 
      id: 5, 
      name: 'Bijou perlé', 
      description: 'Collier confectionner à la main avec les perles artisanales aux motifs Bamiléké',
      soldPrice: 8500,
      regularPrice: 14500,
      imageUrl: '/assets/images/products/bijoux-perle.jpg', 
      createdAt: new Date('2026-01-15'),
      categories: ['accessoires' , 'femme' , 'bijoux']
    },

    { 
      id: 6, 
      name: 'Tissu pagne',  
      description: 'Etoffe en coton de haute qualité aux couleurs éclatantes et motifs traditionnels',
      soldPrice: 15000,
      regularPrice: 21000,
      imageUrl: '/assets/images/products/tissu-pagne.jpg', 
      createdAt: new Date('2026-02-01'),
      categories: ['tissu' , 'mixte' , 'traditionnel']
    },

    { 
      id: 7, 
      name: 'Chapeau Bamiléké', 
      description: 'Coiffe traditionnelle tressée à la main avec motifs Bamiléké authentiques',
      soldPrice: 22000,
      regularPrice: 28000,
      imageUrl: '/assets/images/products/chapeau.jpg' ,
      createdAt: new Date('2026-02-05'),
      categories: ['accessoire' , 'mixte' , 'traditionnel']
    },

    { 
      id: 8, 
      name: 'Collier en bois',
      description: 'Bijou artisanal sculpte en bois naturel avec details faits à la main',
      soldPrice: 9500,
      regularPrice: 15500,
      imageUrl: '/assets/images/products/colier.jpg' ,
      createdAt: new Date('2026-02-12'),
      categories: ['accessoire' , 'femme' , 'bijoux'] 
    },
  ]);

 


  //etat du modal
  isDisplayModal=signal(false);
  modalProduct=signal<Product | undefined>(undefined)


  //methode appelle quand un produit est cliquee
  onDisplayProductViewModal(product: Product){
    this.modalProduct.set(product);
    this.isDisplayModal.set(true);
  }

  // output pour notifier le parent (Container) qu'un favoris a ete ajoute
  favoriteAdded = output<Product>();


  //methode appele quand le modal demande a etre fermer
  onCloseModal(){
    this.isDisplayModal.set(false)
    this.modalProduct.set(undefined)
  }

  //Methode  appelevquand le modal ajoute aux favoris
  onFavoriteAdded( product: Product){
    console.log('Favori ajoute :' , product.name);
    this.favoriteAdded.emit(product);
  }

 
}
export function formatPrice (price : number) :string{
    return price + ' FCFA '
  }
