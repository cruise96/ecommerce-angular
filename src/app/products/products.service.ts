import { Injectable } from '@angular/core';
import { Product } from '../models/product.model';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductsService {
    constructor(private http: HttpClient) {}

    getProducts(categoryId:number): Observable<Array<Product>> {
        let category = categoryId==-1 ? "" : `?categoryId=${categoryId.toString()}`;
        return this.http.get<Array<Product>>("http://localhost:8090/products" + category);
    }
}