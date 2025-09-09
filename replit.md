# Project Documentation

## Overview

This is a full-stack web application built as a personal profile/portfolio site with a cyberpunk theme. The application features a modern React frontend with shadcn/ui components, an Express.js backend, and uses PostgreSQL with Drizzle ORM for data persistence. The frontend displays social links, external project links, and includes interactive elements like background music controls and particle animations.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **UI Library**: shadcn/ui components based on Radix UI primitives
- **Styling**: Tailwind CSS with custom cyberpunk theme and CSS variables
- **State Management**: TanStack React Query for server state management
- **Routing**: Wouter for client-side routing
- **Build Tool**: Vite for development and bundling

### Backend Architecture
- **Framework**: Express.js with TypeScript
- **API Pattern**: REST API with `/api` prefix routing
- **Session Management**: Express sessions with PostgreSQL session store (connect-pg-simple)
- **Error Handling**: Centralized error handling middleware
- **Development**: Hot reload with Vite middleware integration

### Data Storage Solutions
- **Database**: PostgreSQL with Neon serverless driver
- **ORM**: Drizzle ORM with type-safe schema definitions
- **Schema**: User table with id, username, and password fields
- **Migrations**: Drizzle Kit for database schema management
- **Storage Interface**: Abstract storage interface with in-memory implementation for development

### Authentication and Authorization
- **Session-based**: Uses express-session with PostgreSQL session store
- **User Management**: Basic user creation and retrieval operations
- **Development Mode**: In-memory storage fallback for local development

### Component Architecture
- **Design System**: Consistent component library using class-variance-authority for variant management
- **Theming**: CSS custom properties for light/dark mode support
- **Interactive Elements**: Custom components for typing animations, particle systems, and audio controls
- **Responsive Design**: Mobile-first approach with Tailwind responsive utilities

## External Dependencies

### Database Services
- **Neon**: Serverless PostgreSQL database hosting
- **Connection**: Uses `@neondatabase/serverless` for database connectivity

### UI and Design
- **Radix UI**: Headless UI components for accessibility and keyboard navigation
- **Tailwind CSS**: Utility-first CSS framework
- **Lucide React**: Icon library for consistent iconography
- **FontAwesome**: Additional icon set for social media icons

### Development and Build
- **TypeScript**: Type safety across frontend and backend
- **ESBuild**: Fast bundling for production server builds
- **Replit Integration**: Development environment integration with cartographer plugin

### Frontend Libraries
- **React Hook Form**: Form handling with validation
- **Date-fns**: Date manipulation utilities
- **CMDK**: Command palette component
- **Wouter**: Lightweight routing library

### Styling and Animations
- **Custom CSS**: Cyberpunk theme with gradient backgrounds and glass morphism effects
- **CSS Variables**: Dynamic theming system
- **Particle System**: Canvas-based particle animations
- **Audio Integration**: Background music controls with HTML5 audio API

The application follows a monorepo structure with shared TypeScript types and utilities, enabling type safety across the full stack while maintaining clear separation between client and server code.