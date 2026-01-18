export interface User {
  username: string;
  email: string;
}

export interface Resource {
  id: string;
  title: string;
  description: string;
  category: 'Notes' | 'Book' | 'Paper' | 'Tutorial';
  image: string;
  author: string;
  createdAt: Date;
}

export interface LostFoundItem {
  id: string;
  name: string;
  description: string;
  status: 'Lost' | 'Found';
  location: string;
  createdAt: Date;
}

const USERS_KEY = 'localbridge_user';
const RESOURCES_KEY = 'localbridge_resources';
const LOSTFOUND_KEY = 'localbridge_lostfound';

// Default resources
const defaultResources: Resource[] = [
  {
    id: '1',
    title: 'Data Structures Notes',
    description: 'Complete notes covering arrays, linked lists, trees, and graphs with examples.',
    category: 'Notes',
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=250&fit=crop',
    author: 'John Doe',
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
  },
  {
    id: '2',
    title: 'Physics Past Papers 2023',
    description: 'Collection of previous year question papers with solutions for physics.',
    category: 'Paper',
    image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=250&fit=crop',
    author: 'Sarah Miller',
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
  },
  {
    id: '3',
    title: 'React Tutorial Series',
    description: 'Step-by-step React.js tutorial from basics to advanced concepts.',
    category: 'Tutorial',
    image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&h=250&fit=crop',
    author: 'Mike Chen',
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
  },
  {
    id: '4',
    title: 'Database Systems Textbook',
    description: 'Fundamentals of database management systems - 6th Edition PDF.',
    category: 'Book',
    image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400&h=250&fit=crop',
    author: 'Emma Wilson',
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
  },
];

// Default lost and found items
const defaultLostFound: LostFoundItem[] = [
  {
    id: '1',
    name: 'Black Backpack',
    description: 'JanSport black backpack with laptop compartment. Has a red keychain.',
    status: 'Lost',
    location: 'Library - 2nd Floor',
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
  },
  {
    id: '2',
    name: 'Silver Water Bottle',
    description: 'Hydro Flask silver 32oz water bottle with stickers.',
    status: 'Found',
    location: 'Cafeteria - Table 5',
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
  },
  {
    id: '3',
    name: 'Blue Umbrella',
    description: 'Navy blue folding umbrella with wooden handle.',
    status: 'Found',
    location: 'Main Building Entrance',
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
  },
  {
    id: '4',
    name: 'Calculator TI-84',
    description: 'Texas Instruments TI-84 Plus graphing calculator. Name on back.',
    status: 'Lost',
    location: 'Math Building Room 201',
    createdAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000),
  },
];

export const storage = {
  // User methods
  getUser: (): User | null => {
    const user = localStorage.getItem(USERS_KEY);
    return user ? JSON.parse(user) : null;
  },
  
  setUser: (user: User): void => {
    localStorage.setItem(USERS_KEY, JSON.stringify(user));
  },
  
  clearUser: (): void => {
    localStorage.removeItem(USERS_KEY);
  },

  // Resources methods
  getResources: (): Resource[] => {
    const resources = localStorage.getItem(RESOURCES_KEY);
    if (!resources) {
      localStorage.setItem(RESOURCES_KEY, JSON.stringify(defaultResources));
      return defaultResources;
    }
    return JSON.parse(resources).map((r: Resource) => ({
      ...r,
      createdAt: new Date(r.createdAt),
    }));
  },
  
  addResource: (resource: Omit<Resource, 'id' | 'createdAt'>): Resource => {
    const resources = storage.getResources();
    const newResource: Resource = {
      ...resource,
      id: Date.now().toString(),
      createdAt: new Date(),
    };
    localStorage.setItem(RESOURCES_KEY, JSON.stringify([newResource, ...resources]));
    return newResource;
  },

  // Lost & Found methods
  getLostFound: (): LostFoundItem[] => {
    const items = localStorage.getItem(LOSTFOUND_KEY);
    if (!items) {
      localStorage.setItem(LOSTFOUND_KEY, JSON.stringify(defaultLostFound));
      return defaultLostFound;
    }
    return JSON.parse(items).map((i: LostFoundItem) => ({
      ...i,
      createdAt: new Date(i.createdAt),
    }));
  },
  
  addLostFound: (item: Omit<LostFoundItem, 'id' | 'createdAt'>): LostFoundItem => {
    const items = storage.getLostFound();
    const newItem: LostFoundItem = {
      ...item,
      id: Date.now().toString(),
      createdAt: new Date(),
    };
    localStorage.setItem(LOSTFOUND_KEY, JSON.stringify([newItem, ...items]));
    return newItem;
  },
};

export const formatTimeAgo = (date: Date): string => {
  const now = new Date();
  const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);
  
  if (diffInSeconds < 60) return 'Just now';
  if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)} minutes ago`;
  if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)} hours ago`;
  return `${Math.floor(diffInSeconds / 86400)} days ago`;
};
