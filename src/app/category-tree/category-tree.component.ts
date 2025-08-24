import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CategoryNode } from '../models/category.model';

@Component({
  selector: 'app-category-tree',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './category-tree.component.html',
  styleUrl: './category-tree.component.css'
})
export class CategoryTreeComponent implements OnInit {

  @Input() categoryTree: CategoryNode[] = [];
  @Output() categorySelected = new EventEmitter<CategoryNode>();

  constructor() {
  }

  ngOnInit(): void {
    console.log("Inside CategoryTree");
  }

  onCategorySelected(category: CategoryNode):void {
    this.categorySelected.emit(category);
  }
}
