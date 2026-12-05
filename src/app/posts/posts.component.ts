import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { RouterLink } from '@angular/router';

interface PostAuthor {
  name: string;
  avatar: string;
  role?: string;
}

interface Post {
  id: number;
  title: string;
  category: string;
  image: string;
  excerpt: string;
  readTime: string;
  featured: boolean;
  author: PostAuthor;
}

@Component({
  selector: 'app-posts',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './posts.component.html',
  styleUrl: './posts.component.css',
})
export class Posts implements OnChanges {
  @Input() posts: Post[] = [];
  @Input() layout: 'grid' | 'list'  = 'grid';
  @Input() showPagination = true;
  @Input() pageSize = 6;
  @Input() featuredOnly = false;

  currentPage = 1;

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['posts'] || changes['featuredOnly'] || changes['pageSize']) {
      this.currentPage = 1;
    }
  }

  get filteredPosts(): Post[] {
    return this.featuredOnly
      ? this.posts.filter(post => post.featured)
      : this.posts;
  }

  get totalPages(): number {
    return Math.ceil(this.filteredPosts.length / this.pageSize);
  }

  get displayedPosts(): Post[] {
    const startIndex = (this.currentPage - 1) * this.pageSize;

    return this.filteredPosts.slice(startIndex, startIndex + this.pageSize);
  }

  get pageNumbers(): number[] {
    return Array.from(
      { length: this.totalPages },
      (_, index) => index + 1
    );
  }

  goToPage(page: number): void {
    if (page < 1 || page > this.totalPages) return;

    this.currentPage = page;
  }
}