import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './skills.component.html',
  styleUrl: './skills.component.scss'
})
export class SkillsComponent {
  frontendSkills = [
    { name: 'Angular / TypeScript', level: 90 },
    { name: 'React / Next.js', level: 85 },
    { name: 'HTML / CSS / SCSS', level: 95 },
    { name: 'Tailwind CSS', level: 80 }
  ];

  backendSkills = [
    { name: 'Node.js / Express', level: 85 },
    { name: 'Python / Django', level: 75 },
    { name: 'PostgreSQL / MongoDB', level: 80 },
    { name: 'RESTful APIs / GraphQL', level: 85 }
  ];

  mobileSkills = [
    { name: 'Flutter / Dart', level: 90 },
    { name: 'React Native', level: 70 },
    { name: 'iOS Design Guidelines', level: 75 },
    { name: 'Android Material Design', level: 80 }
  ];

  tools = ['Git', 'Docker', 'Figma', 'Jest / Cypress', 'Vite / Webpack', 'CI/CD Pipelines'];
}
