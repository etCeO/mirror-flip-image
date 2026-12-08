# Mirror Flip Image — Java Array Manipulation & Interactive Web Simulation

### �� **[Try the live website → etceo.github.io/mirror-flip-image](https://etceo.github.io/mirror-flip-image/)**

## Project Overview

This repository shows one idea implemented twice:

1. **A Java program** that reflects a two-dimensional character array horizontally and vertically, using nested loops and index arithmetic.
2. **An interactive website** that applies the same reflection logic to real images in the browser, then extends it with symmetry and tiling experiments.

The Java file began as a foundational programming exercise on 2D arrays. The website adapts its algorithms to pixel data and a visual interface, and was developed with AI assistance.

## Original Java Implementation

`MirrorFlipImage.java` stores a 7×5 character "image" as a `char[][]` and prints four versions of it: the original, a horizontal reflection, a vertical reflection, and both reflections combined.

| Method | Reflection | Index mapping |
|---|---|---|
| `displayImage` | Prints a grid, one row per line | — |
| `horizontalMirror` | Top ↔ bottom (rows reversed) | `out[r][c] = in[H-1-r][c]` |
| `verticalMirror` | Left ↔ right (columns reversed) | `out[r][c] = in[r][W-1-c]` |
| both (in `main`) | 180° rotation | `verticalMirror(horizontalMirror(image))` |

Key concepts demonstrated:
- Two-dimensional `char` arrays
- Nested-loop traversal and index arithmetic, with one index counting up and a second counting down
- Building a new array for each result, so the original grid is never modified
- Formatted console output

## Interactive Website

The site runs entirely in the browser. Images are processed locally and never uploaded.

**Features**
- Upload an image by picker or drag-and-drop (PNG, JPG or WebP, up to 15 MB), or use a built-in sample. Large images are scaled down to 1200 px.
- **Reflect:** original, horizontal, vertical or both, matching the Java methods.
- **Compose:** mirror the left half onto the right, mirror the top half onto the bottom, a four-way kaleidoscope, or 2×2 and 3×3 reflected tiles.
- Original and result shown side by side, updating live.
- Download the result as PNG, JPG or WebP.
- A character demo that runs the Java program's grid through the ported algorithms.
- A feedback form powered by Formspree, with validation and success and error messages.
- Responsive layout, labelled form fields and keyboard-usable controls.

**Technology:** HTML, CSS and vanilla JavaScript with the Canvas API. There are no frameworks, dependencies or build step. The site is deployed with GitHub Pages through a GitHub Actions workflow.

**How the Java logic carried over:** `website/js/reflect.js` keeps the same two-pointer approach as the Java code (one index counting down from the last row or column, one counting up from the first), applied to RGBA pixel data instead of characters.

## Repository Structure

```text
mirror-flip-image/
├── MirrorFlipImage.java        # Original Java program
├── README.md
├── website/                    # Interactive website (static)
│   ├── index.html
│   ├── css/styles.css
│   └── js/
│       ├── reflect.js          # Reflection algorithms (ported from Java)
│       └── app.js              # UI, upload, download, feedback form
└── .github/workflows/pages.yml # Deploys website/ to GitHub Pages
```

## Access Instructions

**Live website:** https://etceo.github.io/mirror-flip-image/

**Run the Java program** (requires a JDK):

```bash
javac MirrorFlipImage.java
java MirrorFlipImage
```

**Run the website locally:** open `website/index.html` in a browser, or serve the folder:

```bash
cd website
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Author

Ethan E. Lopez. The Java program was originally written for CPSC 231-01 (MP 1: Mirror Flipping Images) at Chapman University.
