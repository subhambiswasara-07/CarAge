import React from 'react'
import carvid from '../assets/videos/carvid.mp4'
import Navbar from './Navbar';
import Maintext from './Maintext';

const Full = () => {

  return (
    <div>
     <div className='first '>
        <video className='main-vid' autoPlay muted loop src={carvid}></video>
      

      <div className='landing'>
        <Navbar/>
<Maintext/>
      </div>


     </div>
    </div>
  )
}

export default Full;
