import { Routes } from '@angular/router';
import { LoginComponent } from './auth/login.component';
import { RegisterComponent } from './auth/register.component';

export const routes: Routes = [

  // 🌐 LANDING PAGE
  {
    path: '',
    loadComponent: () =>
      import('./home/home.component').then(m => m.HomeComponent)
  },

  // 🆕 DASHBOARD (2nd screenshot UI)
  {
    path: 'dashboard',
    loadComponent: () =>
      import('./home/home.component').then(m => m.HomeComponent)
  },

  // 🔐 AUTH
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },

  // 🤖 CHATBOT
  {
    path: 'chatbot',
    loadComponent: () =>
      import('./chatbot/chatbot.component').then(m => m.ChatbotComponent)
  },

  // 🧠 QUIZ
  {
    path: 'quiz',
    loadComponent: () =>
      import('./quiz/quiz').then(m => m.Quiz)
  },

  // ❌ fallback
  {
    path: '**',
    redirectTo: ''
  }
];