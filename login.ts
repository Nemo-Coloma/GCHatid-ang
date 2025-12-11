// src/app/login/login.component.ts

import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {
  email: string = '';
  password: string = '';
  isModalVisible: boolean = false;
  modalMessage: string = '';

  constructor(private router: Router) { }

  /**
   * Displays the custom error modal.
   * @param message The error message to display.
   */
  showConfirmBox(message: string): void {
    this.modalMessage = message;
    this.isModalVisible = true;
  }

  /**
   * Handles the login form submission.
   */
  onLoginSubmit(): void {
    // Basic validation based on the original HTML logic
    if (!this.email || !this.password) {
      this.showConfirmBox('Please enter both email and password.');
      return;
    }

    if (this.email.endsWith('@gordoncollege.edu.ph')) {
      // In a real app, you would call an authentication service here.
      this.router.navigate(['/options']);
    } else {
      this.showConfirmBox('Please use a Gordon College Domain Email ending in @gordoncollege.edu.ph');
    }
  }

  /**
   * Closes the custom error modal.
   */
  closeModal(): void {
    this.isModalVisible = false;
    this.modalMessage = '';
  }
}