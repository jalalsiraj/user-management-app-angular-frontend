import { Component } from '@angular/core';
import { MatButton, MatButtonModule } from '@angular/material/button';
import { MatCard } from '@angular/material/card';
import { FlexLayoutModule } from 'ngx-flexible-layout';
import { MatFabButton } from "../../../../node_modules/@angular/material/button/index";
import { MatIcon } from '@angular/material/icon';
import { Router } from '@angular/router';


@Component({
  selector: 'app-home',
  imports: [
    MatCard,
    FlexLayoutModule,
    // MatFabButton,
    MatIcon,
    MatButtonModule
  ],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class Home {
  constructor(private router: Router) { }
  navigateToLogin(role: string) {
    if (localStorage.getItem('token')) {
      const id = localStorage.getItem('userId');
      const _role = localStorage.getItem('role');
      this.router.navigate([`/dashboard/${id}`], { queryParams: { _role } })
    }
    this.router.navigate(['/auth/login'], { queryParams: { role } })
  }
}
