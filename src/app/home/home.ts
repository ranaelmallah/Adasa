import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Posts } from '../posts/posts.component';
import data from '../data.json';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, Posts],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  categories = data.categories;
  posts = data.posts;

  subscribe(event: Event): void {
    event.preventDefault();

    const form = event.target as HTMLFormElement;
    const emailInput = form.querySelector(
      'input[type="email"]',
    ) as HTMLInputElement;

    if (emailInput?.value) {
      alert('تم تسجيل بريدك بنجاح');
      form.reset();
    }
  }
}