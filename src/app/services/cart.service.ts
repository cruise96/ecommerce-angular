import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Cart } from '../models/cart.model';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  
    constructor(private http: HttpClient) {}

    getCartItems(userId=1): Observable<Cart[]> {
        return this.http.get<Array<Cart>>(`http://localhost:8090/cart?userId=${userId}`);
    }

    addProductToCart(productId: Number): Observable<string> {
        return this.http.post(`http://localhost:8090/cart/add?productId=${productId}`, {}, { responseType: 'text' });
    }

    updateCartItemQuantity(productId: number, quantity: number): Observable<string> {
        return this.http.put(`http://localhost:8090/cart/update?productId=${productId}&quantity=${quantity}`, {}, { responseType: 'text' });
    }
}
