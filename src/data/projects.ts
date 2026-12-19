import type { ImageMetadata } from 'astro';
import fitLoopPoster from '../assets/posters/fit-loop.jpg';
import wishPoster from '../assets/posters/a-wish-from-home.jpg';
import transferPoster from '../assets/posters/transfer-resource-website.jpg';
import cameraPoster from '../assets/posters/carots-memories-camera.jpg';
import youtopiaPoster from '../assets/posters/youtopia.png';
import voiceNotePoster from '../assets/posters/voice-note-drop.png';

export interface Project {
  title: string;
  tags: [string, string];
  description: string;
  href: string; // for now: the Notion write-up. Switch to /work/<slug> once case study pages exist.
  video?: string;
  poster?: ImageMetadata;
  mediaAlt: string;
  /** how the media sits in the card: full bleed, or framed on a colored background */
  mediaStyle: 'cover' | 'framed' | 'phone';
  mediaBg?: string;
  /** where a cropped image is anchored (CSS object-position), e.g. '50% 35%' */
  mediaPosition?: string;
  featured?: boolean;
}

export const projects: Project[] = [
  {
    title: 'A Wish from Home',
    tags: ['UXUI & Visual', 'AR'],
    description: 'A Snapchat AR lens that helps Vietnamese immigrants far from home experience Tet anywhere.',
    href: 'https://carotportfolio.notion.site/A-Wish-From-Home-3b8215c3a8908084a3edc4178aa6f4a4',
    video: '/media/a-wish-from-home.mp4',
    poster: wishPoster,
    mediaAlt: 'A Wish from Home lens demo: Nghi using the Tet lens in Snapchat.',
    mediaStyle: 'phone',
    mediaBg: '#690808',
    featured: true,
  },
  {
    title: 'Fit Loop- an AR closet',
    tags: ['Product Designer', 'AR& Mobile'],
    description: 'An AR lens for SPECS with a phone companion that lets you bring your digital closet anywhere you shop.',
    href: 'https://carotportfolio.notion.site/Fit-Loop-3f6215c3a890802e904fcec292b3ea78',
    video: '/media/fit-loop.mp4',
    poster: fitLoopPoster,
    mediaAlt: 'Fit Loop demo: an AR closet panel floating next to a shirt in a clothing store.',
    mediaStyle: 'cover',
    featured: true,
  },
  {
    title: 'Transfer Resource Website',
    tags: ['UXUI', 'Website redesign'],
    description: 'A website that helps Cosumnes River College students in the Transfer Club find the information they need to transfer.',
    href: 'https://carotportfolio.notion.site/Transfer-Resource-Website-e56215c3a89082a0b8a081f84507c76c',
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
    href: 'https://carotportfolio.notion.site/Carot-s-Memories-Camera-An-Interactive-Birthday-Experience-b36215c3a89082ea839601eac989f04d',
    video: '/media/carots-memories-camera.mp4',
    poster: cameraPoster,
    mediaAlt: 'Carot’s Camera website: a hand-drawn camera viewfinder with a start button.',
    mediaStyle: 'framed',
    mediaBg: '#EBE9E7',
    featured: true,
  },
  {
    title: 'YOUtopia',
    tags: ['Project Manager', 'AR & 3D'],
    description: 'An AR treasure hunt for Snap Spectacles that turns the nature around you into items for building your own utopia.',
    href: 'https://carotportfolio.notion.site/', // no write-up yet: Notion home for now
    poster: youtopiaPoster,
    mediaAlt: 'YOUtopia in Spectacles: a purple jellyfish and an orange fish floating in a hallway, with Hunt and Your Chest buttons.',
    mediaStyle: 'cover',
    mediaPosition: '50% 30%',
  },
  {
    title: 'Voice Note Drop',
    tags: ['Hackathon', 'AR'],
    // copy as in Figma (it repeats the Duck Class Shirt line; Nghi to replace)
    description: 'A duck-themed class shirt with a character system so all 30 classmates felt represented.',
    href: 'https://carotportfolio.notion.site/', // no write-up yet: Notion home for now
    poster: voiceNotePoster,
    mediaAlt: 'Voice Note Drops in AR: a city street with floating Leave a Message and Discover buttons.',
    mediaStyle: 'cover',
  },
];

