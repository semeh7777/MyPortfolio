import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './experience.component.html',
  styleUrl: './experience.component.scss'
})
export class ExperienceComponent {
  experiences = [
    {
      role: 'Full Stack Developer',
      company: 'Tech Innovators Inc.',
      period: '2024 - Present',
      description: 'Leading a team of 5 developers to build scalable microservices. Migrated legacy applications to Angular and Node.js, improving performance by 40%.',
      icon: 'work'
    },
    {
      role: 'Mobile Developer',
      company: 'AppWorks Studio',
      period: '2022 - 2024',
      description: 'Developed and published 3 cross-platform mobile applications using Flutter. Implemented complex animations and real-time features using Firebase.',
      icon: 'smartphone'
    },
    {
      role: 'Web Developer',
      company: 'Creative Web Agency',
      period: '2022 - 2024',
      description: 'Translated UI/UX design wireframes into high-quality code. Built reusable components and libraries for future use. Optimized applications for maximum speed.',
      icon: 'web'
    },
    {
      role: 'developpement des systemes informatiques',
      company: 'ISET Du Kef',
      period: '2022 - 2024',
      description: 'Graduated with honors. Specialized in application development and web development.',
      icon: 'school'
    }
  ];
}
