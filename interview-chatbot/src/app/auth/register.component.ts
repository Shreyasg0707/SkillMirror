import { Component, AfterViewInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

declare var lottie: any;

@Component({
  standalone: true,
  selector: 'app-register',
  imports: [CommonModule, FormsModule],
  templateUrl: './register.component.html',
  styleUrls: ['./auth.css']
})
export class RegisterComponent implements AfterViewInit {

  name = '';
  email = '';
  password = '';

  constructor(private http: HttpClient, private router: Router) {}

  ngAfterViewInit() {
    lottie.loadAnimation({
      container: document.getElementById('registerAnimation'),
      renderer: 'svg',
      loop: true,
      autoplay: true,
      path: 'https://assets10.lottiefiles.com/packages/lf20_gjmecwii.json'
    });
  }

  register() {

    // ✅ Prevent empty submit
    if (!this.name || !this.email || !this.password) {
      alert('All fields are required');
      return;
    }

    console.log("📤 Sending:", {
      name: this.name,
      email: this.email,
      password: this.password
    });

    this.http.post('http://localhost:3000/register', {
      name: this.name,
      email: this.email,
      password: this.password
    }).subscribe({
      next: () => {
        alert('✅ Registered successfully');
        this.router.navigate(['/login']);
      },
      error: (err) => {
        console.error("❌ Error:", err);

        // ✅ Show real backend message
        alert(err.error || 'Registration failed');
      }
    });
  }
}