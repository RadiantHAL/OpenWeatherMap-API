// ========================================
// SkyFetch Weather Dashboard - Part 4 (FINAL)
// Added localStorage for data persistence
// ========================================

// TODO: Replace 'YOUR_API_KEY_HERE' with your actual OpenWeatherMap API key
const API_KEY = 'YOUR_API_KEY_HERE';
const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

// PART 4: localStorage keys
const RECENT_SEARCHES_KEY = 'recentSearches';
const LAST_CITY_KEY = 'lastCity';
const MAX_RECENT_SEARCHES = 5;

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
        const response = await axios.get(url);
        
        console.log('Weather data received:', response.data);
        
        // Display the weather on the page
        displayWeather(response.data);
        
        // PART 4: Save successful search to localStorage
        saveRecentSearch(city);
        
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
    
    // Create the weather display
    const weatherCard = document.querySelector('.weather-card');
    weatherCard.innerHTML = `
        <div id="weatherDisplay" class="weather-info">
            <h2 id="cityName">${cityName}</h2>
            <div class="temp-container">
                <img id="weatherIcon" src="${iconUrl}" alt="${description}">
                <span id="temperature" class="temperature">${temp}°C</span>
            </div>
            <p id="description" class="description">${description}</p>
        </div>
    `;
    
    // Re-enable search button
    document.getElementById('searchBtn').disabled = false;
}

/**
 * PART 2: Shows loading spinner while fetching data
 */
function showLoading() {
    const weatherCard = document.querySelector('.weather-card');
    weatherCard.innerHTML = `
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
    const weatherCard = document.querySelector('.weather-card');
    
    let errorMessage = 'Something went wrong. Please try again.';
    
    // Check if it's a city not found error
    if (error.response && error.response.status === 404) {
        errorMessage = 'City not found. Please check the spelling and try again.';
    } else if (error.message === 'Network Error') {
        errorMessage = 'Network error. Please check your internet connection.';
    }
    
    weatherCard.innerHTML = `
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
 * PART 4: Load recent searches from localStorage
 * @returns {Array} Array of recent city names
 */
function loadRecentSearches() {
    const stored = localStorage.getItem(RECENT_SEARCHES_KEY);
    return stored ? JSON.parse(stored) : [];
}

/**
 * PART 4: Save a city to recent searches
 * @param {string} city - City name to save
 */
function saveRecentSearch(city) {
    // Convert to title case for consistency
    const cityFormatted = city.charAt(0).toUpperCase() + city.slice(1).toLowerCase();
    
    // Get existing searches
    let recentSearches = loadRecentSearches();
    
    // Remove city if it already exists (to avoid duplicates)
    recentSearches = recentSearches.filter(c => c.toLowerCase() !== cityFormatted.toLowerCase());
    
    // Add to the beginning of the array
    recentSearches.unshift(cityFormatted);
    
    // Keep only the last MAX_RECENT_SEARCHES items
    if (recentSearches.length > MAX_RECENT_SEARCHES) {
        recentSearches = recentSearches.slice(0, MAX_RECENT_SEARCHES);
    }
    
    // Save to localStorage
    localStorage.setItem(RECENT_SEARCHES_KEY, JSON.stringify(recentSearches));
    localStorage.setItem(LAST_CITY_KEY, cityFormatted);
    
    // Update the UI
    displayRecentSearches();
}

/**
 * PART 4: Display recent searches as clickable buttons
 */
function displayRecentSearches() {
    const recentSearches = loadRecentSearches();
    const container = document.getElementById('recentSearchesContainer');
    const searchesDiv = document.getElementById('recentSearches');
    
    if (recentSearches.length === 0) {
        container.style.display = 'none';
        return;
    }
    
    container.style.display = 'block';
    searchesDiv.innerHTML = '';
    
    recentSearches.forEach(city => {
        const button = document.createElement('button');
        button.className = 'recent-city-btn';
        button.textContent = city;
        button.addEventListener('click', () => {
            document.getElementById('cityInput').value = city;
            getWeather(city);
        });
        searchesDiv.appendChild(button);
    });
}

/**
 * PART 4: Load the last searched city automatically
 */
function loadLastCity() {
    const lastCity = localStorage.getItem(LAST_CITY_KEY);
    if (lastCity) {
        console.log('Auto-loading last searched city:', lastCity);
        getWeather(lastCity);
    } else {
        showWelcome();
    }
}

/**
 * Show welcome message when no previous searches
 */
function showWelcome() {
    const weatherCard = document.querySelector('.weather-card');
    weatherCard.innerHTML = `
        <div class="weather-info">
            <h2>Welcome to SkyFetch! 🌤️</h2>
            <p class="description">Search for a city above to get started</p>
        </div>
    `;
}

/**
 * PART 4: Clear all search history
 */
function clearHistory() {
    if (confirm('Are you sure you want to clear your search history?')) {
        localStorage.removeItem(RECENT_SEARCHES_KEY);
        localStorage.removeItem(LAST_CITY_KEY);
        displayRecentSearches();
        showWelcome();
        console.log('Search history cleared');
    }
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
// Event Listeners & Initialization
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
    
    // PART 4: Clear history button
    const clearBtn = document.getElementById('clearHistoryBtn');
    clearBtn.addEventListener('click', clearHistory);
    
    // PART 4: Load recent searches on page load
    displayRecentSearches();
    
    // PART 4: Auto-load last searched city
    loadLastCity();
    
    // Optional: Auto-focus on the input field when page loads
    cityInput.focus();
});


// ========================================
// 🎯 PART 4 (FINAL) CHECKLIST:
// ========================================
// ✅ localStorage integration complete
// ✅ Recent searches saved and displayed
// ✅ Auto-load last searched city
// ✅ Clear history functionality
// ✅ Duplicate prevention
// ✅ Max 5 recent searches
// ✅ Title case formatting
// ✅ Persistent data across sessions
// 
// 📝 YOUR FINAL TASKS:
// 1. Replace 'YOUR_API_KEY_HERE' with your actual API key
// 2. Test all localStorage features
// 3. Test on different browsers
// 4. Commit to 'part-4-storage-deployment' branch
// 5. Deploy to Vercel
// 6. Create final Pull Request
// 7. Record final video presentation
// 8. Celebrate - YOU'RE DONE! 🎉
// ========================================