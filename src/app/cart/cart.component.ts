import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartService } from '../services/cart.service';
import { Cart } from '../models/cart.model';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatIconModule],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.css'
})
export class CartComponent implements OnInit{
  
  cartItems:Array<Cart> = [];
  imageUrl:string = "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=400&q=80";

  constructor(private cartService:CartService) {}
  ngOnInit(): void {
    this.cartService.getCartItems().subscribe(cartItems => {
      this.cartItems = cartItems;
    });
  }

  decrementQuantity(item: Cart) {
    
    this.cartService.updateCartItemQuantity(item.productId, item.quantity - 1).subscribe(data => {
      console.log("Decrement quantity response:", data);
      item.quantity--;
    });
  }

  incrementQuantity(item: Cart) {
    
    this.cartService.updateCartItemQuantity(item.productId, item.quantity + 1).subscribe(data => {
      console.log("Increment quantity response:", data);
      item.quantity++;
    });
  }
}
