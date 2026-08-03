import axios from "axios";
import moment from "moment";
import { useEffect, useState } from "react";


export function WeatherApp(){

    const API_KEY = "36471ab1024b163ea740cd5010248ee6";
    const [city] = useState("Hyderabad");
    const URL = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;

    const [today] = useState(new Date());

    const weatherObj ={
        weather:[{description:''}],
        main:{ temp: 0},
        name:''
    }
    const [weather, setWeather] = useState(weatherObj)

    function loadWeatherData(){
        axios.get(URL)
        .then(res=>{
            setWeather(res.data)
        })
    }

    useEffect(()=>{
        loadWeatherData()
    }, [])

    return (
        <div className = "container-fluid p-4">
            <div className = "card"> 
                <div className = "card-header">
                    <div className="fw-b fs-3">{weather.name}</div>
                    <div>{moment(today).format("DD dddd, MMMM YYYY")}</div>
                </div>
                <div className = "card-body">
                    <div className = "fs-1 fw-bold">{weather.main.temp.toFixed(0)}&deg;C</div>
                </div>
                <div className = "card-footer">
                    <div className = "fs-4 fw-bold">{weather.weather[0].description.toUpperCase()}</div>
                </div>
            </div>
        </div>
    )
}