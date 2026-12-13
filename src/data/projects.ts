import type { ImageMetadata } from 'astro';
import fitLoopPoster from '../assets/posters/fit-loop.jpg';
import wishPoster from '../assets/posters/a-wish-from-home.jpg';
import transferPoster from '../assets/posters/transfer-resource-website.jpg';
import cameraPoster from '../assets/posters/carots-memories-camera.jpg';

export interface Project {
  title: string;
  tags: [string, string];
  description: string;
  href: string;
  video?: string;
  poster?: ImageMetadata;
  mediaAlt: string;
  /** how the media sits in the card: full bleed, or framed on a colored background */
  mediaStyle: 'cover' | 'framed' | 'phone';
  mediaBg?: string;
  featured?: boolean;
}

export const projects: Project[] = [
  {
    title: 'Fit Loop- an AR closet',
    tags: ['Product Designer', 'AR& Mobile'],
    description: 'An AR lens for SPECS with a phone companion that lets you bring your digital closet anywhere you shop.',
    href: '/work/fit-loop',
    video: '/media/fit-loop.mp4',
    poster: fitLoopPoster,
    mediaAlt: 'Fit Loop demo: an AR closet panel floating next to a shirt in a clothing store.',
    mediaStyle: 'cover',
    featured: true,
  },
  {
    title: 'A Wish from Home',
    tags: ['UXUI & Visual', 'AR'],
    description: 'A Snapchat AR lens that helps Vietnamese immigrants far from home experience Tet anywhere.',
    href: '/work/a-wish-from-home',
    video: '/media/a-wish-from-home.mp4',
    poster: wishPoster,
    mediaAlt: 'A Wish from Home lens demo: Nghi using the Tet lens in Snapchat.',
    mediaStyle: 'phone',
    mediaBg: '#690808',
    featured: true,
  },
  {
    title: 'Transfer Resource Website',
    tags: ['UXUI', 'Website redesign'],
    description: 'A website that helps Cosumnes River College students in the Transfer Club find the information they need to transfer.',
    href: '/work/transfer-resource-website',
    video: '/media/transfer-resource-website.mp4',
    poster: transferPoster,
    mediaAlt: 'Transfer Community Club website: homepage with a graduation cap illustration.',
    mediaStyle: 'framed',
    mediaBg: '#1F5FD6',
    featured: true,
  },
  {
    title: 'Carot’s Memories Camera',
    tags: ['Personal Project', 'Website'],
    description: 'An interactive birthday website I designed and built for a close friend.',
    href: '/work/carots-memories-camera',
    video: '/media/carots-memories-camera.mp4',
    poster: cameraPoster,
    mediaAlt: 'Carot’s Camera website: a hand-drawn camera viewfinder with a start button.',
    mediaStyle: 'framed',
    mediaBg: '#EBE9E7',
    featured: true,
  },
];
