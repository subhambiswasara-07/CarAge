import React, { useState } from 'react'
import img1 from '../assets/images/img1.jpeg'
import img2 from '../assets/images/img2.jpeg'
import img3 from '../assets/images/img3.jpeg'
import {Over,Over2,Over3} from './Over'
import {Overlay,Overlay2,Overlay3} from './Overlay'

// const second = () => {
// const [isHover,SetHover]=useState(true)
// const [isHover2,SetHover2]=useState(true)
// const [isHover3,SetHover3]=useState(true)

//   return (
//     <div className="Second ">
//       <div className="container sec-section">
//         <div
//           className="first-img sec-div"
//           onMouseEnter={() => SetHover(false)}
//           onMouseLeave={() => SetHover(true)}
//         >
//           {isHover ? <Over /> : <Overlay />}
//         </div>
//         <div
//           className="cen-img sec-div"
//           onMouseEnter={() => SetHover2(false)}
//           onMouseLeave={() => SetHover2(true)}
//         >
//           {isHover2 ? <Over2 /> : <Overlay2 />}
//         </div>
//         <div
//           className="sec-img sec-div"
//           onMouseEnter={() => SetHover3(false)}
//           onMouseLeave={() => SetHover3(true)}
//         >
//           {isHover3 ? <Over3 /> : <Overlay3 />}
//         </div>
//       </div>
//     </div>
//   );
// }

// export default second



const Sec = () => {
  const [isHover, setHover] = useState(true);
  const [isHover2, setHover2] = useState(true);
  const [isHover3, setHover3] = useState(true);

  return (
    <div className="Second" id="cars">
      <div className="container sec-section">
        <div
          className="first-img sec-div"
          onMouseEnter={() => setHover(false)}
          onMouseLeave={() => setHover(true)}
          onTouchStart={() => setHover(true)}
          onTouchEnd={() => setHover(false)}
        >
          {isHover ? <Over /> : <Overlay />}
        </div>

        <div
          className="cen-img sec-div"
          onMouseEnter={() => setHover2(false)}
          onMouseLeave={() => setHover2(true)}
          onTouchStart={() => setHover2(true)}
          onTouchEnd={() => setHover2(false)}
        >
          {isHover2 ? <Over2 /> : <Overlay2 />}
        </div>

        <div
          className="sec-img sec-div"
          onMouseEnter={() => setHover3(false)}
          onMouseLeave={() => setHover3(true)}
          onTouchStart={() => setHover3(true)}
          onTouchEnd={() => setHover3(false)}
        >
          {isHover3 ? <Over3 /> : <Overlay3 />}
        </div>
      </div>
    </div>
  );
};

export default Sec;