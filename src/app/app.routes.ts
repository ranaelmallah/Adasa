import { Routes } from '@angular/router';
import { Home } from './home/home';
import { AboutUs } from './about-us/about-us';
import { Blog } from './blog/blog';

export const routes: Routes = [
  { path :'home' , component:Home},
  {path:'about' , component:AboutUs},
  {path:'blog', component:Blog},
  {path:'**', redirectTo:'home',pathMatch:'full'}


];
