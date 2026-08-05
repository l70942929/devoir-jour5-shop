import { Component, input } from '@angular/core';

@Component({
  selector: 'app-header',
  imports: [],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  isMenuOpen=false;
  toggleMenu(){
    this.isMenuOpen= !this.isMenuOpen
  }

  closeMenu() {
    this.isMenuOpen = false; //permet lorsquon clique sur un lien sa le reste disparait
}

  favoritesCount = input<number>();

  goToFavorites(){
    // placeholder: add navigation to favorites page if needed
    this.closeMenu();
  }
}
