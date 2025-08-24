import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { CategoryTreeComponent } from '../category-tree/category-tree.component';
import { CategoryService } from '../category-tree/category.service';
import { ProductsService } from '../products/products.service';
import { ProductsComponent } from '../products/products.component';
import { CategoryNode } from '../models/category.model';
import { Product } from '../models/product.model';
import { CardComponent } from '../card/card.component';
import { CartComponent } from '../cart/cart.component';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterOutlet, CategoryTreeComponent, ProductsComponent, CardComponent, CartComponent, CommonModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})

export class HomeComponent implements OnInit{
  title = 'ecommerce-app';
  categories: CategoryNode[] = [];
  products: Product[] = [];

  constructor(private categoryService:CategoryService, private productService:ProductsService, private router: Router) { }

  ngOnInit(): void {
      this.categoryService.getCategories().subscribe(categories => {
        this.categories = categories;
      },
      error => {
        console.error("Error fetching categories:", error);
      });
      this.productService.getProducts(-1).subscribe(products => {
        this.products = products;
      },
      error => {
        console.error("Error fetching products:", error);
      })
  }

  filterProducts(category: CategoryNode):void {
    console.log("Filtering products for category:", category);
    this.productService.getProducts(category.category.id).subscribe(products => {
      this.products = products;
    },
    error => {
      console.error("Error fetching products:", error);
    });
  }

  openCart():void {
    console.log("Routing to Cart now");
    this.router.navigate(['/cart']);
  }
  
  goToHome() {
    console.log("Routing to Home now");
    this.router.navigate(['/']);
  }
}
