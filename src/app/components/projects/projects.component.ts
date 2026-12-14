import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss'
})
export class ProjectsComponent {
  projects = [
    {
      title: 'E-Commerce Platform',
      description: 'A full-stack e-commerce solution with modern UI, real-time inventory management, and secure payment processing.',
      image: 'ecommerce',
      tags: ['Angular 17', 'Node.js', 'MongoDB', 'Stripe'],
      github: '#',
      live: '#'
    },
    {
      title: 'Camping Community App',
      description: 'A cross-platform mobile application for outdoor enthusiasts to discover camping sites, plan trips, and connect.',
      image: 'camping',
      tags: ['Flutter', 'Dart', 'Firebase', 'Google Maps API'],
      github: '#',
      live: '#'
    },
    {
      title: 'AI Task Manager',
      description: 'Smart productivity tool that uses AI to prioritize tasks, schedule meetings, and generate daily summaries.',
      image: 'task',
      tags: ['React', 'Next.js', 'Tailwind', 'OpenAI API'],
      github: '#',
      live: '#'
    },
    {
      title: 'Real Estate Dashboard',
      description: 'Interactive dashboard for real estate agents to track listings, client interactions, and market trends.',
      image: 'dashboard',
      tags: ['Vue.js', 'Express', 'PostgreSQL', 'Chart.js'],
      github: '#',
      live: '#'
    }
  ];
}
