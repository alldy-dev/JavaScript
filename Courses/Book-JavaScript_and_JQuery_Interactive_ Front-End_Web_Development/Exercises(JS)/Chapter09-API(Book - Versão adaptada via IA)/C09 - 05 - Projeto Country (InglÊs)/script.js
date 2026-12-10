const zipCode = document.getElementById('zipCode');
const search = document.getElementById('search');
const result = document.getElementById('result');

function aboutErro() {
    if (/^\d{5}$/.test(zipCode.value.trim()) === false) {
        result.innerHTML = `
            <p>The field must have five numbers, example: 90210:</p>
            <ul>
                <li>Can't be empty</li>
                <li>Can't be only letters</li>
                <li>Can't be fewer or more than five numbers</li>
            </ul>
        `
        return false;
    }
}

function codeRange(status) {
    if (status >= 100 && status <= 199) {
        return 'ℹ️ Informational';
    } else if (status >= 200 && status <= 299) {
        return '✅ Success';
    } else if (status >= 300 && status <= 399) {
        return '↪️ Redirection';
    } else if (status >= 400 && status <= 499) {
        return '❌ Client error';
    } else if (status >= 500 && status <= 599) {
        return '🔥 Server error';
    } else {
        return '❓ Unknown status';
    }
}

async function findAddress(event) {
    try {
        event.preventDefault();
        result.innerHTML = "";
        
        if (aboutErro() === false) {
            return;
        }
    
        const answer = await fetch(`https://api.zippopotam.us/us/${zipCode.value.trim()}`);
       
    
       if (!answer.ok) {
            throw new Error(`Problem: ${codeRange(answer.status)}`);
       }
    
       const data = await answer.json();
    
       const loop = data.places.map(keys => `
           <h2>City: ${keys['place name']}</h2>
           <h5>State: ${keys.state} (${keys['state abbreviation']})</h5>
    
           <h4>Country: United States</h4>
           <h4>Latitude: ${keys.latitude}</h4>
           <h4>Longitude: ${keys.longitude}</h4>
        `);
        result.innerHTML = loop;
    } catch (error) {
        result.textContent = "Problem. Try again!"
        console.error(error);
    }
}

search.addEventListener('click', findAddress);