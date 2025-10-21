// Configuração da API
const API_KEY = '81053f1d04a403177c90dd36d55f0a5f'; // Sua chave da OpenWeatherMap
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

// Elementos do DOM
const elements = {
    cityInput: document.getElementById('city-input'),
    searchBtn: document.getElementById('search-btn'),
    locationBtn: document.getElementById('location-btn'),
    themeIcon: document.getElementById('theme-icon'),
    loading: document.getElementById('loading'),
    mainWeather: document.getElementById('main-weather'),
    errorMessage: document.getElementById('error-message'),
    
    // Weather data elements
    cityName: document.getElementById('city-name'),
    country: document.getElementById('country'),
    dateTime: document.getElementById('date-time'),
    weatherIcon: document.getElementById('weather-icon'),
    temperature: document.getElementById('temperature'),
    weatherDesc: document.getElementById('weather-desc'),
    feelsLike: document.querySelector('#feels-like span'),
    visibility: document.getElementById('visibility'),
    humidity: document.getElementById('humidity'),
    windSpeed: document.getElementById('wind-speed'),
    pressure: document.getElementById('pressure'),
    
    // Forecast containers
    hourlyContainer: document.getElementById('hourly-container'),
    dailyContainer: document.getElementById('daily-container')
};

// Estado da aplicação
let currentWeatherData = null;
let isDarkTheme = false;

// Backgrounds fixos: Praia (modo claro) e Aurora Boreal (modo escuro)

// Inicialização
document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
    setupEventListeners();
    updateDateTime();
    setInterval(updateDateTime, 60000); // Atualiza a cada minuto
});

// Configuração inicial
function initializeApp() {
    // Verificar tema salvo
    const savedTheme = localStorage.getItem('weatherApp-theme');
    if (savedTheme === 'dark') {
        toggleTheme();
    }
    
    // Ocultar elementos inicialmente
    elements.errorMessage.classList.remove('show');
    elements.mainWeather.style.display = 'none';
    elements.loading.classList.remove('show');
    
    // Remover carregamento automático para não interferir na busca
    console.log('🚀 App inicializado - pronto para busca manual');
}

// Event Listeners
function setupEventListeners() {
    console.log('🎯 Configurando event listeners...');
    console.log('🔍 Elementos encontrados:', {
        searchBtn: !!elements.searchBtn,
        cityInput: !!elements.cityInput,
        locationBtn: !!elements.locationBtn,
        themeIcon: !!elements.themeIcon
    });
    
    if (elements.searchBtn) {
        elements.searchBtn.addEventListener('click', () => {
            console.log('🔘 Botão de busca clicado');
            handleSearch();
        });
    } else {
        console.error('❌ Botão de busca não encontrado!');
    }
    
    elements.cityInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            console.log('⌨️ Enter pressionado na busca');
            handleSearch();
        }
    });
    
    elements.locationBtn.addEventListener('click', () => {
        console.log('📍 Botão de localização clicado');
        getCurrentLocationWeather();
    });
    
    elements.themeIcon.addEventListener('click', () => {
        console.log('🌙 Botão de tema clicado');
        toggleTheme();
    });
    
    console.log('✅ Event listeners configurados');
}

// Backgrounds são definidos via CSS - Praia (claro) e Aurora Boreal (escuro)

// Alternar tema
function toggleTheme() {
    isDarkTheme = !isDarkTheme;
    document.body.classList.toggle('dark-theme', isDarkTheme);
    elements.themeIcon.className = isDarkTheme ? 'fas fa-sun' : 'fas fa-moon';
    localStorage.setItem('weatherApp-theme', isDarkTheme ? 'dark' : 'light');
}

// Atualizar data e hora
function updateDateTime() {
    const now = new Date();
    const options = {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    };
    elements.dateTime.textContent = now.toLocaleDateString('pt-BR', options);
}

// Buscar por cidade
async function handleSearch() {
    const city = elements.cityInput.value.trim();
    console.log('🔍 Buscando cidade:', city);
    
    if (!city) {
        console.log('❌ Nenhuma cidade digitada');
        return;
    }
    
    console.log('🌍 Chamando getWeatherByCity para:', city);
    await getWeatherByCity(city);
    elements.cityInput.value = '';
}

// Obter localização atual
function getCurrentLocationWeather() {
    if (!navigator.geolocation) {
        showError('Geolocalização não é suportada por este navegador.');
        return;
    }
    
    showLoading(true);
    
    navigator.geolocation.getCurrentPosition(
        async (position) => {
            const { latitude, longitude } = position.coords;
            await getWeatherByCoords(latitude, longitude);
        },
        (error) => {
            showLoading(false);
            let message = 'Erro ao obter localização.';
            switch (error.code) {
                case error.PERMISSION_DENIED:
                    message = 'Permissão de localização negada.';
                    break;
                case error.POSITION_UNAVAILABLE:
                    message = 'Localização indisponível.';
                    break;
                case error.TIMEOUT:
                    message = 'Tempo limite para obter localização.';
                    break;
            }
            showError(message);
        }
    );
}

// Buscar clima por coordenadas
async function getWeatherByCoords(lat, lon) {
    try {
        showLoading(true);
        
        const [currentWeather, forecast] = await Promise.all([
            fetch(`${BASE_URL}/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric&lang=pt_br`),
            fetch(`${BASE_URL}/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric&lang=pt_br`)
        ]);
        
        if (!currentWeather.ok || !forecast.ok) {
            const errorMsg = !currentWeather.ok ? 
                `Erro na API: ${currentWeather.status} - ${currentWeather.statusText}` : 
                `Erro na previsão: ${forecast.status} - ${forecast.statusText}`;
            throw new Error(errorMsg);
        }
        
        const weatherData = await currentWeather.json();
        const forecastData = await forecast.json();
        
        updateWeatherDisplay(weatherData, forecastData);
        
    } catch (error) {
        console.error('Erro:', error);
        if (error.message.includes('401') || error.message.includes('Unauthorized')) {
            showError('API Key inválida ou inativa. Aguarde até 2h para ativação ou use dados de demonstração.');
            // Carregar dados de demonstração após 2 segundos
            setTimeout(() => {
                loadDemoData();
            }, 2000);
        } else {
            showError(error.message || 'Erro ao carregar dados meteorológicos. Verifique sua conexão e API key.');
        }
    } finally {
        showLoading(false);
    }
}

// Buscar clima por cidade
async function getWeatherByCity(city) {
    try {
        showLoading(true);
        
        const weatherUrl = `${BASE_URL}/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric&lang=pt_br`;
        const forecastUrl = `${BASE_URL}/forecast?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric&lang=pt_br`;
        
        console.log('🌍 API Key:', API_KEY);
        console.log('🌍 Fazendo requisição para:', weatherUrl);
        
        const [currentWeather, forecast] = await Promise.all([
            fetch(weatherUrl),
            fetch(forecastUrl)
        ]);
        
        console.log('🌍 Status da resposta:', currentWeather.status, currentWeather.statusText);
        
        if (!currentWeather.ok) {
            if (currentWeather.status === 404) {
                throw new Error('Cidade não encontrada');
            }
            if (currentWeather.status === 401) {
                throw new Error(`Erro 401: API Key inválida ou inativa. Verifique sua chave: ${API_KEY}`);
            }
            throw new Error(`Erro ${currentWeather.status}: ${currentWeather.statusText}`);
        }
        
        const weatherData = await currentWeather.json();
        const forecastData = await forecast.json();
        
        updateWeatherDisplay(weatherData, forecastData);
        
    } catch (error) {
        console.error('Erro:', error);
        if (error.message.includes('401') || error.message.includes('Unauthorized')) {
            showError('API Key inválida ou inativa. Aguarde até 2h para ativação ou use dados de demonstração.');
            // Carregar dados de demonstração após 2 segundos
            setTimeout(() => {
                loadDemoData();
            }, 2000);
        } else {
            showError(error.message || 'Erro ao carregar dados meteorológicos.');
        }
    } finally {
        showLoading(false);
    }
}

// Atualizar display do clima
function updateWeatherDisplay(weatherData, forecastData) {
    console.log('🎨 Atualizando display com dados:', weatherData.name, weatherData.main.temp + '°C');
    currentWeatherData = weatherData;
    
    // Não trocar background ao pesquisar cidades - manter imagem fixa
    // setRandomBackground();
    
    // Informações principais
    console.log('📍 Atualizando cidade para:', weatherData.name);
    elements.cityName.textContent = weatherData.name;
    elements.country.textContent = weatherData.sys.country;
    elements.temperature.textContent = Math.round(weatherData.main.temp);
    elements.weatherDesc.textContent = weatherData.weather[0].description;
    elements.feelsLike.textContent = `${Math.round(weatherData.main.feels_like)}°C`;
    
    // Ícone do clima
    const iconCode = weatherData.weather[0].icon;
    elements.weatherIcon.src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
    elements.weatherIcon.alt = weatherData.weather[0].description;
    
    // Detalhes do clima
    elements.visibility.textContent = `${(weatherData.visibility / 1000).toFixed(1)} km`;
    elements.humidity.textContent = `${weatherData.main.humidity}%`;
    elements.windSpeed.textContent = `${Math.round(weatherData.wind.speed * 3.6)} km/h`;
    elements.pressure.textContent = `${weatherData.main.pressure} hPa`;
    
    // Previsões
    updateHourlyForecast(forecastData);
    updateDailyForecast(forecastData);
    
    // Mostrar conteúdo principal
    elements.mainWeather.style.display = 'block';
    elements.errorMessage.classList.remove('show');
}

// Atualizar previsão por hora
function updateHourlyForecast(forecastData) {
    elements.hourlyContainer.innerHTML = '';
    
    // Pegar as próximas 8 previsões (24 horas)
    const hourlyData = forecastData.list.slice(0, 8);
    
    hourlyData.forEach(item => {
        const time = new Date(item.dt * 1000);
        const hourlyItem = createHourlyItem(
            time.getHours(),
            item.weather[0].icon,
            Math.round(item.main.temp)
        );
        elements.hourlyContainer.appendChild(hourlyItem);
    });
}

// Criar item da previsão por hora
function createHourlyItem(hour, icon, temp) {
    const div = document.createElement('div');
    div.className = 'hourly-item';
    
    div.innerHTML = `
        <div class="time">${hour}:00</div>
        <img src="https://openweathermap.org/img/wn/${icon}.png" alt="Weather">
        <div class="temp">${temp}°</div>
    `;
    
    return div;
}

// Atualizar previsão de 5 dias
function updateDailyForecast(forecastData) {
    elements.dailyContainer.innerHTML = '';
    
    // Agrupar por dia
    const dailyData = groupForecastByDay(forecastData.list);
    
    // Pegar os próximos 5 dias
    const days = Object.keys(dailyData).slice(0, 5);
    
    days.forEach(day => {
        const dayData = dailyData[day];
        const date = new Date(day);
        const dayName = date.toLocaleDateString('pt-BR', { weekday: 'long' });
        
        // Calcular temperaturas máxima e mínima
        const temps = dayData.map(item => item.main.temp);
        const maxTemp = Math.round(Math.max(...temps));
        const minTemp = Math.round(Math.min(...temps));
        
        // Pegar o ícone mais comum do dia
        const icons = dayData.map(item => item.weather[0].icon);
        const mostCommonIcon = getMostCommon(icons);
        
        // Pegar descrição mais comum
        const descriptions = dayData.map(item => item.weather[0].description);
        const mostCommonDesc = getMostCommon(descriptions);
        
        const dailyItem = createDailyItem(
            dayName,
            mostCommonIcon,
            mostCommonDesc,
            maxTemp,
            minTemp
        );
        
        elements.dailyContainer.appendChild(dailyItem);
    });
}

// Agrupar previsões por dia
function groupForecastByDay(forecastList) {
    const grouped = {};
    
    forecastList.forEach(item => {
        const date = new Date(item.dt * 1000);
        const dayKey = date.toDateString();
        
        if (!grouped[dayKey]) {
            grouped[dayKey] = [];
        }
        
        grouped[dayKey].push(item);
    });
    
    return grouped;
}

// Obter item mais comum em array
function getMostCommon(arr) {
    const counts = {};
    arr.forEach(item => {
        counts[item] = (counts[item] || 0) + 1;
    });
    
    return Object.keys(counts).reduce((a, b) => 
        counts[a] > counts[b] ? a : b
    );
}

// Criar item da previsão diária
function createDailyItem(day, icon, description, maxTemp, minTemp) {
    const div = document.createElement('div');
    div.className = 'daily-item';
    
    div.innerHTML = `
        <div class="day">${day}</div>
        <div class="weather-info">
            <img src="https://openweathermap.org/img/wn/${icon}.png" alt="Weather">
            <div class="description">${description}</div>
        </div>
        <div class="temps">
            <span class="high">${maxTemp}°</span>
            <span class="low">${minTemp}°</span>
        </div>
    `;
    
    return div;
}

// Mostrar/ocultar loading
function showLoading(show) {
    elements.loading.classList.toggle('show', show);
    if (show) {
        elements.mainWeather.style.display = 'none';
        elements.errorMessage.classList.remove('show');
    }
}

// Mostrar erro
function showError(message) {
    elements.errorMessage.querySelector('p').textContent = message;
    elements.errorMessage.classList.add('show');
    elements.mainWeather.style.display = 'none';
    elements.loading.classList.remove('show');
}

// Função para demonstração (dados mock)
function loadDemoData() {
    console.log('🎭 Carregando dados de demonstração...');
    
    const mockWeatherData = {
        name: 'São Paulo',
        sys: { country: 'BR' },
        main: {
            temp: 24,
            feels_like: 27,
            humidity: 68,
            pressure: 1015
        },
        weather: [{
            description: 'céu limpo',
            icon: '01d'
        }],
        visibility: 10000,
        wind: { speed: 3.8 }
    };
    
    const mockForecastData = {
        list: Array.from({ length: 40 }, (_, i) => ({
            dt: Date.now() / 1000 + (i * 3 * 3600),
            main: {
                temp: 20 + Math.random() * 10
            },
            weather: [{
                icon: ['01d', '02d', '03d', '04d', '09d', '10d', '11d', '13d', '50d'][Math.floor(Math.random() * 9)],
                description: 'tempo bom'
            }]
        }))
    };
    
    updateWeatherDisplay(mockWeatherData, mockForecastData);
}

// API Key configurada - aplicativo pronto para uso!

// Função de teste manual - chame no console: testAPI()
window.testAPI = async function() {
    try {
        const testUrl = `${BASE_URL}/weather?q=London&appid=${API_KEY}&units=metric`;
        console.log('🧪 Testando URL:', testUrl);
        
        const response = await fetch(testUrl);
        console.log('🧪 Status:', response.status, response.statusText);
        
        if (response.ok) {
            const data = await response.json();
            console.log('✅ Sucesso! Dados:', data);
            return data;
        } else {
            console.log('❌ Erro:', response.status, response.statusText);
            const errorText = await response.text();
            console.log('❌ Detalhes do erro:', errorText);
        }
    } catch (error) {
        console.log('❌ Erro de rede:', error);
    }
};

// Função para testar busca manual - chame no console: testSearch('Rio de Janeiro')
window.testSearch = function(city) {
    console.log('🔍 Testando busca para:', city);
    elements.cityInput.value = city;
    handleSearch();
};
