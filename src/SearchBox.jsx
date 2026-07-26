import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import SendIcon from '@mui/icons-material/Send';
import './SearchBox.css'
import { useState } from 'react';

export default function SearchBox({updateInfo}) {
    let [city, setCity] = useState("");
    let [error, setError] = useState(false);
    const API_URL = "https://api.openweathermap.org/data/2.5/weather";
    const API_KEY = "c183df54b27309ea9fb3328233080161";

    
    let getWeatherInfo = async (city) => {
        try{
            let response = await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`);
            let jsonResponse = await response.json();
            console.log(response.status);
            console.log(jsonResponse);
            let result = {
                city : city,
                temp : jsonResponse.main.temp,
                tempMin : jsonResponse.main.temp_min,
                tempMax : jsonResponse.main.temp_max,
                humidity : jsonResponse.main.humidity,
                feelsLike : jsonResponse.main.feels_like,
                weather: jsonResponse.weather[0].description,
            }
            console.log(result);
            return result;
    } catch(err) {
        throw err;
        }
    };

    let handleChange = (event) => {
        setCity(event.target.value);
    }

    let HanldeSubmit = async (event) => {
        try{
            event.preventDefault();
            console.log(city);
            setCity(""); //initialize the value
            setError(false);
            let newInfo = await getWeatherInfo(city);
            updateInfo(newInfo);
        } catch(err){
            setError(true);
        }
    }

    return (
        <>
        <div className='SearchBox'>
            <h3>Search for the weather</h3>
            <TextField id="city" label="City Name" variant="outlined" required value={city} onChange={handleChange} sx={{
                "& .MuiOutlinedInput-root": {
                "& fieldset": {
                    borderColor: "white", // Initial outline
                },
                "&:hover fieldset": {
                    borderColor: "#3783f4", // Hover
                },
                "&.Mui-focused fieldset": {
                    borderColor: "#3783f4", // Focused
                    borderWidth: "2px",
                },
                "& .MuiInputLabel-root": {
                    color: "white",
                },
                    "& .MuiInputLabel-root.Mui-focused": {
                    color: "#7c4dff",
                },
                },
            }}/>
            <br /><br />
            <Button variant="contained" type='submit' endIcon={<SendIcon />} onClick={HanldeSubmit} value={city}></Button>
            {error && <p style={{color: "red"}}>Oops!! No such place exitst</p>}
        </div>
        </>
    )
}



