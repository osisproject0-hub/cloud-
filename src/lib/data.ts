export type FileItem = {
    id: string;
    name: string;
    type: 'folder' | 'image' | 'video' | 'document' | 'audio';
    size: string;
    lastModified: string;
    isFavorite: boolean;
    path: string;
    thumbnailUrl?: string;
  };
  
  export const files: FileItem[] = [
    {
      id: '1',
      name: 'Project Alpha',
      type: 'folder',
      size: '3.2 GB',
      lastModified: '2 days ago',
      isFavorite: true,
      path: '/Documents/Projects',
    },
    {
      id: '2',
      name: 'Vacation Photos',
      type: 'folder',
      size: '1.5 GB',
      lastModified: '3 days ago',
      isFavorite: false,
      path: '/Pictures',
    },
    {
      id: '3',
      name: 'aurora_sky.jpg',
      type: 'image',
      size: '4.5 MB',
      lastModified: '4 days ago',
      isFavorite: true,
      path: '/Pictures/Vacation Photos',
      thumbnailUrl: 'https://picsum.photos/seed/1/400/300'
    },
    {
      id: '4',
      name: 'Annual_Report.pdf',
      type: 'document',
      size: '1.2 MB',
      lastModified: '5 days ago',
      isFavorite: false,
      path: '/Documents',
    },
    {
      id: '5',
      name: 'product_demo.mp4',
      type: 'video',
      size: '128 MB',
      lastModified: '6 days ago',
      isFavorite: false,
      path: '/Videos',
      thumbnailUrl: 'https://picsum.photos/seed/2/400/300'
    },
    {
      id: '6',
      name: 'Invoices',
      type: 'folder',
      size: '256 MB',
      lastModified: '1 week ago',
      isFavorite: false,
      path: '/Documents',
    },
    {
      id: '7',
      name: 'ocean_sunset.jpg',
      type: 'image',
      size: '8.1 MB',
      lastModified: '2 weeks ago',
      isFavorite: false,
      path: '/Pictures',
      thumbnailUrl: 'https://picsum.photos/seed/3/400/300'
    },
    {
      id: '8',
      name: 'podcast_episode.mp3',
      type: 'audio',
      size: '56 MB',
      lastModified: '3 weeks ago',
      isFavorite: false,
      path: '/Audio',
    },
  ];
  