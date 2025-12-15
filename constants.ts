import { Article, TabItem, NavItem } from './types';
import { AlignLeft, Bookmark, PlusCircle, Zap } from 'lucide-react';

export const CATEGORIES: TabItem[] = [
  { id: 'foryou', label: 'আপনার জন্য' },
  { id: 'sports', label: 'খেলাধুলা' },
  { id: 'business', label: 'বাণিজ্য' },
  { id: 'entertainment', label: 'বিনোদন' },
  { id: 'tech', label: 'প্রযুক্তি' },
];

export const USER_PROFILE = {
  name: 'আহমেদ রিয়াদ',
  bio: 'সিনিয়র জার্নালিস্ট | টেক এনথুসিয়াস্ট',
  bannerUrl: 'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?q=80&w=1000&auto=format&fit=crop',
  avatarUrl: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=1000&auto=format&fit=crop',
};

// Base Articles
const BASE_ARTICLES: Article[] = [
  {
    id: '1',
    category: 'রাজনীতি',
    imageUrl: 'https://images.unsplash.com/photo-1678122971360-1e54911e3f88?q=80&w=1000&auto=format&fit=crop', 
    date: '২ ফেব্রুয়ারি, ২০২৪',
    timeAgo: '৪ ঘণ্টা আগে',
    content: "মেট্রোরেলের নতুন সময়সূচী ঘোষণা করেছে কর্তৃপক্ষ। এখন থেকে রাত ৮টা পর্যন্ত চলাচল করবে ট্রেন, যা অফিসগামীদের জন্য বড় স্বস্তির খবর। উত্তরা থেকে মতিঝিল পর্যন্ত যাত্রাপথে সময় বাঁচবে এবং যানজট নিরসনে এটি গুরুত্বপূর্ণ ভূমিকা রাখবে বলে আশা করা হচ্ছে।",
    likes: 2453,
    comments: 134,
    isBookmarked: false,
  },
  {
    id: '2',
    category: 'প্রযুক্তি',
    imageUrl: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=1000&auto=format&fit=crop',
    date: '২ ফেব্রুয়ারি, ২০২৪',
    timeAgo: '৬ ঘণ্টা আগে',
    content: "বাংলাদেশের ফ্রিল্যান্সারদের জন্য সুখবর! নতুন পেমেন্ট গেটওয়ে চালু হতে যাচ্ছে খুব শীঘ্রই। এর ফলে আন্তর্জাতিক লেনদেন আরও সহজ হবে এবং রেমিট্যান্স প্রবাহ বাড়বে। তরুণ প্রজন্মের জন্য এটি এক নতুন সম্ভাবনার দ্বার উন্মোচন করবে।",
    likes: 856,
    comments: 42,
    isBookmarked: true,
  },
  {
    id: '3',
    category: 'খেলাধুলা',
    imageUrl: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?q=80&w=1000&auto=format&fit=crop', 
    date: '১ ফেব্রুয়ারি, ২০২৪',
    timeAgo: '১২ ঘণ্টা আগে',
    content: "আসন্ন বিশ্বকাপ ক্রিকেট সামনে রেখে কঠোর অনুশীলন করছে বাংলাদেশ দল। নতুন কোচিং স্টাফদের অধীনে খেলোয়াড়রা তাদের ফিটনেস এবং স্কিল নিয়ে কাজ করছেন। অধিনায়ক জানিয়েছেন, এবারের বিশ্বকাপে তাদের লক্ষ্য সেমিফাইনাল।",
    likes: 1205,
    comments: 89,
    isBookmarked: false,
  }
];

// Ads Data
const VIDEO_AD_TEMPLATE: Article = {
  id: 'ad-video-1',
  category: 'বিজ্ঞাপন',
  imageUrl: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?q=80&w=1000', // Fallback image
  videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-digital-animation-of-a-scifi-city-interface-12966-large.mp4',
  date: 'স্পন্সরড',
  timeAgo: 'এখনই',
  content: "আপনার ব্যবসার ডিজিটাল রূপান্তরের জন্য আজই যোগাযোগ করুন। সেরা দামে সেরা সার্ভিস।",
  headline: "আপনার ব্যবসাকে অনলাইনে নিয়ে আসুন!",
  likes: 5000,
  comments: 0,
  isBookmarked: false,
  isAd: true,
  isVideo: true,
  ctaText: "Click Now"
};

const PHOTO_AD_TEMPLATE: Article = {
  id: 'ad-photo-1',
  category: 'বিজ্ঞাপন',
  imageUrl: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=1000&auto=format&fit=crop',
  date: 'স্পন্সরড',
  timeAgo: 'জনপ্রিয়',
  content: "ঈদ ধামাকা অফার! সকল পণ্যে ৫০% পর্যন্ত ছাড়। স্টক ফুরিয়ে যাওয়ার আগেই অর্ডার করুন।",
  headline: "ঈদ মেগা সেল - ৫০% ছাড়!",
  likes: 3200,
  comments: 0,
  isBookmarked: false,
  isAd: true,
  isVideo: false,
  ctaText: "Click Now"
};

// Mixing Ads into Articles (4 Videos + 2 Photos)
export const ARTICLES: Article[] = [
  BASE_ARTICLES[0],
  { ...VIDEO_AD_TEMPLATE, id: 'ad-v-1' }, // Video Ad 1
  BASE_ARTICLES[1],
  { ...PHOTO_AD_TEMPLATE, id: 'ad-p-1' }, // Photo Ad 1
  BASE_ARTICLES[2],
  { ...VIDEO_AD_TEMPLATE, id: 'ad-v-2', videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-ink-swirling-in-water-close-up-13008-large.mp4', headline: "কালারফুল টি-শার্ট কালেকশন" }, // Video Ad 2
  { ...VIDEO_AD_TEMPLATE, id: 'ad-v-3', videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-waves-coming-to-the-beach-5016-large.mp4', headline: "কক্সবাজার ট্যুর প্যাকেজ" }, // Video Ad 3
  { ...PHOTO_AD_TEMPLATE, id: 'ad-p-2', imageUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1000', headline: "অরিজিনাল স্নিকার্স কিনুন" }, // Photo Ad 2
  { ...VIDEO_AD_TEMPLATE, id: 'ad-v-4', videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-hands-typing-on-a-laptop-keyboard-4648-large.mp4', headline: "ফ্রি ডিজিটাল মার্কেটিং কোর্স" }, // Video Ad 4
];

export const MY_POSTS: Article[] = [
  {
    id: '101',
    category: 'লাইফস্টাইল',
    imageUrl: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?q=80&w=1000&auto=format&fit=crop',
    date: '৩ ফেব্রুয়ারি, ২০২৪',
    timeAgo: '২ ঘণ্টা আগে',
    content: "শীতের সকালে চায়ের আড্ডা আর পিঠা উৎসব—বাঙালির এই ঐতিহ্য আজও অমলিন। ঢাকা শহরের বিভিন্ন স্থানে বসেছে পিঠা উৎসবের মেলা, যেখানে মিলছে ভাপা, চিতই, আর পাটিসাপটার স্বাদ।",
    likes: 156,
    comments: 23,
    isBookmarked: false,
  },
  {
    id: '102',
    category: 'ভ্রমণ',
    imageUrl: 'https://images.unsplash.com/photo-1596422846543-75c6fc197f07?q=80&w=1000&auto=format&fit=crop',
    date: '৩০ জানুয়ারি, ২০২৪',
    timeAgo: '৩ দিন আগে',
    content: "সাজেক ভ্যালির মেঘের রাজ্যে হারিয়ে যেতে চাইলে এটাই সেরা সময়। পর্যটকদের সুবিধার্থে নতুন রিসোর্ট এবং যাতায়াত ব্যবস্থা উন্নত করা হয়েছে। প্রকৃতির এই অপরূপ সৌন্দর্য উপভোগ করতে আজই পরিকল্পনা করুন।",
    likes: 432,
    comments: 56,
    isBookmarked: true,
  }
];

export const NAV_ITEMS = [
  { id: 'news', label: 'নিউজ', icon: AlignLeft },
  { id: 'create', label: 'পোস্ট', icon: PlusCircle },
  { id: 'ads', label: 'Ads Center', icon: Zap }, // Added Ads Center
  { id: 'saved', label: 'সেভ', icon: Bookmark },
];