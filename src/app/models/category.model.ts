export interface Category {
  id: number;
  name: string;
  parentId: number | null;
}

export interface CategoryNode {
  category: Category;
  childCategories: CategoryNode[];
}