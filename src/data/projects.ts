import type { ImageMetadata } from 'astro';
import fitLoopPoster from '../assets/posters/fit-loop.jpg';
import wishPoster from '../assets/posters/a-wish-from-home.jpg';
import transferPoster from '../assets/posters/transfer-resource-website.jpg';
import cameraPoster from '../assets/posters/carots-memories-camera.jpg';
import youtopiaPoster from '../assets/posters/youtopia.jpg';
import voiceNotePoster from '../assets/posters/voice-note-drop.jpg';
import namiPoster from '../assets/posters/nami-website-redesign.png';
import applePhotosPoster from '../assets/posters/apple-photos-duplicates.png';

export interface Project {
  title: string;
  tags: [string, string];
  description: string;
  /** case study page, Notion write-up, or video. Leave it out for coming soon projects: the card isn't clickable */
  href?: string;
  video?: string;
  poster?: ImageMetadata;
  /** card opens its video big instead of a page: href is the video, this is its size, e.g. '1280x736' */
  fullVideo?: string;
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
    title: 'Fit Loop: an AR closet',
    tags: ['Product Designer', 'AR & Mobile'],
    description: 'Helps shoppers stop buying duplicates and guessing their size, with their closet in AR.',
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
    description: 'Helps Vietnamese immigrants feel close to family during Tet, with a Snapchat lens used 58K+ times.',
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
    description: 'Brings scattered transfer info into one place for community college students.',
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
    description: 'Turns a close friend’s birthday into a camera full of memories to explore.',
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
    description: 'Turns the nature around you into an AR treasure hunt where you build your own utopia.',
    href: 'https://carotportfolio.notion.site/YOUtopia-3b8215c3a89080c08f9be57f88c20180',
    video: '/media/youtopia.mp4',
    poster: youtopiaPoster,
    mediaAlt: 'YOUtopia in Spectacles: a purple jellyfish and an orange fish floating in a room.',
    mediaStyle: 'cover',
  },
  {
    title: 'Voice Note Drop',
    tags: ['Hackathon', 'AR'],
    description: 'Lets you leave a voice note in a real place for someone else to find later.',
    href: '/media/voice-note-drop-full.mp4',
    fullVideo: '1280x736',
    video: '/media/voice-note-drop.mp4',
    poster: voiceNotePoster,
    mediaAlt: 'Voice Note Drops in AR: a city street with floating Leave a Message and Discover buttons.',
    mediaStyle: 'cover',
  },
  {
    title: 'NAMI Website Redesign',
    tags: ['Website redesign', 'Coming soon'],
    description: 'A redesign of the National Alliance on Mental Illness website.',
    poster: namiPoster,
    mediaAlt: 'NAMI, National Alliance on Mental Illness, white logo on blue.',
    mediaStyle: 'cover',
  },
  {
    title: 'Apple Photos Duplicates',
    tags: ['Feature redesign', 'Coming soon'],
    description: 'A redesign of the duplicates feature in Apple Photos.',
    poster: applePhotosPoster,
    mediaAlt: 'The Apple Photos icon next to an iPhone showing the Duplicates album.',
    mediaStyle: 'cover',
  },
];

