import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Product } from '../models/product.model';
import { CardComponent } from '../card/card.component';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CardComponent, CommonModule],
  templateUrl: './products.component.html',
  styleUrl: './products.component.css'
})
export class ProductsComponent implements OnInit {
  
  @Input() products: Product[] = [];
  constructor() {}

  ngOnInit(): void {
      console.log("Inside Products");
  }
  get availableProducts(): Product[] {
    return this.products.filter(product => product.quantity > 0);
  }
}
