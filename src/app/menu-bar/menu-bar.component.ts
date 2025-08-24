import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Router } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';


@Component({
  selector: 'app-menu-bar',
  standalone: true,
  imports: [MatToolbarModule, MatIconModule, MatButtonModule, RouterOutlet],
  templateUrl: './menu-bar.component.html',
  styleUrl: './menu-bar.component.css'
})

export class MenuBarComponent {

  constructor(private router: Router) {}
  
  openCart() {
    console.log("Routing to Cart now");
    this.router.navigate(['/cart']);
  }
  goToHome() {
    console.log("Routing to Home now");
    this.router.navigate(['/']);
  }
}
