import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

interface SocialLink {
  platform: string;
  icon: string;
  url: string;
}

interface TeamMember {
  name: string;
  role: string;
  image: string;
  socialLinks: SocialLink[];
}

@Component({
  selector: 'app-about-us',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './about-us.html',
  styleUrl: './about-us.css',
})
export class AboutUs {
  teamMembers: TeamMember[] = [
    {
      name: 'سالم أحمد',
      role: 'مصور محترف',
      image: 'https://randomuser.me/api/portraits/men/32.jpg',
      socialLinks: [
        { platform: 'X', icon: 'bi-twitter-x', url: '#' },
        { platform: 'GitHub', icon: 'bi-github', url: '#' },
        { platform: 'LinkedIn', icon: 'bi-linkedin', url: '#' },
      ],
    },
    {
      name: 'محمد علي',
      role: 'مصور بورتريه',
      image: 'https://randomuser.me/api/portraits/men/75.jpg',
      socialLinks: [
        { platform: 'X', icon: 'bi-twitter-x', url: '#' },
        { platform: 'GitHub', icon: 'bi-github', url: '#' },
        { platform: 'LinkedIn', icon: 'bi-linkedin', url: '#' },
      ],
    },
    {
      name: 'إبراهيم حسن',
      role: 'مصور طبيعة',
      image: 'https://randomuser.me/api/portraits/men/46.jpg',
      socialLinks: [
        { platform: 'X', icon: 'bi-twitter-x', url: '#' },
        { platform: 'GitHub', icon: 'bi-github', url: '#' },
        { platform: 'LinkedIn', icon: 'bi-linkedin', url: '#' },
      ],
    },
    {
      name: 'داود خالد',
      role: 'مدرب تصوير',
      image: 'https://randomuser.me/api/portraits/men/52.jpg',
      socialLinks: [
        { platform: 'X', icon: 'bi-twitter-x', url: '#' },
        { platform: 'GitHub', icon: 'bi-github', url: '#' },
        { platform: 'LinkedIn', icon: 'bi-linkedin', url: '#' },
      ],
    },
    {
      name: 'ليث محمود',
      role: 'فنان بصري',
      image: 'https://randomuser.me/api/portraits/men/68.jpg',
      socialLinks: [
        { platform: 'X', icon: 'bi-twitter-x', url: '#' },
        { platform: 'GitHub', icon: 'bi-github', url: '#' },
        { platform: 'LinkedIn', icon: 'bi-linkedin', url: '#' },
      ],
    },
    {
      name: 'جمال عبدالله',
      role: 'مصور ومراجع تقني',
      image: 'https://randomuser.me/api/portraits/men/22.jpg',
      socialLinks: [
        { platform: 'X', icon: 'bi-twitter-x', url: '#' },
        { platform: 'GitHub', icon: 'bi-github', url: '#' },
        { platform: 'LinkedIn', icon: 'bi-linkedin', url: '#' },
      ],
    },
    {
      name: 'خالد الفيصل',
      role: 'مصور فلكي',
      image: 'https://randomuser.me/api/portraits/men/81.jpg',
      socialLinks: [
        { platform: 'X', icon: 'bi-twitter-x', url: '#' },
        { platform: 'GitHub', icon: 'bi-github', url: '#' },
        { platform: 'LinkedIn', icon: 'bi-linkedin', url: '#' },
      ],
    },
    {
      name: 'نادر سعيد',
      role: 'مصور شوارع',
      image: 'https://randomuser.me/api/portraits/men/15.jpg',
      socialLinks: [
        { platform: 'X', icon: 'bi-twitter-x', url: '#' },
        { platform: 'GitHub', icon: 'bi-github', url: '#' },
        { platform: 'LinkedIn', icon: 'bi-linkedin', url: '#' },
      ],
    },
    {
      name: 'هاني الشمري',
      role: 'مصور طعام',
      image: 'https://randomuser.me/api/portraits/men/91.jpg',
      socialLinks: [
        { platform: 'X', icon: 'bi-twitter-x', url: '#' },
        { platform: 'GitHub', icon: 'bi-github', url: '#' },
        { platform: 'LinkedIn', icon: 'bi-linkedin', url: '#' },
      ],
    },
  ];
}