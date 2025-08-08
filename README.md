# Effective and Performant Angular App

A modern, performant TV shows database application built with Angular 19.

## Project Structure

```
├── src/
│   ├── app/
│   │   ├── app.component.ts
│   │   ├── backend.service.ts
│   │   ├── error-message.component.ts
│   │   ├── loading-spinner.component.ts
│   │   ├── search-bar.component.ts
│   │   ├── show-card.component.ts
│   │   ├── show.model.ts
│   │   ├── shows-list.component.ts
│   │   ├── shows.component.ts
│   │   ├── shows.service.ts
│   │   └── tvmaze-api.service.ts
│   ├── global_styles.css
│   ├── index.html
│   └── main.ts
├── angular.json
├── package.json
├── tsconfig.json
└── tsconfig.app.json
```

## Prerequisites

Before running this project, you need to have Node.js installed on your system.

### Install Node.js

1. Download Node.js from [https://nodejs.org/](https://nodejs.org/)
2. Install it on your system
3. Verify installation by running:
   ```bash
   node --version
   npm --version
   ```

## Installation

1. Install the project dependencies:
   ```bash
   npm install
   ```

## Running the Application

### Development Server

To start the development server:

```bash
npm start
```

This will start the application on `http://localhost:4200/`

### Build for Production

To build the application for production:

```bash
npm run build
```

The built files will be in the `dist/` directory.

## Features

- **TV Shows Database**: Browse and search TV shows
- **Real-time Search**: Search shows with debounced input
- **Virtual Scrolling**: Efficient rendering of large lists
- **Responsive Design**: Works on desktop and mobile devices
- **Error Handling**: Graceful error handling and user feedback
- **Loading States**: Smooth loading indicators
- **Performance Optimized**: Built with Angular 19 and modern best practices

## API

This application uses the [TVMaze API](https://www.tvmaze.com/api) to fetch TV show data.

## Technologies Used

- Angular 19
- TypeScript
- RxJS
- Angular CDK (Virtual Scrolling)
- Angular Forms (Reactive Forms)
- Angular HTTP Client

## Development

The project is organized with a clean structure:

- **Components**: All Angular components are in `src/app/`
- **Services**: API and business logic services
- **Models**: TypeScript interfaces and types
- **Styles**: Global styles in `src/global_styles.css`

## Troubleshooting

If you encounter any issues:

1. Make sure Node.js is installed and up to date
2. Clear npm cache: `npm cache clean --force`
3. Delete `node_modules` and reinstall: `rm -rf node_modules && npm install`
4. Check that all import paths are correct in the TypeScript files
