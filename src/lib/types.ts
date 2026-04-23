export type Memory = {
  id: string;
  type: 'image' | 'video';
  url: string;
  caption: string;
  imageHint?: string;
};

export type OpenWhenCard = {
  id: string;
  trigger: string;
  message: string;
};

export type Letter = {
  slug: string;
  title: string;
  type: 'beginning' | 'memories' | 'meaning' | 'open-when' | 'birthday';
};
