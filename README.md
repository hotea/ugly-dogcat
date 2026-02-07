# Ugly Animal Generator

A random dog and cat image generator inspired by the ugly-avatar project. This project generates unique, abstract animal illustrations using SVG and Vue.js.

## Features

- **Dog & Cat mode**: Toggle between generating dogs and cats
- **Random generation**: Each animal is unique with fully randomized features using continuous parameters
- **Multiple poses**: Standing, Sitting, Lying down (with natural variation)

- **Hand-drawn style**: Uses SVG filters to create a fuzzy, hand-drawn effect
- **Keyboard shortcuts**:
  - `Space`: Generate a new animal
  - `T`: Toggle between dog and cat mode
  - `S`: Download current animal as PNG
- **Download**: Save your favorites as PNG images

## Technical Implementation

Based on the ugly-avatar algorithm and drawing style:
- **Continuous random parameters**: No discrete enumerations - all variations use continuous random values
- **Mathematical shape generation**: Bézier curves for smooth, organic shapes
- **Procedural generation**: Every feature randomized to ensure uniqueness
- **SVG rendering**: Clean, scalable vector graphics
- **Fuzzy filter**: feTurbulence + feDisplacementMap for hand-drawn effect
- **Vue 3**: Reactive component-based architecture
- **Species-specific features**: Separate generation logic for dog and cat characteristics

## Project Structure

```
src/
├── App.vue                      # Main application component
├── main.js                      # Application entry point
├── views/
│   └── DogGenerator.vue         # Main animal generator component (dogs & cats)
└── utils/
    ├── head_shape.js            # Dog head shape (continuous parameters)
    ├── ear_shape.js             # Dog ear shape (continuous parameters)
    ├── eye_shape.js             # Eye shape using Bézier curves
    ├── nose_shape.js            # Dog nose generation
    ├── mouth_shape.js           # Dog mouth and tongue
    ├── cat_head_shape.js        # Cat head shape (rounder, shorter snout)
    ├── cat_ear_shape.js         # Cat ear shape (triangular, pointy)
    ├── cat_nose_shape.js        # Cat nose (small, triangular)
    ├── cat_mouth_shape.js       # Cat mouth (W-shaped)
    ├── cat_whiskers.js          # Cat whiskers generation
    ├── body_shape.js            # Body generation (continuous posture parameter)
    ├── fur_pattern.js           # Spots and patches (constrained to head)
    └── fur_lines.js             # Fluffy fur effect generation
```

## Installation

```bash
npm install
```

## Development

```bash
npm run serve
```

## Build

```bash
npm run build
```

## Deploy to GitHub Pages

Deploy using npm script:
```bash
npm run deploy
```

Or use the deploy script:
```bash
./deploy.sh
```

## Live Demo

Visit: https://hotea.github.io/ugly-dogcat/

## Credits

Algorithm and drawing style inspired by [ugly-avatar](https://github.com/txstc55/ugly-avatar).

## License

MIT
