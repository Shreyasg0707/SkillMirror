import { Component, ViewChild, ElementRef, AfterViewInit, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';

import { tsParticles } from "@tsparticles/engine";
import { loadSlim } from "@tsparticles/slim";

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements AfterViewInit, OnInit {

  @ViewChild('infoSection') infoSection!: ElementRef;

  isDashboard = false; // ✅ control view

  constructor(private router: Router) {}

  ngOnInit() {
    // ✅ Detect route
    if (this.router.url === '/dashboard') {
      this.isDashboard = true;
    }
  }

  async ngAfterViewInit() {
    // ❌ DO NOT load particles on dashboard
    if (!this.isDashboard) {
      await this.loadParticles();
    }
  }

  scrollToInfo() {
    if (this.infoSection) {
      const yOffset = -100;
      const element = this.infoSection.nativeElement;
      const y = element.getBoundingClientRect().top + window.scrollY + yOffset;

      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  }

  async loadParticles() {
    await loadSlim(tsParticles);

    await tsParticles.load({
      id: "tsparticles",
      options: {
        fullScreen: { enable: false },

        background: {
          color: { value: "transparent" }
        },

        particles: {
          number: { value: 100 },
          color: { value: ["#00ffff", "#00c6ff", "#7b61ff"] },

          links: {
            enable: true,
            distance: 120,
            color: "#00f2fe",
            opacity: 0.6
          },

          move: {
            enable: true,
            speed: 1.5
          },

          size: {
            value: { min: 1, max: 3 }
          },

          opacity: {
            value: 0.8
          }
        },

        interactivity: {
          events: {
            onHover: { enable: true, mode: "grab" },
            onClick: { enable: true, mode: "push" }
          }
        }
      }
    });
  }
}