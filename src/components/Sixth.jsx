import React, { useState } from 'react'



const Sixth = () => {

    const [hoverID,SetHoverId]=useState(null)
   
    
    const question = [
      {
        id:1,
        que: "What makes our website unique?",
        ans: "We go beyond basic specs — offering in-depth reviews, design analysis, and behind-the-scenes stories that capture the soul of every Lamborghini model.",
      },
      {
        id:2,
        que: "Do we provide accurate and verified information?",
        ans: " Yes. All our details, performance stats, and news come directly from official Lamborghini sources and top automotive experts.",
      },
      {
        id:3,
        que: "Why trust our recommendations?",
        ans: "Our experts study every model, test performance data, and compare trims to ensure you get honest, data-backed insights — not marketing fluff.",
      },
      {
        id:4,
        que: "What can you expect from our design and user experience?",
        ans: "A sleek, high-speed, mobile-optimized design inspired by Lamborghini’s elegance — fast, stylish, and easy to explore.",
      },
      {
        id:5,
        que: "Do we cater to both fans and potential buyers?",
        ans: "Absolutely. Whether you’re a supercar enthusiast, collector, or first-time buyer, we provide all the guidance you need — from model research to ownership insights.",
      },
      // {
      //   id:6,
      //   que: "How often do we update our content?",
      //   ans: "We keep our website constantly refreshed with the latest Lamborghini releases, concepts, and news so you’ll never miss an update from Sant’Agata Bolognese.",
      // },
    // //   {
    // //     id:7,
    // //     que: "queition 7",
    // //     ans: "anser 7",
    // //   }
    ];



  return (
    <div className="Sixth">
      <div className="container Sixth-inn">
        <h1>Why Choose us ??</h1>

        <div className="q-parent" >
          {question.map((q) => {
             
            return (
               
              <div
                className="q-div"
                key={q.id}
                onMouseEnter={()=>SetHoverId(q.id)}
                onMouseLeave={()=>SetHoverId(null) }
              >
                <h3 className="q-head">{q.que}</h3>
                <p className={hoverID === q.id ? 'q-para-2':'q-para'}>
                  {q.ans}
                </p>
                <hr className="q-hr" />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}



export default Sixth
