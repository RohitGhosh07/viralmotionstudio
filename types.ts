
export enum TemplateMood {
  SAD = "#sad",
  LYRIC = "#lyric",
  EMOTIONAL = "#emotional",
  RAGE = "#rage",
  BOLD = "#bold",
  IMPACT = "#impact",
  HUSTLE = "#hustle",
  FOCUS = "#focus",
  FUNNY = "#funny",
  RELATABLE = "#relatable",
  PODCAST = "#podcast",
  STORY = "#story",
  ANIME = "#anime",
  CYBER = "#cyber",
  STREET = "#street"
}

export interface Scene {
  id: string;
  text: string;
  startTime: number; // in seconds
  duration: number;
  imageUrl?: string;
  animationVariant?: 'glitch' | 'impact' | 'slide' | 'zoom';
}

export interface ReelTemplate {
  id: string;
  name: string;
  scenes: Scene[];
  moods: TemplateMood[];
  style: string;
  fontClass: string;
  accentColor: string;
  audioUrl: string;
  bgVideoUrl: string;
  viralitySecret: string;
}
