# Akshit Mathur Portfolio Application

## Overview

This is a modern, full-stack portfolio application built to showcase Akshit Mathur's professional profile and achievements. The project is a personal portfolio website featuring an elegant dark-themed design with interactive animations, showcasing professional experience, technical skills, education, projects, and contact information. The application is designed as a comprehensive digital resume with sections for work experience at Larsen & Toubro, academic achievements, technical certifications, and personal projects.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern component development
- **Styling**: Tailwind CSS with custom design system featuring luxury gold accents and dark theme
- **UI Components**: Comprehensive Radix UI component library (shadcn/ui) for accessible, customizable components
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query (React Query) for server state management
- **Animations**: Framer Motion for smooth page transitions and reveal animations
- **Forms**: React Hook Form with Zod validation for type-safe form handling

### Backend Architecture
- **Runtime**: Node.js with Express.js server framework
- **Language**: TypeScript for full-stack type safety
- **Database ORM**: Drizzle ORM for type-safe database operations
- **Authentication**: Session-based authentication with PostgreSQL session store
- **API Design**: RESTful API structure with `/api` prefix routing
- **Development**: Vite for fast development server with HMR support

### Data Storage Solutions
- **Primary Database**: PostgreSQL for production data storage
- **Development Storage**: In-memory storage implementation for development/testing
- **Session Management**: connect-pg-simple for PostgreSQL-backed session storage
- **Schema Management**: Drizzle Kit for database migrations and schema management

### Build and Deployment
- **Build Tool**: Vite for frontend bundling with React plugin
- **Backend Build**: esbuild for efficient server-side bundling
- **Development Environment**: Integrated development setup with proxy configuration
- **Static Assets**: Vite handles static asset optimization and serving
- **Type Checking**: TypeScript compiler for build-time type validation

### Code Organization
- **Monorepo Structure**: Shared schema and types between client and server
- **Path Aliases**: Clean import paths using TypeScript path mapping
- **Component Architecture**: Modular component structure with UI component library
- **Utility Functions**: Centralized utility functions with cn() for className merging

## External Dependencies

### UI and Design
- **Radix UI**: Complete suite of accessible React components for complex UI patterns
- **Tailwind CSS**: Utility-first CSS framework with custom design tokens
- **Lucide React**: Modern icon library for consistent iconography
- **Framer Motion**: Animation library for smooth transitions and interactions

### Data and State Management
- **TanStack Query**: Server state management with caching and synchronization
- **React Hook Form**: Performant form library with minimal re-renders
- **Zod**: Runtime type validation and schema parsing
- **Drizzle ORM**: Type-safe database toolkit with PostgreSQL support

### Development Tools
- **Vite**: Next-generation frontend tooling for fast development
- **TypeScript**: Static type checking for enhanced developer experience
- **ESBuild**: Fast JavaScript bundler for production builds
- **PostCSS**: CSS processing with Tailwind CSS integration

### Database and Storage
- **PostgreSQL**: Primary database (configured via Drizzle but not yet implemented)
- **Neon Database**: Serverless PostgreSQL for cloud deployment
- **Drizzle Kit**: Database migration and introspection tools

### Replit Integration
- **Replit Plugins**: Custom Vite plugins for Replit environment integration
- **Development Banner**: Replit development environment indicators
- **Runtime Error Overlay**: Enhanced error reporting in development mode