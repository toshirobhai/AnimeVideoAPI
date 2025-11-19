# Design Guidelines - Anime Video Browser App

## Design Approach

**Reference-Based Approach** drawing from premium streaming platforms (Netflix, Crunchyroll, Spotify) with anime-influenced aesthetics. This experience-focused application prioritizes visual appeal, immersive browsing, and emotional engagement.

## Core Design Principles

1. **Cinematic Immersion**: Full-bleed visuals, generous spacing, theatrical presentation
2. **Content-First**: Videos are the hero, UI recedes when not needed
3. **Fluid Discovery**: Seamless search-to-browse-to-watch flow
4. **Premium Polish**: High-quality imagery, refined interactions, attention to detail

## Typography System

**Font Families** (via Google Fonts):
- Primary: Inter (interface, metadata, filters)
- Display: Outfit (headings, hero titles)

**Hierarchy**:
- Hero Title: Outfit Bold, 4xl-6xl
- Section Headers: Outfit SemiBold, 2xl-3xl
- Video Titles: Inter SemiBold, base-lg
- Metadata: Inter Regular, sm-base
- Body/Labels: Inter Regular, sm

## Layout System

**Spacing Primitives**: Tailwind units 2, 4, 6, 8, 12, 16, 24
- Component padding: p-4 to p-8
- Section spacing: py-16 to py-24
- Grid gaps: gap-4 to gap-6
- Card internals: p-4 to p-6

**Container Strategy**:
- Full-width sections with max-w-7xl inner containers
- Video grids: max-w-screen-2xl for optimal viewing
- Search/filter bar: max-w-6xl

## Page Structure

### 1. Hero Section (60vh-80vh)
Featured/trending video showcase with:
- Large video thumbnail with subtle motion blur overlay
- Video title (Outfit Bold, 4xl)
- Quick metadata badges (quality, duration)
- Dual CTA: "Watch Now" + "Add to Playlist" with backdrop-blur backgrounds
- Gradient overlay bottom-to-top for text legibility

### 2. Search & Filter Bar (Sticky)
Floating glass-morphism container (backdrop-blur, subtle border):
- Search input with icon (left-aligned, grows on focus)
- Filter chips: Genre, Quality, Duration (horizontal scroll on mobile)
- Sort dropdown (right-aligned)
- Active filter count indicator
- Height: h-16 to h-20, sticky top-4 with safe spacing

### 3. Video Grid (Primary Content)
**Desktop**: 4-column grid (grid-cols-4)
**Tablet**: 3-column (md:grid-cols-3)
**Mobile**: 2-column (grid-cols-2)

Grid spacing: gap-4 to gap-6
Infinite scroll loading pattern

### 4. Footer
Compact, informative:
- API attribution, social links
- Quick filters (Popular, Recent, Trending)
- Legal links (Terms, Privacy)
- Height: py-12, two-column layout (md:flex justify-between)

## Component Library

### Video Card
**Structure**:
- 16:9 aspect ratio container (aspect-video)
- Thumbnail image with hover scale effect (scale-105)
- Gradient overlay (bottom 40% for metadata)
- Play icon overlay (centered, opacity transition)
- Bottom metadata strip:
  - Title (truncate, Inter SemiBold)
  - Duration badge (pill shape, sm text)
  - Quality badge (HD/4K, subtle border)
- Hover state: Lift effect (shadow-lg), scale transform

### Modal Video Player
**Overlay**: Full viewport, backdrop blur
**Player Container**:
- Centered, max-w-6xl
- 16:9 video player
- Control bar below player:
  - Playback controls (play/pause, seek, volume)
  - Quality selector
  - Fullscreen toggle
- Right sidebar (desktop only, 30% width):
  - Video title & metadata
  - Description
  - Related videos (2-3 thumbnails)
- Close button: top-right, backdrop-blur circle
- Mobile: Stack player and metadata vertically

### Search Input
- Rounded-full (pill shape)
- Leading search icon (Heroicons)
- Placeholder: "Search anime edits..."
- Focus: Ring effect, expanded width
- Clear button (trailing, appears on input)

### Filter Chips
- Rounded-full pill shape
- Horizontal scroll container (overflow-x-auto)
- Active state: Filled style
- Inactive state: Border-only style
- Icon + label pattern
- Count indicators for active filters

### Loading States
- Skeleton cards matching video card dimensions
- Shimmer animation effect
- Grid maintains layout during load
- Inline spinner for infinite scroll

### Empty States
- Centered container (max-w-lg)
- Illustration or icon (Heroicons film icon, 4xl size)
- Heading: "No videos found"
- Suggestion text with search tips
- CTA to clear filters

## Interaction Patterns

**Video Card Interactions**:
- Hover: Lift + scale, metadata fade-in
- Click: Open modal player
- Keyboard: Focus ring, Enter to play

**Modal Navigation**:
- Escape key to close
- Background click to dismiss
- Arrow keys for related video navigation

**Search Flow**:
- Instant search (debounced, 300ms)
- Search suggestions dropdown (if API supports)
- Recent searches (localStorage)

**Filter Behavior**:
- Multi-select capability
- Visual count of active filters
- "Clear all" quick action
- Filters persist in URL params

## Responsive Breakpoints

- Mobile: < 640px (2-col grid, stacked filters)
- Tablet: 640-1024px (3-col grid, horizontal filters)
- Desktop: 1024-1536px (4-col grid, full features)
- Wide: > 1536px (4-col grid, max-width constrains)

## Images

**Hero Section**:
- Large featured anime edit thumbnail (1920x1080 recommended)
- Motion-blur or cinematic effect
- Gradient overlay (bottom 50%, dense at bottom)
- Updated every 24 hours with trending video

**Video Thumbnails**:
- 16:9 ratio throughout
- Optimized for quick loading (WebP format)
- Fallback placeholder: Gradient with title text
- Hover: Brightness increase (120%)

**Empty/Error States**:
- Stylized anime-inspired illustration
- SVG graphics for scalability
- Tonal consistency with overall aesthetic

## Accessibility

- All interactive elements keyboard navigable
- Focus indicators on all controls
- Aria labels for icon-only buttons
- Video player supports captions/subtitles
- Color contrast meets WCAG AA standards
- Reduced motion preference respected

## Performance Considerations

- Lazy load video thumbnails (intersection observer)
- Virtual scrolling for large grids
- Progressive image loading
- Debounced search input
- Cached filter results
- Optimistic UI updates