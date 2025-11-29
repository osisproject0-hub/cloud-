# **App Name**: AeroCloud

## Core Features:

- Smart Upload with Animated Progress: Drag & drop file upload with circular progress bar animations indicating upload status to Firebase Storage.
- Secure Authentication Middleware: Golang middleware to verify Firebase ID Tokens ensuring secure API access for authorized users only. Implemented using Firebase Admin SDK.
- File & Folder Management (CRUD): Create, read, update, and delete files and folders within the cloud storage. Includes a 'Star/Favorite' feature for quick access.
- Integrated Media Preview: In-app video player and image gallery lightbox allowing users to preview media files directly without downloading them.
- Smart Real-Time Search: Real-time search functionality enabling users to quickly locate files and folders by name or tag, enhancing content discovery.

## Style Guidelines:

- Primary color: Deep Navy (#2E3148) for a futuristic, professional base.
- Background color: Desaturated Deep Navy (#3A3D55) to complement the primary color while creating depth in the user interface, in line with dark mode theming.
- Accent color: Neon Purple (#645CAA) as an analogous highlight, creating an futuristic style.
- Body and headline font: 'Inter' sans-serif for a modern and clean aesthetic.  Also appropriate for displaying long passages of text
- Code font: 'Source Code Pro' for displaying code snippets clearly.
- Implement a Bento Grid layout for the main dashboard to organize files and actions clearly.
- Employ Framer Motion for smooth page transitions, hover effects (button scale-down), and animated file loading progress bars.
- Animate the list of files with a staggered fade-in effect on page load to provide a polished user experience.