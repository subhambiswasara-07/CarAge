import React from 'react'
import { useNavigate } from 'react-router-dom';

const Maintext = () => {
  const navigate = useNavigate();

  return (
    <div className="padd">
      <div className="maintxt container">
        <div className="txt">Welcome to world's
          <br />
          no-1 sports car
          <br />
          website
        </div>
        <div className="btn-2 btn" onClick={()=>navigate("/login")}>Explore</div>
      </div>
    </div>
  );
}

export default Maintext
