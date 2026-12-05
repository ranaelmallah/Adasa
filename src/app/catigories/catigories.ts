import { Component, EventEmitter, Input, Output } from '@angular/core';

interface Category {
  name: string;
  count: number;
  color: string;
}

@Component({
  selector: 'app-category',
  standalone: true,
  templateUrl: './catigories.html',
  styleUrl: './catigories.css',
})
export class Catigories {
  @Input() categories: Category[] = [];
  @Output() categorySelected = new EventEmitter<string>();

  selectedCategory = 'all';
  selectCategory(category: string): void {
    this.selectedCategory = category;
    this.categorySelected.emit(category);
  }
}