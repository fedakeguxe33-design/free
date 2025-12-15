export interface Article {
  id: string;
  category: string;
  imageUrl: string;
  date: string;
  timeAgo: string;
  content: string; // This can now contain HTML from rich text
  headline?: string; // Added headline field
  likes: number;
  comments: number;
  isBookmarked: boolean;
  cardStyle?: number; // To track which card style was selected
  
  // Ad specific fields
  isAd?: boolean;
  isVideo?: boolean;
  videoUrl?: string;
  ctaText?: string;
}

export interface NavItem {
  id: string;
  label: string;
  icon: any; 
}

export interface TabItem {
  id: string;
  label: string;
}