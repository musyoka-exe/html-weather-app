# Weather App

A simple, responsive web application that displays current weather information for any city using the OpenWeatherMap API.

## Table of Contents
- [Overview](#overview)
- [Features](#features)
- [Installation](#installation)
- [Configuration](#configuration)
- [Usage](#usage)
- [Project Structure](#project-structure)
- [How It Works](#how-it-works)
- [API Integration](#api-integration)
- [Styling](#styling)
- [Troubleshooting](#troubleshooting)
- [Credits](#credits)
- [License](#license)

## Overview

The Weather App is a client-side web application built with HTML, CSS, and vanilla JavaScript. It allows users to search for weather information by city name and displays the current temperature, weather description, and weather icon.

### Features
- Search for weather by city name
- Displays current temperature in Celsius
- Shows weather condition description
- Visual weather icon representation
- Responsive design for different screen sizes
- Clean and intuitive user interface

## Installation

1. Clone or download this repository to your local machine
2. Extract the files to your desired directory
3. Open `index.html` in your preferred web browser

Alternatively, you can directly open the files using a live server if you're using a code editor like VS Code.

## Configuration

Before using the application, you need to configure the OpenWeatherMap API key:

1. Visit [OpenWeatherMap](https://openweathermap.org/api) and sign up for a free account
2. Navigate to the API keys section and copy your API key
3. Open `script.js` in a text editor
4. Find the line with `const apiKey = 'your_api_key_here';`
5. Replace `'your_api_key_here'` with your actual API key
6. Save the file

```javascript
const apiKey = 'your_actual_api_key_here'; // Replace with your OpenWeatherMap API key
```

## Usage

1. Make sure you have configured your API key as described above
2. Open `index.html` in your web browser
3. Enter a city name in the input field (e.g., "London", "New York", "Tokyo")
4. Click the "Get Weather" button
5. View the weather information displayed below the form

The application will show:
- City name
- Current temperature in Celsius
- Weather description (e.g., "clear sky", "few clouds")
- Weather icon representing current conditions

## Project Structure

```
WeatherApp/
├── index.html          # Main HTML file containing the UI structure
├── script.js           # JavaScript file handling API requests and DOM manipulation
├── style.css           # CSS file defining the application's styling
└── README.md           # Documentation (this file)
```

## How It Works

### HTML Structure (`index.html`)
The HTML file contains:
- A header with the application title
- A form with an input field for city name and submit button
- A results div that displays weather information
- Basic semantic HTML elements for accessibility

### JavaScript Functionality (`script.js`)
The JavaScript file handles:

#### Event Handling
- Prevents the default form submission behavior using `event.preventDefault()`
- Listens for form submission events

#### Input Validation
- Trims whitespace from the city input
- Checks if the input is empty and provides appropriate feedback

#### API Request
- Constructs the API URL with the city name and API key
- Makes a fetch request to the OpenWeatherMap API
- Processes the JSON response and extracts relevant weather data

#### DOM Manipulation
- Updates the temperature display element
- Updates the weather description element
- Updates the city name display
- Sets the weather icon source based on the API response

#### Error Handling
- Catches and logs API errors
- Displays user-friendly error messages

### CSS Styling (`style.css`)
The stylesheet provides:
- Responsive layout with centered content
- Clean, modern styling with appropriate spacing
- Visual feedback for interactive elements (hover effects)
- Consistent typography and color scheme
- Mobile-friendly design

## API Integration

The application integrates with the OpenWeatherMap API to retrieve current weather data. The API endpoint used is:

```
https://api.openweathermap.org/data/2.5/weather?q={city}&appid={apiKey}&units=metric
```

### Parameters
- `q`: City name provided by the user
- `appid`: Your OpenWeatherMap API key
- `units`: Set to "metric" to receive temperature in Celsius

### Response Data Used
- `data.main.temp`: Current temperature
- `data.weather[0].description`: Weather condition description
- `data.name`: City name
- `data.weather[0].icon`: Icon code for weather visualization

## Styling

The application uses a clean, minimalist design with:
- Light gray background for the page
- White card-like containers for content
- Blue accent color for buttons
- Clear typography hierarchy
- Proper spacing and alignment
- Responsive design that adapts to different screen sizes
- Visual feedback on interactive elements

## Troubleshooting

### Common Issues and Solutions

#### API Key Not Working
- Ensure you've replaced `'your_api_key_here'` with your actual API key
- Verify that your API key is valid and hasn't expired
- Check that you haven't exceeded your API call limits

#### No Weather Data Showing
- Double-check the spelling of the city name
- Ensure you're connected to the internet
- Verify that CORS isn't being blocked by your browser (if running locally)

#### Console Errors
- Open browser developer tools (F12) to view detailed error messages
- Check for typos in the JavaScript code
- Ensure all HTML elements have correct IDs that match those in the JavaScript

#### Weather Icons Not Loading
- Verify that the icon URL construction is working properly
- Check the browser network tab for failed requests
- Ensure the API is returning a valid icon code

### Browser Compatibility
The application is compatible with modern browsers including:
- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## Credits

- Weather data provided by [OpenWeatherMap](https://openweathermap.org/)
- Built with HTML, CSS, and vanilla JavaScript

## License

This project is available as-is without warranty under the MIT License, though it's intended for educational purposes. The use of the OpenWeatherMap API is subject to their terms of service.