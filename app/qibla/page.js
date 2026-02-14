'use client';
import { useState, useEffect } from 'react';
import './qibla.module.css';

 const Url = 'http://api.aladhan.com/v1/qibla/25.4106386/51.1846025';


   function Page() {
    const [findQibla, setFindQibla] = useState([]);
    
  useEffect(function() {
    async function fetchQibla() {
       try {
         const res = await fetch(Url);
         if(!res) throw new Error('Timing could not been loaded');

          const data = await res.json();

          setFindQibla(data.data);
          console.log(data.data);

       }
       catch (err) {
          console.log('Data Not Found');
        } finally {
       }
      }
     fetchQibla();

  }, [])

    return (
        <>
        <div className='FormRow'>
         Latitude: 
        <span>{findQibla.latitude}</span>
         </div>

         <div className='FormRow'>
           Longitude: 
          <span>{findQibla.longitude}</span>
          </div>

         <div className='FormRow'>
          Direction: 
          <span>{findQibla.direction}</span>
           </div>
           {/* <MyMapComponent /> */}
           </>
        );
}

export default Page;