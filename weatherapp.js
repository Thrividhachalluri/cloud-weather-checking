const apikey="28450b06c5bf17d82306b594ef6d82e2";
const apiUrl="https://api.openweathermap.org/data/2.5/weather?units=metric&q=";


const searchBox=document.querySelector(".search input");
const searchbtn=document.querySelector(".search button");
const weatherIcon=document.querySelector(".weather-icon");

async function checkweather(city){
    const response=await fetch(apiUrl+city+`&appid=${apikey}`);

    if(response.status===404){
        document.querySelector(".error").style.display="block";
         document.querySelector(".weather").style.display="none";
    }else{   
        var data=await response.json();
    // console.log(data);



    document.querySelector(".city").innerHTML=data.name;
    document.querySelector(".temp").innerHTML=Math.round(data.main.temp)+"°C";
    document.querySelector(".humidity").innerHTML=data.main.humidity+"%";
    document.querySelector(".wind").innerHTML=data.wind.speed+ "km/h";

    
    if(data.weather[0].main=="Clouds"){
        weatherIcon.src="./cloud images/clouds.png";
    }else if(data.weather[0].main=="Clear"){
        weatherIcon.src="./cloud images/clear.png";
    }else if(data.weather[0].main=="Rain"){
        weatherIcon.src="./cloud images/rain.png";
   }else if(data.weather[0].main=="Drizzle"){
        weatherIcon.src="./cloud images/drizzle.png";
   }else if(data.weather[0].main=="Mist"){
        weatherIcon.src="./cloud images/mist.png";
   }else if(data.weather[0].main=="Snow"){
        weatherIcon.src="./cloud images/snow.png";
}
document.querySelector(".weather").style.display="block";
document.querySelector(".error").style.display="none";
}
// checkweather();

 }
    
searchbtn.addEventListener("click",()=>{
    checkweather(searchBox.value);
    searchBox.value="";

});
    searchBox.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        checkweather(searchBox.value);
        searchBox.value = "";
    }
});