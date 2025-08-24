import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CategoryNode } from '../models/category.model';

@Injectable({
  providedIn: 'root'
})
export class CategoryService {
  
    constructor(private http: HttpClient) {}

    private categories: CategoryNode[] = [];

    getCategories(): Observable<CategoryNode[]> {
        return this.http.get<Array<CategoryNode>>("http://localhost:8090/categories");;
    }
}
