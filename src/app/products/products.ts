import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './products.html',
  styleUrl: './products.css'
})
export class Products {

  selectedCategory = 'All';
  showCart = false;
  showCheckout = false;

  products = [
    {
      name: 'Banana Bread',
      price: 134,
      available: true,
      category: 'Breads',
      image: 'https://tse3.mm.bing.net/th/id/OIP.JnSG7aGGyv5dHHfYkyVoDgHaLH?pid=Api'
    },
    {
      name: 'Pure Coffee',
      price: 500,
      available: true,
      category: 'drinks',
      image: 'https://www.mrduesseldorf.de/wp-content/uploads/2019/05/pure-coffeefd.jpg'
    },
    {
      name: 'Iced Americano',
      price: 350,
      available: true,
      category: 'drinks',
      image: 'https://www.acouplecooks.com/wp-content/uploads/2022/01/Iced-Americano-008.jpg'
    },
    {
      name: 'Spanish Latte',
      price: 240,
      available: false,
      category: 'drinks',
      image: 'https://www.mygingergarlickitchen.com/wp-content/rich-markup-images/1x1/1x1-iced-spanish-latte.jpg'
    },
    {
      name: 'Mocha Coffee',
      price: 125,
      available: true,
      category: 'drinks',
      image: 'https://i.pinimg.com/originals/47/38/14/4738143182660c45df304530d932776d.jpg'
    }
  ];

  cart: any[] = [];
  totalPrice = 0;

  addToCart(product: any) {
    this.cart.push(product);
    this.totalPrice += product.price;
  }

  removeFromCart(index: number) {
    this.totalPrice -= this.cart[index].price;
    this.cart.splice(index, 1);
  }

  checkout() {
    this.showCheckout = true;
  }

  confirmCheckout() {
    alert('Order placed successfully!');
    this.cart = [];
    this.totalPrice = 0;
    this.showCheckout = false;
    this.showCart = false;
  }

}
