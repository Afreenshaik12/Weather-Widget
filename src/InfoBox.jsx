import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import AcUnitIcon from '@mui/icons-material/AcUnit';//cold icon
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';//rain
import WbSunnyIcon from '@mui/icons-material/WbSunny';//hot
import "./InfoBox.css";


export default function InfoBox({Info}) {
    const INIT_URL = "https://images.unsplash.com/photo-1750600862513-3b2cd722e296?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
    const HOT_URL = "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=80";
    const COLD_URL = "https://images.unsplash.com/photo-1482192596544-9eb780fc7f66?auto=format&fit=crop&w=1000&q=80";
    const RAIN_URL = "https://images.unsplash.com/photo-1515694346937-94d85e41e6f0?auto=format&fit=crop&w=1000&q=80";


    return (
        <div className="InfoBox">
            <div className='cardContainer'>
            <Card sx={{ maxWidth: 345 }}>
            <CardMedia
                // component="img"
                // alt="green iguana"
                // height="140"
                sx = {{ height: 140 }}
                image={Info.humidity > 80 ? RAIN_URL : Info.temp > 25 ? HOT_URL : COLD_URL}
            />
            <CardContent>
                <Typography gutterBottom variant="h5" component="div">
                    <div>
                        <p>
                            {Info.city}&nbsp;&nbsp;
                            {Info.humidity > 80 ? <ThunderstormIcon/> : Info.temp > 25 ? <WbSunnyIcon/> : <AcUnitIcon/>}
                        </p>
                    </div>
                
                </Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary' }} component={"span"}>
                    <div>Temperature = {Info.temp}</div>
                    <div>Humidity = {Info.humidity}</div>
                    <p>Min Temp = {Info.tempMin}</p>
                    <p>Max Temp = {Info.tempMax}</p>
                    <p>The weather can be described as <i>{Info.weather}</i> and feels like {Info.feelsLike}</p>
                </Typography>
            </CardContent>
            
         </Card>
        </div>
        </div>
    )
}