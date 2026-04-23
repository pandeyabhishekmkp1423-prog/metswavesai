/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { 
  Cpu, 
  Palette, 
  Video, 
  Layout, 
  Code, 
  BarChart, 
  CheckCircle, 
  Users, 
  Trophy, 
  BookOpen,
  Mail,
  Phone,
  MapPin,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Clock,
  Calendar
} from 'lucide-react';

export const COURSES = [
  {
    id: 'ai-ml',
    title: 'AI & Machine Learning',
    description: 'Master the future with deep learning, neural networks, and Python based predictive models.',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800',
    icon: <Cpu className="w-6 h-6" />,
    duration: '6 Months',
    students: '1.2k+'
  },
  {
    id: 'ui-ux',
    title: 'UI/UX Design',
    description: 'Design beautiful, functional user interfaces and seamless user experiences for apps & web.',
    image: 'https://images.unsplash.com/photo-1586717791821-3f44a563fc4c?auto=format&fit=crop&q=80&w=800',
    icon: <Layout className="w-6 h-6" />,
    duration: '4 Months',
    students: '800+'
  },
  {
    id: 'video-editing',
    title: 'Video Editing',
    description: 'Produce cinematic quality videos using Premiere Pro, After Effects and advanced AI tools.',
    image: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&q=80&w=800',
    icon: <Video className="w-6 h-6" />,
    duration: '3 Months',
    students: '1.5k+'
  },
  {
    id: 'graphic-design',
    title: 'Graphic Design',
    description: 'Unlock your creativity and master visual communication with professional design tools.',
    image: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&q=80&w=800',
    icon: <Palette className="w-6 h-6" />,
    duration: '4 Months',
    students: '2.1k+'
  },
  {
    id: 'web-dev',
    title: 'Web Development',
    description: 'Build modern, responsive full-stack applications with React, Node, and Next.js.',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=800',
    icon: <Code className="w-6 h-6" />,
    duration: '6 Months',
    students: '3k+'
  },
  {
    id: 'digital-marketing',
    title: 'Digital Marketing',
    description: 'Scale businesses with data-driven growth strategies, SEO, and social media dominance.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800',
    icon: <BarChart className="w-6 h-6" />,
    duration: '3 Months',
    students: '1.8k+'
  }
];

export const MENTORS = [
  {
    name: 'Dr. Sarah Chen',
    role: 'AI Researcher',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=400',
    socials: { twitter: '#', linkedin: '#', instagram: '#' }
  },
  {
    name: 'Marcus Thorne',
    role: 'Product Designer',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400',
    socials: { twitter: '#', linkedin: '#', instagram: '#' }
  },
  {
    name: 'Elena Rodriguez',
    role: 'Creative Director',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=400',
    socials: { twitter: '#', linkedin: '#', instagram: '#' }
  },
  {
    name: 'James Wilson',
    role: 'Full Stack Developer',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400',
    socials: { twitter: '#', linkedin: '#', instagram: '#' }
  }
];

export const TESTIMONIALS = [
  {
    name: 'Anika Sharma',
    role: 'AI Engineer at Google',
    comment: 'Metawaves AI transformed my career. The hands-on AI projects were exactly what I needed to land my dream job.',
    rating: 5,
    avatar: 'https://i.pravatar.cc/150?u=anika'
  },
  {
    name: 'David Miller',
    role: 'Junior Designer',
    comment: 'The UI/UX course is incredibly detailed. The mentors are always there to help you refine your portfolio.',
    rating: 5,
    avatar: 'https://i.pravatar.cc/150?u=david'
  },
  {
    name: 'Kevin Park',
    role: 'Content Creator',
    comment: 'I learned everything about video editing here. Now I manage a successful YouTube channel with 500k subs.',
    rating: 4,
    avatar: 'https://i.pravatar.cc/150?u=kevin'
  }
];

export const STATS = [
  { label: 'Students', value: '500+', icon: <Users className="w-8 h-8 text-primary" /> },
  { label: 'Courses', value: '100+', icon: <BookOpen className="w-8 h-8 text-accent" /> },
  { label: 'Projects', value: '750+', icon: <CheckCircle className="w-8 h-8 text-green-500" /> },
  { label: 'Mentors', value: '30+', icon: <Trophy className="w-8 h-8 text-yellow-500" /> }
];

export const BLOG_POSTS = [
  {
    title: 'The Future of AI in Education',
    excerpt: 'How artificial intelligence is personalizing learning experiences for students worldwide.',
    date: 'Oct 12, 2024',
    image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=600'
  },
  {
    title: 'Designing for the Metaverse',
    excerpt: 'Key principles and tools you need to know for designing immersive digital experiences.',
    date: 'Oct 15, 2024',
    image: 'https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?auto=format&fit=crop&q=80&w=600'
  },
  {
    title: 'Why Soft Skills Matter in Tech',
    excerpt: 'Beyond coding, why emotional intelligence and communication are vital for tech success.',
    date: 'Oct 20, 2024',
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=600'
  }
];

export const EVENTS = [
  {
    title: 'AI Future Summit 2024',
    date: 'Nov 15',
    time: '10:00 AM',
    location: 'Online',
    image: 'https://images.unsplash.com/photo-1540575861501-7ad0582373f2?auto=format&fit=crop&q=80&w=600'
  },
  {
    title: 'UX Design Workshop',
    date: 'Nov 20',
    time: '02:00 PM',
    location: 'Virtual Studio',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=600'
  },
  {
    title: 'Freelancing for Creatives',
    date: 'Dec 05',
    time: '05:00 PM',
    location: 'Zoom',
    image: 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?auto=format&fit=crop&q=80&w=600'
  }
];
