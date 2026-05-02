import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Location } from '@angular/common';

@Component({
  selector: 'app-erro404',
  imports: [],
  templateUrl: './erro404.component.html',
  styleUrl: './erro404.component.scss',
})
export class Erro404Component {
  constructor(
    private router: Router,
    private location: Location
  ) {}

  goToLogin() {
    this.router.navigate(['/auth/login']);
  }

  toGoBack() {
    this.location.back()
  }
}
