import readline from 'readline';
import util from 'util';

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});

const question = util.promisify(rl.question).bind(rl);

async function getApiKey() {
    const apiKey = await question('Masukkan API Key: ');
    return apiKey.trim();
}

async function getWeatherForecast(api) {
    const baseUrl = `https://api.openweathermap.org/data/2.5/forecast?q=Jakarta,ID&appid=${api}&units=metric`;

    try {
        const response = await fetch(baseUrl);
        const data = await response.json();

        if (!response.ok) {
            throw new Error(`Status: ${response.status} - ${data.message}`);
        }

        if (!data.list || data.list.length === 0) {
            console.log("Data tidak ditemukan:", data);
            return;
        }

        const dailyMap = {};
        for (const entry of data.list) {
            const date = new Date(entry.dt * 1000);
            const dateStr = date.toISOString().split('T')[0];
            const hour = date.getHours();

            if (!dailyMap[dateStr]) {
                dailyMap[dateStr] = entry;
            } else {
                const existingHour = new Date(dailyMap[dateStr].dt * 1000).getHours();
                if (Math.abs(hour - 12) < Math.abs(existingHour - 12)) {
                    dailyMap[dateStr] = entry;
                }
            }
        }

        const days = Object.entries(dailyMap).slice(0, 5);

        console.log('\nWeather Forecast:');
        for (const [, entry] of days) {
            const date = new Date(entry.dt * 1000);
            const label = date.toLocaleDateString('en-US', {
                weekday: 'short',
                day: '2-digit',
                month: 'short',
                year: 'numeric',
            });
            const temp = entry.main.temp.toFixed(2);
            console.log(`${label}: ${temp}°C `);
        }

    } catch (error) {
        console.error('Error:', error.message);
    }
}

async function main() {
    const apiKey = await getApiKey();
    await getWeatherForecast(apiKey);
    rl.close();
}

main();