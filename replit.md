# Membership Cost Tracker

## Overview

A utility-focused productivity tool for tracking membership spending and calculating daily costs. The application helps users monitor their subscription expenses by recording membership start dates, monthly billing amounts, and optional annual fees. It calculates metrics like total spent, days elapsed, and cost per day. The app follows a minimalist design inspired by Linear and Notion, prioritizing information hierarchy and efficient data presentation.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript using Vite as the build tool
- **Styling**: Tailwind CSS with shadcn/ui component library (New York style variant)
- **State Management**: React Query (@tanstack/react-query) for server state, React hooks for local state
- **Routing**: Single-page application without client-side routing (main App component handles view switching)
- **Data Persistence**: LocalStorage for membership configuration (browser-only, no server-side storage currently used)

### Component Structure
- **SetupWizard**: Multi-step form (3 steps) for initial configuration - start date, monthly amount, annual fee options
- **Dashboard**: Main view displaying metrics panel (total spent, days elapsed, cost per day) and billing timeline
- **EditModal**: Dialog for updating existing configuration
- **Theme Support**: Dark/light mode toggle with system preference detection

### Backend Architecture
- **Framework**: Express.js with TypeScript
- **Server**: HTTP server with Vite dev server integration for development
- **API Pattern**: REST API structure with `/api` prefix (routes defined in server/routes.ts)
- **Static Serving**: Production builds serve from dist/public directory

### Data Layer
- **ORM**: Drizzle ORM configured for PostgreSQL
- **Schema Location**: shared/schema.ts defines database tables
- **Current Schema**: Basic users table (id, username, password) - membership data currently uses localStorage
- **Storage Interface**: IStorage interface in server/storage.ts with MemStorage implementation

### Build System
- **Client Build**: Vite bundles React app to dist/public
- **Server Build**: esbuild bundles server code to dist/index.cjs
- **Development**: tsx runs TypeScript directly, Vite provides HMR

### Key Design Decisions
1. **LocalStorage for Data**: Membership tracking data is stored client-side only, making the app privacy-focused and functional offline
2. **Calculation Logic**: Billing events and metrics are calculated on-the-fly from configuration, not stored
3. **Shared Types**: TypeScript types in client/src/lib/types.ts define MembershipConfig, BillingEvent, and MembershipMetrics

## External Dependencies

### Database
- **PostgreSQL**: Configured via DATABASE_URL environment variable
- **Drizzle Kit**: Database migrations stored in /migrations directory
- **Push Command**: `npm run db:push` syncs schema to database

### UI Components
- **shadcn/ui**: Full component library installed (Radix UI primitives)
- **Lucide React**: Icon library
- **date-fns**: Date manipulation and formatting

### Third-Party Services
- None currently integrated - the application runs entirely client-side for membership tracking

### Development Tools
- **Replit Plugins**: vite-plugin-runtime-error-modal, vite-plugin-cartographer, vite-plugin-dev-banner for Replit environment