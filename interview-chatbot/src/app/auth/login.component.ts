import { Component, AfterViewInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

declare var lottie: any;

@Component({
  standalone: true,
  selector: 'app-login',
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./auth.css']
})
export class LoginComponent implements AfterViewInit {

  email = '';
  password = '';

  constructor(private http: HttpClient, private router: Router) {}

  ngAfterViewInit() {
    lottie.loadAnimation({
      container: document.getElementById('loginAnimation'),
      renderer: 'svg',
      loop: true,
      autoplay: true,
      path: 'https://assets2.lottiefiles.com/packages/lf20_jcikwtux.json'
    });
  }

  login() {

    // ✅ Validation
    if (!this.email || !this.password) {
      alert('All fields are required');
      return;
    }

    console.log("📤 Login Request:", {
      email: this.email,
      password: this.password
    });

    this.http.post('http://localhost:3000/login', {
      email: this.email,
      password: this.password
    }).subscribe({
      next: (res: any) => {
        console.log("✅ Login Success:", res);

        alert('Login successful');

        // ✅ Navigate after success
        this.router.navigate(['/dashboard']);
      },
      error: (err) => {
        console.error("❌ Login Error:", err);

        // ✅ Show real backend error
        alert(err.error || 'Invalid credentials');
      }
    });
  }
}