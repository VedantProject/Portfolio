import chatifyImage from '../../chatify.png';
import blogImage from '../../linkedin.png';
import campusImage from '../../campus.png';

export const projects = [
  {
    id: 'chatify',
    title: 'Real-Time Chat Application',
    description:
      'Built using MERN Stack and Socket.IO featuring authentication, real-time messaging, typing indicators, reactions, media sharing and responsive UI.',
    details:
      'This project helped me understand socket based communication and how to keep the UI simple while handling live data updates.',
    tags: ['MERN', 'Socket.IO', 'Realtime'],
    github: 'https://github.com/VedantProject/ConnectHub',
    live: 'https://chatify-ashy-tau.vercel.app/login',
    image: chatifyImage,
    imageAlt: 'Real-time chat application preview'
  },
  {
    id: 'blog-platform',
    title: 'Blog Platform',
    description:
      'Full-stack blogging platform with authentication, CRUD operations, comments and responsive design.',
    details:
      'I used this project to practice authentication flow, post management and basic UI organization for a content website.',
    tags: ['MERN', 'Authentication'],
    github: 'https://github.com/VedantProject/BlogNest',
    live: '',
    image: blogImage,
    imageAlt: 'Blog platform preview'
  },
  {
    id: 'campus-marketplace',
    title: 'Campus MarketPlace',
    description:
      'Full-stack web application built for the campus community to buy and sell items.',
    details:
      'The goal was to keep the interface friendly for students while still covering login, listing and browse flows.',
    tags: ['MERN', 'Authentication', 'CRUD'],
    github: 'https://github.com/VedantProject/Campus-Marketplace',
    live: 'https://campus-marketplace-frontend-inky.vercel.app/',
    image: campusImage,
    imageAlt: 'Campus marketplace preview'
  }
];
