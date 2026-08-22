import React, { useState } from 'react'
import { View1 , View2 } from './View';

const Four = () => {
  const [isView,SetView]=useState(true)
  
  return (
    <div className="Four">
      <div className="container four-inn">
        <div
          className="four-left"
          onMouseEnter={() => SetView(false)}
          onMouseLeave={() => SetView(true)}
          onTouchStart={() => SetView(true)}
          onTouchEnd={() => SetView(false)}
        >
          {isView ? <View1 /> : <View2 />}
        </div>
        <div className="four-right">
          <h2>Exclusive Edition : </h2>
          <br />
          <p>
            <span>Engine and performance:</span> <br /> A mid-mounted 6.5-liter,
            naturally aspirated V12 engine powered all variants of the
            Aventador. The final and most powerful version, the LP 780-4
            Ultimae, delivered 769 horsepower and could accelerate from 0 to 100
            km/h in just 2.8 seconds, with a top speed of 354 km/h (220 mph).
          </p>
          <br />
          <br />{" "}
          <p>
            <span>Design and features:</span> <br /> The Aventador featured an
            aggressive, sharp-angled design inspired by fighter jets and
            showcased Lamborghini's classic scissor doors on its coupé versions.
            Its carbon-fiber monocoque chassis was manufactured entirely
            in-house. Many models included an active aerodynamic system and a
            pushrod suspension system derived from Formula One racing.
            <br />
          </p>
          <br />
          <p>
            <span>Four-wheel drive and steering:</span> <br /> To manage its
            immense power, the Aventador came with permanent four-wheel drive.
            Later "S" and "SVJ" models also introduced four-wheel steering for
            enhanced agility and stability.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Four
