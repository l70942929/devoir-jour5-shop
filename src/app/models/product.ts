export interface Product {
    id: number;
    name: string;
    description: string;
    soldPrice: number;
    regularPrice:number;
    imageUrl: string;
    createdAt: Date;
    updatedAt?: Date;     //le ?= optionnel ie facultative
    categories: string[]; //tableau de strings
     

   
    
}


