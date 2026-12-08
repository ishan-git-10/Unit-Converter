# Unit Converter

A modern, responsive unit converter for length, weight, temperature, and speed. Built with Express and EJS, it performs conversions live in the browser with high-precision decimal math — no page reloads, no sign-ups.

## Features

- Live conversion as you type, in both directions
- Four categories: Length, Weight, Temperature, and Speed
- Swap units and copy results with one click
- Dark and light themes with saved preference
- Fully responsive layout with a clean, modern UI
- Proper 404 page and accessible focus states

## Tech Stack

- [Node.js](https://nodejs.org/) + [Express](https://expressjs.com/)
- [EJS](https://ejs.co/) templates
- Vanilla CSS design system
- [jQuery](https://jquery.com/) and [js-big-decimal](https://github.com/royNiladri/js-big-decimal) for client-side conversion
- [Font Awesome](https://fontawesome.com/) icons
- [Google Fonts](https://fonts.google.com/) (Space Grotesk and Manrope)

## Getting Started

### Prerequisites

- Node.js 18 or newer
- npm

### Installation

```bash
git clone https://github.com/ishan-git-10/Unit-Converter.git
cd Unit-Converter
npm install
```

### Run locally

```bash
npm start
```

Open [http://localhost:5500](http://localhost:5500) in your browser. To use a different port:

```bash
PORT=3000 npm start
```

## Routes

| Method | Route            | Description                              |
| ------ | ---------------- | ---------------------------------------- |
| GET    | `/`              | Redirects to `/home`                     |
| GET    | `/home`          | Category selection page                  |
| GET    | `/length`        | Length converter                         |
| GET    | `/weight`        | Weight converter                         |
| GET    | `/temperature`   | Temperature converter                    |
| GET    | `/speed`         | Speed converter                          |
| GET    | `/:entityName`   | Any other value renders the 404 page     |

## Supported Units

| Category    | Units                                            |
| ----------- | ------------------------------------------------ |
| Length      | Centimeter, Meter, Foot, Inch                    |
| Weight      | Gram, Kilogram, Pound, Ounce                     |
| Temperature | Celsius, Fahrenheit, Kelvin                      |
| Speed       | Kilometer/hour, Meter/second, Mile/hour          |

## Project Structure

```
Unit-Converter/
├── app.js                  # Express server and category configuration
├── Procfile                # Process definition for deployment
├── views/
│   ├── home.ejs            # Category selection page
│   ├── convert.ejs         # Converter page
│   ├── failed.ejs          # 404 page
│   └── partials/
│       ├── header.ejs
│       └── footer.ejs
└── public/
    ├── css/styles.css      # Design system and layout
    ├── js/convert.js       # Conversion logic and interactions
    ├── favicon.ico
    ├── favicon.svg
    └── apple-touch-icon.png
```

## Adding a New Category

Categories are defined in the `categories` array in `app.js`:

```js
{
    slug: "volume",
    name: "Volume",
    icon: "fa-flask",
    description: "Convert between common volume units.",
    units: ["Milliliter", "Liter", "Gallon"]
}
```

Add the corresponding conversion branch in `public/js/convert.js` inside `calculate()`.

## Deployment

The included `Procfile` makes the app ready for platforms such as Heroku or Railway:

```
web: node app.js
```

The server listens on `process.env.PORT` when available, falling back to `5500`.

## License

ISC
