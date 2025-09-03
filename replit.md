# Romantic Love Website

## Overview

This is a romantic love-themed web application built with React and Express. The application features a beautiful, interactive website dedicated to celebrating love and relationships. It includes animated elements like floating hearts, interactive games, photo galleries, love timelines, and romantic declarations. The app is designed to create an immersive, emotional experience for couples to celebrate their relationship milestones and memories.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **UI Framework**: Radix UI components with shadcn/ui design system
- **Styling**: Tailwind CSS with custom romantic color schemes (rose, gold, purple themes)
- **Routing**: Wouter for client-side routing (lightweight React router)
- **State Management**: TanStack React Query for server state management
- **Animations**: Custom CSS animations for floating hearts, sparkles, and romantic effects
- **Layout Structure**: Single-page application with smooth scrolling navigation between sections

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Build System**: ESBuild for production bundling, TSX for development
- **Development**: Vite middleware integration for hot module replacement
- **Storage Interface**: Abstract storage pattern with in-memory implementation (MemStorage class)
- **API Structure**: RESTful API with /api prefix routing
- **Error Handling**: Centralized error middleware with status code management

### Data Storage Solutions
- **ORM**: Drizzle ORM configured for PostgreSQL with Zod schema validation
- **Database**: PostgreSQL configured via Neon Database serverless connection
- **Session Management**: PostgreSQL session store using connect-pg-simple
- **Schema**: User management system with username/password authentication
- **Migration**: Drizzle Kit for database schema migrations

### Component Architecture
- **Design System**: Modular shadcn/ui components with consistent theming
- **Custom Components**: Specialized romantic-themed components (FloatingHearts, HeartGame, LoveTimeline, etc.)
- **Layout Components**: Navigation, hero sections, galleries, and modal systems
- **Interactive Elements**: Click-triggered animations, surprise modals, and game mechanics

### Development Workflow
- **Monorepo Structure**: Client, server, and shared code organization
- **Path Aliases**: TypeScript path mapping for clean imports (@/, @shared/, @assets/)
- **Asset Management**: Vite asset handling with runtime error overlay for development
- **Code Quality**: TypeScript strict mode with comprehensive type checking