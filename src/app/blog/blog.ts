
import { Component } from '@angular/core';
import { Posts } from '../posts/posts.component';
import { Catigories } from '../catigories/catigories';
import data from '../data.json';

type PostLayout = 'grid' | 'list';

@Component({
  selector: 'app-blog',
  standalone: true,
  imports: [Posts, Catigories],
  templateUrl: './blog.html',
  styleUrl: './blog.css',
})
export class Blog {
  posts = data.posts;
  categories = data.categories;
  filteredPosts = this.posts;
  layout: PostLayout = 'grid';

  filterPosts(category: string): void {
    this.filteredPosts =
      category === 'all'
        ? this.posts
        : this.posts.filter(post => post.category === category);
  }

  changeLayout(layout: PostLayout): void {
    this.layout = layout;
  }
}
