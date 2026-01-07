
import { ReelTemplate, TemplateMood } from './types';

export const TEMPLATES: ReelTemplate[] = [
  {
    id: 'main-character',
    name: 'MAIN CHARACTER ARC',
    moods: [TemplateMood.EMOTIONAL, TemplateMood.STORY],
    style: 'Aesthetic Serif Sequence',
    fontClass: 'font-serif',
    accentColor: '#38bdf8',
    audioUrl: 'https://cdn.pixabay.com/audio/2022/03/10/audio_c8c8a164c4.mp3',
    bgVideoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-clouds-and-blue-sky-background-1175-large.mp4',
    viralitySecret: 'The slow build-up in the first 3 scenes forces users to wait for the "drop" in scene 4.',
    scenes: [
      { id: '1', text: 'THEY TOLD ME', startTime: 0, duration: 2 },
      { id: '2', text: 'I WOULD NEVER', startTime: 2, duration: 2 },
      { id: '3', text: 'MAKE IT.', startTime: 4, duration: 1.5 },
      { id: '4', text: 'BUT LOOK AT ME NOW.', startTime: 5.5, duration: 3 },
      { id: '5', text: 'STILL STANDING.', startTime: 8.5, duration: 3 }
    ]
  },
  {
    id: 'hype-beast',
    name: 'HYPE BEAST INTRO',
    moods: [TemplateMood.RAGE, TemplateMood.IMPACT],
    style: 'Fast-Cut Kinetic Sans',
    fontClass: 'font-anton',
    accentColor: '#ff003c',
    audioUrl: 'https://cdn.pixabay.com/audio/2022/01/18/audio_8340d0f5e1.mp3',
    bgVideoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-fast-glitchy-red-and-blue-lights-4428-large.mp4',
    viralitySecret: 'Aggressive 0.5s cuts create "visual dopamine". Best for fitness or car edits.',
    scenes: [
      { id: '1', text: 'WORK', startTime: 0, duration: 0.5 },
      { id: '2', text: 'HARDER', startTime: 0.5, duration: 0.5 },
      { id: '3', text: 'THAN', startTime: 1.0, duration: 0.5 },
      { id: '4', text: 'YESTERDAY', startTime: 1.5, duration: 1.5 },
      { id: '5', text: 'GO CRAZY.', startTime: 3.0, duration: 4 }
    ]
  },
  {
    id: 'cyber-drift',
    name: 'CYBERPUNK DRIFT',
    moods: [TemplateMood.CYBER, TemplateMood.IMPACT],
    style: 'Neon Glitch Sequence',
    fontClass: 'font-anton',
    accentColor: '#22d3ee',
    audioUrl: 'https://cdn.pixabay.com/audio/2022/02/10/audio_fc86e3f4ca.mp3',
    bgVideoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-blurred-city-traffic-at-night-4242-large.mp4',
    viralitySecret: 'The rapid flash between character images and neon text mimics high-end cyberpunk edits.',
    scenes: [
      { id: '1', text: 'SYSTEM ON', startTime: 0, duration: 0.8, imageUrl: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=300', animationVariant: 'glitch' },
      { id: '2', text: 'OVERDRIVE', startTime: 0.8, duration: 0.4, animationVariant: 'impact' },
      { id: '3', text: 'NO ESCAPE', startTime: 1.2, duration: 0.8, imageUrl: 'https://images.unsplash.com/photo-1614850523296-d8c1af93d400?auto=format&fit=crop&q=80&w=300', animationVariant: 'glitch' },
      { id: '4', text: 'RUN THE CITY', startTime: 2.0, duration: 1.5, animationVariant: 'zoom' },
      { id: '5', text: 'CRAZY.', startTime: 3.5, duration: 2.5, imageUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&q=80&w=300', animationVariant: 'impact' }
    ]
  },
  {
    id: 'anime-speed',
    name: 'ANIME SPEED',
    moods: [TemplateMood.ANIME, TemplateMood.RAGE],
    style: 'Action Manga Cuts',
    fontClass: 'font-bangers',
    accentColor: '#facc15',
    audioUrl: 'https://cdn.pixabay.com/audio/2024/02/06/audio_097f4e85b4.mp3',
    bgVideoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-speed-lines-background-animation-in-black-and-white-41221-large.mp4',
    viralitySecret: 'Use high-contrast black and white images to create a dramatic manga panel effect.',
    scenes: [
      { id: '1', text: 'OMAE WA', startTime: 0, duration: 0.6, imageUrl: 'https://images.unsplash.com/photo-1618336753974-aae8e04506aa?auto=format&fit=crop&q=80&w=300', animationVariant: 'impact' },
      { id: '2', text: 'MOU', startTime: 0.6, duration: 0.4, animationVariant: 'zoom' },
      { id: '3', text: 'SHINDEIRU', startTime: 1.0, duration: 1.0, imageUrl: 'https://images.unsplash.com/photo-1578632738908-452193d139a7?auto=format&fit=crop&q=80&w=300', animationVariant: 'glitch' },
      { id: '4', text: 'NANI?!', startTime: 2.0, duration: 0.8, animationVariant: 'impact' },
      { id: '5', text: 'EXPLOSION', startTime: 2.8, duration: 3.2, imageUrl: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&q=80&w=300', animationVariant: 'zoom' }
    ]
  },
  {
    id: 'thrift-edit',
    name: 'THRIFT EDIT',
    moods: [TemplateMood.STREET, TemplateMood.RELATABLE],
    style: 'Handwritten Scrapbook',
    fontClass: 'font-serif',
    accentColor: '#bef264',
    audioUrl: 'https://cdn.pixabay.com/audio/2021/11/23/audio_03960098a5.mp3',
    bgVideoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-paper-texture-with-stop-motion-animation-43187-large.mp4',
    viralitySecret: 'The "Main Character" handwritten text mixed with jittery photo swaps feels authentic and unpolished.',
    scenes: [
      { id: '1', text: 'FIT CHECK', startTime: 0, duration: 1.2, imageUrl: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=300', animationVariant: 'slide' },
      { id: '2', text: 'VINTAGE VIBES', startTime: 1.2, duration: 1.5, imageUrl: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&q=80&w=300', animationVariant: 'zoom' },
      { id: '3', text: '5 DOLLAR STEAL', startTime: 2.7, duration: 1.5, imageUrl: 'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?auto=format&fit=crop&q=80&w=300', animationVariant: 'slide' },
      { id: '4', text: 'STAY UNIQUE.', startTime: 4.2, duration: 3.8, imageUrl: 'https://images.unsplash.com/photo-1529139513402-f20a99117592?auto=format&fit=crop&q=80&w=300', animationVariant: 'impact' }
    ]
  },
  {
    id: 'streetwear-drop',
    name: 'STREETWEAR DROP',
    moods: [TemplateMood.STREET, TemplateMood.BOLD],
    style: 'Impact Product Sequence',
    fontClass: 'font-anton',
    accentColor: '#ffffff',
    audioUrl: 'https://cdn.pixabay.com/audio/2022/01/18/audio_8340d0f5e1.mp3',
    bgVideoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-urban-street-view-at-night-4240-large.mp4',
    viralitySecret: 'Aggressive sliding transitions for both text and image make this perfect for brand launches.',
    scenes: [
      { id: '1', text: 'LIMITED', startTime: 0, duration: 0.4, animationVariant: 'slide' },
      { id: '2', text: 'EDITION', startTime: 0.4, duration: 0.4, animationVariant: 'slide' },
      { id: '3', text: 'AVAILABLE', startTime: 0.8, duration: 0.4, imageUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=300', animationVariant: 'impact' },
      { id: '4', text: 'NOW.', startTime: 1.2, duration: 1.8, imageUrl: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&q=80&w=300', animationVariant: 'zoom' },
      { id: '5', text: 'GET IT.', startTime: 3.0, duration: 4.0, imageUrl: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&q=80&w=300', animationVariant: 'impact' }
    ]
  },
  {
    id: 'manga-panel',
    name: 'MANGA PANEL',
    moods: [TemplateMood.ANIME, TemplateMood.STORY],
    style: 'Graphic Novel Flow',
    fontClass: 'font-anton',
    accentColor: '#ff003c',
    audioUrl: 'https://cdn.pixabay.com/audio/2022/01/18/audio_64b61b963e.mp3',
    bgVideoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-speed-lines-background-animation-in-black-and-white-41221-large.mp4',
    viralitySecret: 'Dramatic panel-style image entries synced to punchy SFX audio.',
    scenes: [
      { id: '1', text: 'CHAPTER 1', startTime: 0, duration: 1.5, imageUrl: 'https://images.unsplash.com/photo-1614850523296-d8c1af93d400?auto=format&fit=crop&q=80&w=300', animationVariant: 'slide' },
      { id: '2', text: 'THE AWAKENING', startTime: 1.5, duration: 1.5, imageUrl: 'https://images.unsplash.com/photo-1578632738908-452193d139a7?auto=format&fit=crop&q=80&w=300', animationVariant: 'impact' },
      { id: '3', text: 'POW!', startTime: 3.0, duration: 1.0, animationVariant: 'glitch' },
      { id: '4', text: 'TO BE CONTINUED...', startTime: 4.0, duration: 4.0, imageUrl: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&q=80&w=300', animationVariant: 'zoom' }
    ]
  }
];
