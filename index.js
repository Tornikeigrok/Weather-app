const container = document.querySelector('.container');
const input = document.querySelector('input');
const button = document.querySelector('button');

const weatherDetails = document.querySelector('.weather-details');
const moreDetails = document.querySelector('.more-details');
const cityDisplay = document.getElementById('city');
const msg = document.getElementById('msg');
const msg1 = document.getElementById('nocity');
const wind = document.querySelector('.wind');
const humid = document.querySelector('.humid');

const humidFirstCont = document.querySelector('.humidCont');
const windCont = document.querySelector('.windCont');


async function getData(query) {
  try {
    weatherDetails.innerHTML = '';
    humidFirstCont.innerHTML = '';
    windCont.innerHTML = '';
    moreDetails
    const res = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${query}&units=metric&appid=b428cbc5d89b2ad68dadf4c7a5d492ef`);
    const data = await res.json();
    if(data.cod === "404"){
        msg1.style.display = 'block';
        container.classList.remove('clicked');
         setTimeout(()=>{
      msg1.style.display = 'none';
    },1500)
    }
    const icon = data.weather[0].icon;
     console.log(icon)
    const iconUrl = `https://openweathermap.org/img/wn/${icon}@2x.png`;
    const temp = data.main.temp;
    let convertedTemp = convertCelcius(temp);
    createTemp(convertedTemp, weatherDetails, container);
    createImg(iconUrl, weatherDetails, container);

    let windSpeed = data.wind.speed;
    createSpecificDetails(windSpeed, windCont, wind, moreDetails, container);
    let humidity = data.main.humidity;
    createSpecificDetails(humidity, humidFirstCont, humid, moreDetails, container);
    msg1.style.display = 'none';
  } catch (error) {
    console.error(error)
  }
}


input.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    if(e.target.value === ''){
      msg.style.display = 'block';
      return;
    }
    cityDisplay.innerHTML = e.target.value;
    getData(e.target.value);
    container.classList.add('clicked');
    input.value = ''

  }
})
button.addEventListener('click', () => {
  if(input.value === ''){
      msg.style.display = 'block';
      return;
    }
  container.classList.add('clicked');
  getData(input.value);
  input.value = '';
  msg.style.display = 'none';
})



function createImg(source, container, main) {
  const img = document.createElement('img');
  img.src = source;
  container.appendChild(img);
  main.appendChild(container);
}
function createTemp(temp, container, main) {
  const p = document.createElement('p');
  p.innerHTML = temp + " F";
  container.appendChild(p);
  main.appendChild(container);
}

function createSpecificDetails(source, container, container1, container2, main) {
  const p = document.createElement('p');
  p.innerHTML = source;
  container.appendChild(p);
  container1.appendChild(container);
  container2.appendChild(container1);
  main.appendChild(container2);
}

function convertCelcius(data) {
  return Math.floor((data * 9 / 5) + 32);
}
