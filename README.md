# Simple Client-Side Calculator

A basic arithmetic calculator implemented as a single-page application using plain HTML, CSS, and JavaScript. All calculations are performed client-side, no server required.

## Features

- Addition, subtraction, multiplication, division
- Decimal support
- Clear and delete (backspace) operations
- Keyboard input support
- Clean, responsive UI

## Usage

Open `index.html` in any modern web browser. Click the buttons or use your keyboard:

- `0-9` for digits
- `.` for decimal point
- `+`, `-`, `*`, `/` for operators
- `Enter` or `=` to compute
- `Backspace` to delete last digit
- `Escape` to clear all

## Deployment

Since this is a static site, you can deploy it to any static file hosting service (e.g., GitHub Pages, Netlify, Vercel) or serve it with any HTTP server.

### Using Docker (optional)

A `Dockerfile` is provided to serve the calculator via Nginx. Build and run:

```bash
docker build -t calculator .
docker run -p 8080:80 calculator
```

Then open `http://localhost:8080`.

## Project Structure

```
.
├── index.html        # Main HTML page
├── style.css         # Stylesheet
├── script.js         # JavaScript logic
├── Dockerfile        # Optional containerization
├── .gitignore        # Git ignore file
└── README.md         # This file
```

## Architecture Decision

See [ADR-001](./docs/adr-001.md) (if documented) for the rationale behind using plain HTML/CSS/JS instead of a framework or server-side processing.
