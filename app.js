// ========================================
// SkyFetch Weather Dashboard - Part 2
// Updated with Async/Await & User Interaction
// ========================================

// TODO: Replace 'YOUR_API_KEY_HERE' with your actual OpenWeatherMap API key
const API_KEY = 'YOUR_API_KEY_HERE';
const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

/**
 * PART 2: Refactored to use async/await instead of .then()
 * Fetches weather data for a given city
 * @param {string} city - The name of the city
 */
async function getWeather(city) {
    // TODO: Build the complete API URL
    const url = `${BASE_URL}?q=${city}&appid=${API_KEY}&units=metric`;
    
    // Show loading state
    showLoading();
    
    try {
        // TODO: Use await to wait for the API response
        // This is cleaner than .then()!
        const response = await axios.get(url);
        
        console.log('Weather data received:', response.data);
        
        // Display the weather on the page
        displayWeather(response.data);
        
    } catch (error) {
        // Handle errors (city not found, network issues, etc.)
        console.error('Error fetching weather:', error);
        showError(error);
    }
}

/**
 * Displays weather data on the webpage
 * @param {object} data - Weather data from the API
 */
function displayWeather(data) {
    // Extract data from the response
    const cityName = data.name;
    const temp = Math.round(data.main.temp);
    const description = data.weather[0].description;
    const iconCode = data.weather[0].icon;
    const iconUrl = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
    
    // Update the DOM
    document.getElementById('cityName').textContent = cityName;
    document.getElementById('temperature').textContent = `${temp}°C`;
    document.getElementById('description').textContent = description;
    
    const iconElement = document.getElementById('weatherIcon');
    iconElement.src = iconUrl;
    iconElement.alt = description;
    iconElement.style.display = 'block';
    
    // Clear any previous error messages
    const errorDiv = document.querySelector('.error-message');
    if (errorDiv) {
        errorDiv.remove();
    }
}

/**
 * PART 2: Shows loading spinner while fetching data
 */
function showLoading() {
    const weatherDisplay = document.getElementById('weatherDisplay');
    weatherDisplay.innerHTML = `
        <div class="spinner"></div>
        <p class="description">Loading weather data...</p>
    `;
    
    // Disable search button while loading
    document.getElementById('searchBtn').disabled = true;
}

/**
 * PART 2: Displays error message when something goes wrong
 * @param {object} error - Error object from axios
 */
function showError(error) {
    const weatherDisplay = document.getElementById('weatherDisplay');
    
    let errorMessage = 'Something went wrong. Please try again.';
    
    // Check if it's a city not found error
    if (error.response && error.response.status === 404) {
        errorMessage = 'City not found. Please check the spelling and try again.';
    } else if (error.message === 'Network Error') {
        errorMessage = 'Network error. Please check your internet connection.';
    }
    
    weatherDisplay.innerHTML = `
        <div class="error-message">
            <strong>❌ Oops!</strong>
            <p>${errorMessage}</p>
        </div>
        <p class="description">Try searching for a different city</p>
    `;
    
    // Re-enable search button
    document.getElementById('searchBtn').disabled = false;
}

/**
 * PART 2: Handles search button click
 */
function handleSearch() {
    const cityInput = document.getElementById('cityInput');
    const city = cityInput.value.trim();
    
    // Validate input
    if (city === '') {
        alert('Please enter a city name!');
        return;
    }
    
    // Fetch weather for the entered city
    getWeather(city);
    
    // Optional: Clear the input after search
    // cityInput.value = '';
}

// ========================================
// PART 2: Event Listeners
// ========================================

// Wait for the DOM to fully load
document.addEventListener('DOMContentLoaded', function() {
    
    // Search button click event
    const searchBtn = document.getElementById('searchBtn');
    searchBtn.addEventListener('click', handleSearch);
    
    // Enter key press event in the input field
    const cityInput = document.getElementById('cityInput');
    cityInput.addEventListener('keypress', function(event) {
        if (event.key === 'Enter') {
            handleSearch();
        }
    });
    
    // Optional: Auto-focus on the input field when page loads
    cityInput.focus();
});


// ========================================
// 🎯 PART 2 CHECKLIST:
// ========================================
// ✅ Refactored fetchWeather to async/await (now called getWeather)
// ✅ Added try-catch for error handling
// ✅ Created showLoading() function
// ✅ Created showError() function
// ✅ Added search button event listener
// ✅ Added Enter key support
// ✅ Input validation
// ✅ Button disabled during loading
// ✅ User-friendly error messages
// 
// 📝 YOUR TASKS:
// 1. Replace 'YOUR_API_KEY_HERE' with your actual API key
// 2. Test search functionality with different cities
// 3. Test error handling with invalid city names
// 4. Verify loading spinner appears
// 5. Make sure Enter key works
// 6. Commit to 'part-2-user-interaction' branch
// 7. Create Pull Request
// 8. Record video explanation
// ========================================