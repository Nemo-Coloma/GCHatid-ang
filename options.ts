// src/app/options/options.component.ts

import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-options',
  templateUrl: './options.component.html',
  styleUrls: ['./options.component.scss']
})
export class OptionsComponent {
  
  constructor(private router: Router) { }

  navigateTo(path: string): void {
    // Navigate using the Angular Router
    this.router.navigate([`/${path}`]); 
    // You could also use routerLink in the HTML for simple navigation
  }
}