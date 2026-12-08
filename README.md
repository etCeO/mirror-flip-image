# Mirror Flip Image: Java Array Manipulation & Interactive Web Simulation

**Part of Ethan LLM Works — Transforming original code into interactive experiences through AI-assisted development.**

<https://etceo.github.io/mirror-flip-image/>

![Mirror Flip Image web interface showing an original image beside its reflected result](images/interface.png)

Mirror Flip Image explores the relationship between foundational programming concepts and modern browser-based image processing. Originally developed as a Java programming assignment for **CPSC 231-01 at Chapman University**, the project demonstrates horizontal and vertical reflection of a two-dimensional character array using nested loops and index arithmetic.

The project has since evolved into an interactive web application that applies the same reflection principles to actual digital images. Using JavaScript and the HTML5 Canvas API, the website processes image data directly in the browser, enabling users to experiment with reflections, symmetrical compositions, kaleidoscope effects, and repeated image tiling.

This repository brings together two complementary implementations:

| Implementation | Description | Location |
|---|---|---|
| Original Java program | A character-grid demonstration of two-dimensional array manipulation and image reflection | `MirrorFlipImage.java` |
| Interactive web application | A browser-based image manipulation tool that applies reflection algorithms to RGBA pixel data | `website/` |

The website was developed with AI assistance as part of **Ethan LLM Works**, a personal initiative exploring how original programming assignments and scripts can become accessible, interactive software experiences through structured prompt engineering and iterative AI-assisted development.

---

## 1. Project Genesis: The Ethan LLM Works Initiative

### Why Ethan LLM Works?

**Ethan LLM Works** is a self-directed initiative exploring the intersection of traditional programming, large language models (LLMs), prompt engineering, and interactive software development.

The initiative is built around a simple question:

*How can an existing programming assignment or computational concept be transformed into a more accessible, interactive application without losing the logic that makes the original program work?*

Programming coursework often introduces important concepts through relatively small, isolated exercises. These exercises teach students how to reason about algorithms, manipulate data structures, and solve computational problems. However, their original implementations may be limited to terminal output or predefined input.

Ethan LLM Works explores how those foundational concepts can be extended into practical browser-based experiences.

Rather than treating AI as a one-step website generator, the initiative uses existing programs as technical specifications. Their underlying logic is examined, translated into a different programming environment, and incorporated into an application that can be explored through a graphical interface.

### Why Mirror Flip Image?

Mirror Flip Image is a particularly useful case study because its original Java implementation is relatively small, yet its underlying algorithm has applications beyond character arrays.

The original assignment demonstrates how to reverse the order of rows and columns in a two-dimensional `char[][]` structure. In the web application, the same fundamental idea is applied to image pixels stored in an RGBA buffer.

This transition illustrates how a simple computational concept can scale across different forms of data:

- **Java character arrays:** Represent an image as a grid of characters.
- **JavaScript pixel arrays:** Represent an image as a collection of RGBA color values.
- **Canvas rendering:** Translate manipulated pixel data into a visual image.
- **Interactive experimentation:** Extend the original reflection operations into additional symmetrical compositions and image transformations.

The website therefore does more than reproduce the original assignment. It demonstrates how a foundational algorithm can become the basis of a more extensive visual application.

### The development philosophy

The workflow behind Mirror Flip Image follows a structured progression:

1. **Source-code analysis:** Understand the original Java implementation, including its array dimensions, traversal patterns, and index-reversal operations.
2. **Algorithm extraction:** Identify the core reflection operations independently of the original programming language.
3. **Requirements definition:** Establish how the original functionality should behave when applied to uploaded images.
4. **Cross-language translation:** Adapt the array manipulation logic to JavaScript and browser-based pixel data.
5. **Frontend development:** Use AI-assisted workflows to create the upload interface, image previews, transformation controls, and export functionality.
6. **Iterative refinement:** Direct improvements to the interface, image handling, transformation options, and overall usability.
7. **Deployment:** Configure GitHub Actions to publish the static application through GitHub Pages.

The underlying philosophy is that **AI can accelerate the transition from programming concepts to interactive software, but meaningful results still depend on human direction, technical understanding, and validation.**

---

## 2. Original Java Implementation

The original program, [`MirrorFlipImage.java`](MirrorFlipImage.java), was developed for **CPSC 231-01 (MP 1: Mirror Flipping Images)** at Chapman University.

It demonstrates how a two-dimensional character array can represent a simplified image and how nested loops can manipulate its orientation through index arithmetic.

### Representing an image with a 2D array

The Java implementation uses a `char[][]` structure containing a 7-row by 5-column character grid.

Each array element represents one position in the image. When displayed in the console, the characters collectively form a small visual pattern.

This representation provides a simplified way to understand how digital images can be modeled as collections of organized elements.

Although actual digital images contain substantially more information, the underlying concept of accessing and rearranging elements by row and column is shared.

### Core Java methods

| Method | Purpose | Index operation |
|---|---|---|
| `displayImage()` | Prints the character grid, one row at a time | Traverses rows and columns |
| `horizontalMirror()` | Reflects the image vertically across its horizontal axis (top-to-bottom) | Reverses row indices |
| `verticalMirror()` | Reflects the image horizontally across its vertical axis (left-to-right) | Reverses column indices |
| Composition in `main()` | Applies both reflections to produce a 180-degree rotation | Combines the two transformations |

### Horizontal reflection: Top-to-bottom

A horizontal reflection reverses the order of the rows while preserving the position of each character within its row.

For an image with height $H$ and width $W$, the transformation is:

```math
\text{output}[r][c] = \text{input}[H-1-r][c]
```

The output row index determines which original row is selected in reverse order.

For example:

- The first output row receives the last input row.
- The second output row receives the second-to-last input row.
- The process continues until the rows have been reversed.

The column index remains unchanged.

### Vertical reflection: Left-to-right

A vertical reflection reverses the order of the columns while preserving the original row positions.

The corresponding index mapping is:

```math
\text{output}[r][c] = \text{input}[r][W-1-c]
```

The row index remains unchanged, while the column index is calculated from the opposite end of the original row.

This reverses each row independently, producing a left-to-right mirror image.

### Two-pointer index reversal

Both methods demonstrate an important programming technique: using one index that increases from the beginning of an array while another decreases from its final position.

Conceptually:

```java
for (int r = 0; r < height; r++) {
    for (int c = 0; c < width; c++) {
        // Select the corresponding element
        // using a reversed row or column index.
    }
}
```

This is a simplified outline. The actual methods use `while` loops with one index counting down from the last row or column and another counting up from the first.

This approach demonstrates:

- Two-dimensional array traversal.
- Nested-loop iteration.
- Row and column indexing.
- Reverse index calculations.
- Allocating a separate output structure.
- Preserving the original input data.

### 180-degree rotation through composition

The original program also demonstrates how multiple transformations can be combined to create a more complex result.

Applying both reflections produces a 180-degree rotation:

```math
\text{Rotated Image} = \text{verticalMirror}(\text{horizontalMirror}(\text{Image}))
```

The two operations can be composed without requiring a completely separate rotation algorithm.

### Non-mutating transformations

An important characteristic of the original implementation is that each reflection creates a new array for its output rather than modifying the original character grid in place.

This allows the program to display the original image alongside its transformed versions.

It also reinforces an important programming principle: separating input data from generated output can make transformations easier to reason about, compare, and validate.

### What the Java assignment demonstrates

The original program establishes the computational foundation for the entire project:

- Two-dimensional data representation.
- Nested-loop traversal.
- Index reversal.
- Array allocation.
- Non-mutating transformations.
- Composition of simple operations into a more complex transformation.

These concepts become the foundation for the browser-based image processing implementation.

---

## 3. Interactive Web Application

The web version translates the original character-array reflection algorithms into a client-side image manipulation experience.

Instead of operating on individual characters, the application processes the actual color values that make up a digital image.

Built with HTML, CSS, vanilla JavaScript, and the HTML5 Canvas API, the website allows users to upload an image, apply transformations, preview the results, and export the finished composition.

### Image upload and input handling

Users can provide an image through:

- Standard file selection.
- Drag-and-drop upload.
- Built-in sample imagery.

Supported image formats include:

- PNG
- JPG / JPEG
- WebP

The application supports image files up to **15 MB**. Larger image dimensions are scaled down to a maximum of 1200 pixels to make browser-side processing more manageable.

This provides a practical balance between image quality and client-side performance.

### Reflection modes

The website retains the original Java program's core transformations.

| Mode | Description | Java equivalent |
|---|---|---|
| Original | Displays the unmodified image | Original `char[][]` |
| Horizontal | Reverses the vertical order of image rows | `horizontalMirror()` |
| Vertical | Reverses the horizontal order of image columns | `verticalMirror()` |
| Both | Applies both reflections, producing a 180-degree rotation | Composition of both Java methods |

The original assignment's computational logic therefore remains recognizable in the interactive implementation.

### Composition modes

Beyond the original assignment, the website introduces additional ways to experiment with image symmetry.

<details>
<summary>Mirror-half compositions</summary>

**Left-to-right symmetry**

The application uses one half of the image to construct the opposite half, creating a symmetrical composition across the vertical centerline.

**Top-to-bottom symmetry**

The application uses one half of the image to reconstruct the other half across the horizontal centerline.

These operations extend the original reflection concept from reversing an entire image to constructing symmetry from a selected portion of the image.

</details>

<details>
<summary>Four-way kaleidoscope</summary>

The four-way kaleidoscope creates a composition with symmetry across both the horizontal and vertical centerlines.

The image is reflected into four corresponding regions, producing a pattern that resembles a four-quadrant kaleidoscope.

This demonstrates how the original row and column reversal operations can be combined to create more visually complex results.

</details>

<details>
<summary>Reflected image tiling</summary>

The application also supports repeated reflected compositions:

- **2×2 tiling:** Creates four reflected image sections.
- **3×3 tiling:** Creates a nine-section reflected arrangement.

These modes extend the original assignment into a broader exploration of repeated patterns, symmetry, and image composition.

</details>

### Live preview and comparison

The interface presents the original and transformed images side by side.

This allows users to compare the source image with the result without repeatedly downloading files or switching between applications.

The preview updates as transformation options are selected, making the application useful for experimenting with different reflection and composition modes.

### Image export

Once a transformation is complete, users can export the resulting image in three formats:

- PNG
- JPG / JPEG
- WebP

The browser generates the output using Canvas functionality, allowing the transformed image to be saved locally.

### Character-grid demonstration

To maintain a visible connection to the original Java assignment, the website includes a character-grid demonstration.

This feature runs the original-style grid through the ported reflection algorithms, allowing users to see how the same transformations apply to both:

1. A simplified `char[][]` representation.
2. Actual image pixel data.

This connection is central to the project's educational value: the underlying algorithm remains conceptually consistent even though the data representation changes.

### Feedback and accessibility

Additional application features include:

- Formspree-powered feedback submission.
- Form validation and submission success/error messages.
- Responsive layout for desktop and mobile screens.
- Clearly labelled controls and form fields.
- Keyboard-usable interface elements.

---

## 4. Algorithmic Translation: From Character Arrays to RGBA Pixels

The most important technical transition in Mirror Flip Image is the adaptation of two-dimensional array manipulation to actual image data.

The original Java implementation works with individual characters. The web application works with color information stored in a pixel buffer.

### How digital image data is represented

When an image is loaded into an HTML5 Canvas, its pixel information can be accessed through the Canvas API's `ImageData` interface.

Each pixel contains four color components:

| Component | Meaning |
|---|---|
| R | Red intensity |
| G | Green intensity |
| B | Blue intensity |
| A | Alpha transparency |

Each component is represented by a numerical value from 0 to 255.

The four values collectively define one pixel.

For example:

```javascript
[
    255, 0, 0, 255,   // Opaque red pixel
    0, 255, 0, 255,  // Opaque green pixel
    0, 0, 255, 255   // Opaque blue pixel
]
```

This simplified example represents three consecutive pixels.

An actual image contains many more pixels, arranged across its width and height.

### From 2D indexing to a one-dimensional pixel buffer

Although images are visually organized as rows and columns, Canvas image data is stored in a one-dimensional array.

For an image with width $W$, the starting position of a pixel at row $y$ and column $x$ can be calculated as:

```math
\text{index} = (y \times W + x) \times 4
```

The multiplication by four accounts for the RGBA components associated with each pixel.

This means that the same row-and-column relationships used in the Java assignment can be applied to the pixel buffer through an index calculation.

### Horizontal reflection

For a vertical reversal of the image's row order, the destination pixel at $(x,y)$ receives the source pixel at $(x,H-1-y)$.

```math
\text{output}(x,y) = \text{input}(x,H-1-y)
```

The application retains the original Java concept of reversing one dimension while preserving the other.

### Vertical reflection

For a horizontal reversal of each row, the destination pixel at $(x,y)$ receives the source pixel at $(W-1-x,y)$.

```math
\text{output}(x,y) = \text{input}(W-1-x,y)
```

The column position is reversed, while the row remains unchanged.

### The JavaScript implementation

The core reflection algorithms are located in:

[`website/js/reflect.js`](website/js/reflect.js)

This file carries the original two-pointer index-reversal approach into browser-based image processing.

The conceptual relationship is:

| Original Java | Interactive JavaScript |
|---|---|
| `char[][]` | Canvas RGBA pixel buffer |
| Character at `[row][column]` | Pixel at `(x, y)` |
| Reverse row index | Reverse vertical pixel position |
| Reverse column index | Reverse horizontal pixel position |
| New character array | New image-data output |
| `displayImage()` | Canvas rendering and image preview |

The implementation must account for the different data representation, but the underlying transformation remains the same.

### Why the translation matters

This is an example of algorithmic portability.

The original program is not tied to a particular image format or graphical framework. Its central idea is to select elements from reversed row or column positions.

Once the same indexing relationships are understood, they can be adapted to other data structures and environments.

Mirror Flip Image demonstrates that transition:

**A small Java array-manipulation exercise becomes the computational foundation for an interactive raster image manipulation tool.**

---

## 5. Client-Side Privacy and Image Processing

An important design decision in Mirror Flip Image is that image processing happens entirely within the user's browser.

Uploaded images are not sent to an application backend for transformation or storage.

### Local image processing

The browser handles the image workflow:

1. The user selects or drops an image into the application.
2. The browser loads the image locally.
3. The application reads the image data through browser APIs.
4. JavaScript performs the reflection and composition operations.
5. Canvas renders the transformed result.
6. The user exports the image directly from the browser.

The image-processing workflow does not require a remote image-processing service.

### Privacy considerations

- Uploaded images remain within the browser-based processing workflow.
- The application does not upload image files to a project backend.
- No external image-processing API is required.
- Image exports are generated locally through the browser.

The feedback form is a separate feature powered by Formspree. Submitting feedback sends the information entered into that form to the configured form service; this does not mean uploaded image files are submitted with the feedback.

### Why client-side processing?

Processing images in the browser provides several advantages:

- No backend infrastructure is required.
- Users can experiment without creating an account.
- Images do not need to be transferred to a remote processing server.
- The application can be hosted as a static website.
- The same algorithms can be explored without installing additional software.

This architecture is particularly appropriate for a lightweight image manipulation demonstration.

---

## 6. Technology Stack and Application Architecture

Mirror Flip Image intentionally uses browser-native technologies rather than a frontend framework or complex development environment.

| Technology | Purpose |
|---|---|
| Java | Original two-dimensional array manipulation assignment |
| HTML5 | Application structure and interface |
| CSS3 | Layout, styling, and responsive presentation |
| Vanilla JavaScript | Reflection algorithms and application behavior (no frameworks or dependencies) |
| HTML5 Canvas API | Rendering and manipulation of raster image data |
| Canvas `ImageData` | Access to RGBA pixel buffers |
| Formspree | Feedback form submission |
| GitHub Actions | Automated deployment workflow |
| GitHub Pages | Static website hosting |

### File responsibilities

The website separates its core image-processing algorithms from its application interface.

| File | Responsibility |
|---|---|
| `website/index.html` | Main application document |
| `website/css/styles.css` | Styling and responsive layout |
| `website/js/reflect.js` | Reflection and image transformation algorithms |
| `website/js/app.js` | Interface interactions, image handling, previews, exports, and feedback workflow |

This separation helps keep the algorithmic foundation distinct from the user interface.

For example, the reflection file focuses on transforming image data, while the application file manages how users upload images, select operations, view results, and export their work.

---

## 7. Human-AI Collaboration and Development Ethics

Mirror Flip Image is part of an ongoing exploration of AI-assisted development, and transparent attribution is an important part of the project.

The original Java program and the interactive website have different development histories and should be understood separately.

### Original academic contribution

The original Java implementation was developed for CPSC 231-01 at Chapman University.

It provides the original computational foundation:

- The 7×5 character grid.
- Two-dimensional array representation.
- Horizontal and vertical reflection methods.
- Nested-loop traversal.
- Reverse index calculations.
- Composition of reflection operations.

This original coursework is the specification and algorithmic starting point for the website.

### AI-assisted web development

The interactive website was developed with assistance from Claude, an AI assistant by Anthropic.

Claude assisted with generating and refining the website's HTML, CSS, and JavaScript implementation.

The AI-assisted workflow covered:

- Translating the Java reflection algorithms into JavaScript.
- Adapting the logic to RGBA pixel data.
- Developing the image upload and preview interface.
- Implementing reflection and symmetry modes.
- Adding image export functionality.
- Refining the character-grid demonstration.
- Improving layout, responsiveness, and user interactions.

### Human direction and validation

My contribution to the web adaptation focused on requirements, product direction, architectural decisions, review, and deployment.

This included:

- Using the original Java assignment to establish the functional requirements.
- Defining how the original reflection operations should behave in the browser.
- Directing the translation from character-array manipulation to image-pixel manipulation.
- Requesting additional composition modes and interface features.
- Reviewing generated code and the relationship between the original and translated algorithms.
- Iteratively refining the website through structured prompts.
- Configuring the GitHub repository and automated deployment workflow.

The frontend code was AI-assisted and should not be represented as entirely independently hand-written.

### The role of AI in Ethan LLM Works

The objective of Ethan LLM Works is not to present AI-generated code as a substitute for understanding programming.

Instead, it explores how LLMs can help bridge the gap between an existing computational idea and a more complete software experience.

Mirror Flip Image illustrates that approach:

- The original Java program establishes the algorithm.
- Human-defined requirements establish the intended behavior.
- AI assistance accelerates implementation and interface development.
- Human review connects the generated application to the original programming concepts.
- Deployment makes the resulting experience accessible to others.

**The value of AI-assisted development is not simply how quickly code can be generated, but how effectively existing technical knowledge can be translated into useful, understandable, and interactive applications.**

---

## 8. Deployment: GitHub Actions and GitHub Pages

The interactive application is hosted through GitHub Pages.

The repository includes an automated deployment workflow:

[`.github/workflows/pages.yml`](.github/workflows/pages.yml)

The workflow publishes the contents of the `website/` directory, allowing the original Java assignment and the interactive web application to coexist in the same repository.

Because the website is built with static HTML, CSS, and JavaScript, it does not require a separate application server or frontend build process for deployment.

**Live application:** [https://etceo.github.io/mirror-flip-image/](https://etceo.github.io/mirror-flip-image/)

---

## 9. Running the Project Locally

### Requirements

For the original Java application:

- Java Development Kit (JDK).

For the interactive website:

- A modern web browser.
- Optionally, Python 3 or another local static HTTP server.

### Run the Java program

From the repository root:

```bash
javac MirrorFlipImage.java
java MirrorFlipImage
```

The program will display the original character grid and its transformed versions in the terminal.

### Run the website

The website is plain static files, so the simplest option is to open `website/index.html` directly in a browser.

To serve it locally instead, navigate into the website directory:

```bash
cd website
```

Start a local server:

```bash
python3 -m http.server 8000
```

Open the following address in your browser:

```text
http://localhost:8000
```

No package installation or frontend build command is required.

---

## 10. Repository Structure

```text
mirror-flip-image/
│
├── MirrorFlipImage.java          # Original Java assignment
├── README.md
│
├── images/
│   └── interface.png             # Screenshot used in this README
│
├── website/
│   ├── index.html                # Main application document
│   │
│   ├── css/
│   │   └── styles.css            # Application styling
│   │
│   └── js/
│       ├── reflect.js            # Reflection and image algorithms
│       └── app.js                # UI, upload, preview, export, feedback
│
└── .github/
    └── workflows/
        └── pages.yml             # GitHub Pages deployment workflow
```

---

## 11. Future Development Opportunities

Mirror Flip Image provides a foundation for exploring additional image-processing and computational-visualization concepts.

Potential future enhancements include:

- **Additional geometric transformations:** Introduce image rotation at arbitrary angles, scaling, and other coordinate transformations.
- **Pixel-level effects:** Explore grayscale conversion, color inversion, brightness adjustments, and channel manipulation.
- **Advanced symmetry modes:** Add radial symmetry and more configurable kaleidoscope patterns.
- **Transformation chaining:** Allow users to combine multiple operations into a single processing sequence.
- **Interactive parameter controls:** Provide adjustable composition settings and image dimensions.
- **Algorithm visualization:** Display how source pixel coordinates map to destination coordinates during a reflection.
- **Performance improvements:** Explore more efficient processing techniques for larger images.
- **Expanded testing:** Add automated checks for pixel-index mappings, image dimensions, and edge cases such as odd-width and odd-height images.

These possibilities extend the original assignment's central theme: understanding how data structures and coordinate relationships can be used to transform visual information.

---

## 12. Author and Acknowledgment

**Ethan E. Lopez**

Original Java assignment: CPSC 231-01, Chapman University.

Interactive website: Developed with AI assistance from Claude (Anthropic) as part of the Ethan LLM Works initiative.

---

## 13. Closing: From Array Manipulation to Interactive Image Processing

Mirror Flip Image demonstrates how a foundational programming exercise can evolve into a more accessible and interactive software application.

The original Java assignment introduces the computational logic behind image reflection through two-dimensional character arrays, nested loops, and index arithmetic. The browser adaptation carries those same principles into raster image manipulation, using RGBA pixel buffers and the HTML5 Canvas API.

The transition illustrates a broader idea behind Ethan LLM Works: programming concepts do not need to remain confined to the environment in which they were originally introduced.

With a clear understanding of the underlying algorithms, structured requirements, AI-assisted development, and human-led validation, even a relatively small academic exercise can become the foundation for a practical interactive experience.

**From a 7×5 character grid to browser-based image transformations, Mirror Flip Image explores how original programming knowledge can be extended into new applications through thoughtful, transparent, and human-directed AI-assisted development.**
