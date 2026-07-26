import SearchBox from "./SearchBox";
import InfoBox from "./InfoBox";
import { useState } from "react";

export default function WeatherApp() {
    const [weatherInfo, SetWeatherInfo] = useState({
        city : "Chennai",
        temp : 25.05,
        tempMin : 25.05,
        tempMax : 25.05,
        humidity : 47,
        feelsLike : 24.84,
        weather: "haze",
    });

    let updateInfo = (result) => {
        SetWeatherInfo(result);
    }

    return (
        <>
            <div style={{ textAlign: "center" }}>
                <h2>Weather App by Afreen</h2>
                <SearchBox updateInfo={updateInfo}/>
                <InfoBox Info={weatherInfo}/>
            </div>
        </>
    )
}