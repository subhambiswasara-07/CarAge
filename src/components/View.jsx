import React from 'react'
import gal from '../assets/images/gallery.png'
import aventavid from '../assets/videos/aventavid.mp4'

export const View1 = () => {
  return (
    <div className="aventa">
      <div className="aventa-inn">
        <h3>view</h3>

        <img src={gal} alt="" />
      </div>
    </div>
  );
}

export const View2 = () => {
  return (
    <div className="aventa-2">
      <video
        src={aventavid}
        className="aventa-vid"
        loop
        autoPlay
        muted
      ></video>

    </div>
  );
};

