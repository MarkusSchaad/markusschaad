import { Component, signal } from '@angular/core';
import { Header } from "./layout/header/header.component";
import { Footer } from  "./layout/footer/footer";
import { Hero } from "./sections/hero/hero";
import { Testimonials } from "./sections/testimonials/testimonials";
import { Cv } from "./sections/cv/cv";
import { About } from './sections/about/about';

@Component({
  selector: 'app-root',
  imports: [Header, Footer, Hero, Testimonials, Cv, About],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  
}
