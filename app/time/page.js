import './time.module.css';


const Url =
' https://api.aladhan.com/v1/timingsByAddress/19-02-2024?address=Cairo,EGY&method=5';

const city_Url= 'https://countriesnow.space/api/v0.1/countries/capital';


// server component fetches data directly

async function Page() {
  // perform both fetches in parallel
  const [data, dataCity] = await Promise.all([
    fetch(Url).then(res => {
      if (!res.ok) throw new Error('Timings could not load');
      return res.json();
    }),
    fetch(city_Url).then(res => {
      if (!res.ok) throw new Error('Cities could not load');
      return res.json();
    }),
  ]);

  const prayers = data.data.timings;
  const city = dataCity.data[65];

  const now = new Date();
  const options = {
    minute: 'numeric',
    hour: 'numeric',
    day: 'numeric',
    month: 'numeric',
    year: 'numeric',
    weekday: 'long',
  };
  const nowIntl = new Intl.DateTimeFormat('en-GB', options).format(now);

  return (
    <div className="Container">
      <div className="Heading1">Prayer Timings</div>
      <div className="Heading3">
        <span> {city.capital}, {city.name}</span>
        <span>{nowIntl}</span>
      </div>
      <div className='prayerName'>Sunrise: <span>{prayers.Sunrise}</span></div>
      <div className='prayerName'>Fajr: <span>{prayers.Fajr}</span></div>
      <div className='prayerName'>Dhuhr: <span>{prayers.Dhuhr}</span></div>
      <div className='prayerName'>Asr: <span>{prayers.Asr}</span></div>
      <div className='prayerName'>Maghrib: <span>{prayers.Maghrib}</span></div>
      <div className='prayerName'>Sunset: <span>{prayers.Sunset}</span></div>
      <div className='prayerName'>Isha: <span>{prayers.Isha}</span></div>
      <div className='prayerName'>Midnight: <span>{prayers.Midnight}</span></div>
    </div>
  );
}

export default Page;