import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import "./InfoBox.css";
import WbSunnyIcon from "@mui/icons-material/WbSunny";
import ThunderstormIcon from "@mui/icons-material/Thunderstorm";
import SevereColdIcon from "@mui/icons-material/SevereCold";

function InfoBox({ info }) {
  const HOT_URL =
    "https://imgs.search.brave.com/Q6hF3KxVqb39MgkFn_MK1JtUdAEGd96l_J1pvJyyYzM/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvMTE4/MTI0MDkyMC9waG90/by9ob3QtYXJpZC1j/bGltYXRlLWxhbmRz/Y2FwZS5qcGc_cz02/MTJ4NjEyJnc9MCZr/PTIwJmM9TnY5dFZz/ckZRMmx3SnBUZXJr/cTVnQThaUmdVSzZS/WXFsanM5WHBHVkdN/RT0";
  const COLD_URL =
    "https://imgs.search.brave.com/7XDvgQbx1WvdqLUDqzsSTKHGxbhNVCBZnpWsiYTmZXI/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9jb250/ZW50LnBleGVscy5j/b20vaW1hZ2VzL2Nh/bnZhL2FpLWdlbmVy/YXRlZC1hZC9vZmYt/dGhlbWUvY3J5c3Rh/bF9jbGVhcl9taWxr/eV93YXktZnVsbC5q/cGc";
  const RAIN_URL =
    "https://imgs.search.brave.com/y4NBqI2rOTiAnHNKywFISoPX_k62QKmtl-3DsdAHH0Q/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5pc3RvY2twaG90/by5jb20vaWQvMjE4/MzI3Njc0MS9waG90/by9kYXJrLW92ZXJj/YXN0LXNreS13aXRo/LWhlYXZ5LXJhaW4t/YW5kLWxpZ2h0bmlu/Zy1pbnRlbnNlLXdl/YXRoZXItcGhlbm9t/ZW5vbi53ZWJwP2E9/MSZiPTEmcz02MTJ4/NjEyJnc9MCZrPTIw/JmM9SHpkbndlbV9p/bGxfWGVteGktQldD/aHEwcFRvdEpfQWhu/LU5fRi0yOGJscz0";

  return (
    <div className="main">
      <Card sx={{ maxWidth: 345 }}>
        <CardMedia
          sx={{ height: 140 }}
          image={
            info.humidity > 80 ? RAIN_URL : info.temp > 15 ? HOT_URL : COLD_URL
          }
          title="green iguana"
        />
        <CardContent>
          <Typography gutterBottom variant="h5" component="div">
            {info.city}
            {info.humidity > 80 ? (
              <ThunderstormIcon />
            ) : info.temp > 15 ? (
              <WbSunnyIcon />
            ) : (
              <SevereColdIcon />
            )}
          </Typography>
          <Typography
            variant="body2"
            sx={{ color: "text.secondary" }}
            component="div"
          >
            <div>
              <p>Temparature = {info.temp}deg C</p>
              <p>Min temp = {info.tempMin}</p>
              <p>Max temp = {info.tempMax}</p>
              <p>humidity = {info.humidity}</p>
              <p>
                The weather can be described as {info.weather} and it feels like{" "}
                {info.feelsLike}
              </p>
            </div>
          </Typography>
        </CardContent>
      </Card>
    </div>
  );
}

export default InfoBox;
