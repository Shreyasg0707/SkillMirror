import { Component } from '@angular/core';
import { RouterModule } from '@angular/router'; // ✅ REQUIRED
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterModule, // ✅ enables router-outlet
    CommonModule
  ],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'SkillMirror';
}