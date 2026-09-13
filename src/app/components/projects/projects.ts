import { Component } from '@angular/core';
import { ProjectTemp } from './project-temp/project-temp';
import { template, init_value } from './project-temp/interface';
const icons = {
  angular: 'icons/angular.svg',
  bootstrap: 'icons/bootstrap.png',
  css3: 'icons/css3.png',
  git: 'icons/git.png',
  github: 'icons/github.svg',
  html5: 'icons/html5.webp',
  javascript: 'icons/js.svg',
  mongodb: 'icons/mongodb.svg',
  nodejs: 'icons/nodejs-icon.svg',
  primeng: 'icons/primeng.png',
  tailwind: 'icons/tailwind.svg',
  typescript: 'icons/typescript.svg',
  vercel: 'icons/vercel-dark.svg',
  claude: 'icons/claude.svg',
};
@Component({
  selector: 'app-projects',
  imports: [ProjectTemp],
  templateUrl: './projects.html',
  styleUrl: './projects.css',
})
export class Projects {
  projects: template[] = [
        {
      title: 'Medical Pulse',
      description:
        'A healthcare web application connecting patients with doctors and laboratories, featuring medical service booking, dashboards, authentication, and AI-powered laboratory report analysis.',
      image: './MedicalPulse.png',
      code: 'https://github.com/Mostafa-Elabsawy/MedicalPulse',
      link: 'https://medical-pulse.vercel.app/home',
      tools: [
        icons.html5,
        icons.css3,
        icons.angular,
        icons.primeng,
        icons.tailwind,
        icons.typescript,
        icons.git,
      ],
    },
    {
      title: 'Trendora',
      description:
        'A full-stack e-commerce platform with product browsing, search, filtering, cart, wishlist, checkout, orders, user accounts, and an admin dashboard for store management.',
      image: './Trendora.png',
      code: 'https://github.com/Mostafa-Elabsawy/E-commerce_Trendora',
      link: 'https://e-commerce-trendora.vercel.app',
      tools: [
        icons.html5,
        icons.css3,
        icons.tailwind,
        icons.angular,
        icons.typescript,
        icons.git,
      ],
    },
    {
  title: 'My Portfolio',
  description:
    'A personal portfolio website showcasing my projects, skills, experience, and web development journey with a modern, responsive design.',
  image: './MyPortfolio.png',
  code: 'https://github.com/Mostafa-Elabsawy/Portfolio',
  link: 'https://mostafa-elabsawy.vercel.app/education',
  tools: [
    icons.html5,
    icons.css3,
    icons.angular,
    icons.typescript,
    icons.tailwind,
    icons.primeng,
    icons.git
  ],
},
    {
      title: 'ATM ',
      description:
        'A simple ATM simulation that allows users to check their balance, withdraw and deposit money, and perform basic banking operations through an interactive interface.',
      image: './ATM.png',
      code: 'https://github.com/Mostafa-Elabsawy/ATM',
      link: 'https://atm-two.vercel.app/',
      tools: [icons.html5, icons.css3, icons.javascript],
    },
    {
      title: 'Pizza Resturant',
      description:
        'A responsive business landing page designed to present offerings, attract users, and provide clear call-to-action sections.',
      image: './Pizza.png',
      code: '',
      link: 'https://pizza-resturant-silk.vercel.app',
      tools: [
        icons.claude,
        icons.html5,
        icons.css3,
        icons.javascript,
      ],
    },
    {
      title: 'Marketing',
      description:
        'A responsive personal portfolio showcasing my projects, skills, and experience with a clean, modern, mobile-friendly design.',
      image: './Nova.png',
      code: '',
      link: 'https://nova-gray-nine.vercel.app',
      tools: [
        icons.claude,
        icons.html5,
        icons.css3,
        icons.javascript,
      ],
    },
      ]
}