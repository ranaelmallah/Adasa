import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-footer',
  imports: [RouterLink],
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class Footer {
subscribe(event: Event): void {
  event.preventDefault();
  const form = event.target as HTMLFormElement;
  const emailInput = form.querySelector('input[type="email"]') as HTMLInputElement;

  if (emailInput && emailInput.value) {
    alert('تم تسجيل بريدك بنجاح');
    form.reset();
  }
}
}
