# Ay'Smart Viral-Hub

Ay'Smart Viral-Hub is now a complete, full-featured MVP for premium asset discovery with backend data management, admin workflows, favorites tracking, and lead capture.

## What is included

### Public-facing experience
- Polished landing page for the Ay'Smart brand
- Real-time search and filter experience across listings
- Rich asset cards with save/favorite functionality
- Dedicated asset and story detail pages
- Editorial content cards linked to deeper story pages
- Lead capture form on each asset detail page
- Persistent local storage for saved favorites
- Connected link back to Beacon Press Hub

### Admin dashboard
- Full CRUD workflow for assets and stories
- Inline editing and deletion
- Form validation and status feedback
- Real-time list management
- Asset and story form templates

### Backend data layer
- File-backed JSON storage (no database required)
- Asset management API (POST, GET, PUT, DELETE)
- Content/story management API
- Lead capture API
- Automatic data seeding with sample assets and stories

## Run locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Admin dashboard
Open http://localhost:3000/admin to manage listings and stories.

## Key features

### Favorites and filtering
Users can save assets to their browser's local storage and the count persists across sessions.

### Lead capture
Each asset detail page has a lead capture form that collects name, email, phone, and message. Leads are stored in the backend.

### Real-time search
Search across titles, locations, categories, tags, and asset types instantly.

### Asset management
Admins can create, edit, and delete assets and stories from a single dashboard.

## Connect with Beacon Press Hub
- Beacon Press Hub repo: https://github.com/beaconnpress-hub/beacon-press-hub
- Shared branding and ecosystem navigation links
