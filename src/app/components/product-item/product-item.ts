import { Component, input ,output,signal} from '@angular/core';
import { Product } from '../../models/product';
import { UpperCasePipe } from '@angular/common';
import { DatePipe } from '@angular/common';
import { JsonPipe } from '@angular/common';


@Component({
  selector: 'app-product-item',
  imports: [UpperCasePipe, DatePipe, JsonPipe],
  templateUrl: './product-item.html',
  styleUrl: './product-item.css',
})
export class ProductItem {
  product= input.required<Product>(); 


  // gere le cas ou le prix est undefined
  formatPrice (price: number | undefined ) : string{
    if( !price ){
      return  '' ;  
    }  
    return price + 'FCFA';
  }



  //output qui signal vers le parent qu'on a clique
  displayProductViewModal= output<Product>();


  // methode qui emet l'evenement
  onProductClick(){
    this.displayProductViewModal.emit(this.product());           
  }

}
