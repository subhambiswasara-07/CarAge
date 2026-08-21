import React from 'react'
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";


import Slider from "react-slick";


import img4 from '../assets/images/img4.jpg'
import img5 from '../assets/images/img5.jpeg'
import img6 from '../assets/images/img6.jpeg'
import img7 from '../assets/images/img7.jpeg'
import img8 from '../assets/images/img8.jpeg'
import img9 from '../assets/images/img9.jpeg'
import img10 from '../assets/images/img10.jpeg'



const Fifth = () => {


var settings = {
  dots: true,
  infinite: true,
  speed: 300,
  slidesToShow: 1,
  slidesToScroll: 1,
  className:"my-custom-slider"
};



  const images = [
    {
      id:1,
      src: img4,
      heading: "Verdant Lamborghini",
      text: "This vibrant and eye-catching shade of green, often available in hues like Verde Mantis or Verde Scandal, is a hallmark of the Lamborghini brand.",
    },
    {
      id:2,
      src: img5,
      heading: "Golden Lamborghini",
      text: "A bright and energetic yellow, such as Giallo Inti or Giallo Horus Matt, makes any Lamborghini stand out from the crowd. ",
    },
    {
      id:3,
      src: img6,
      heading: "Azure Lamborghini",
      text: "Blue Lamborghinis, like the deep Blu Cepheus or the pearlescent Blu Aegeus, offer a sophisticated and striking alternative to the brand's more common bright hues. ",
    },
    {
      id:4,
      src: img7,
      heading: "Fiery Lamborghini",
      text: "A red Lamborghini, such as Rosso Mars or Rosso Bia, represents pure passion, speed, and drama. This classic, fiery color perfectly complements the car's intense performance and iconic styling.",
    },
    {
      id:5,
      src: img8,
      heading: "Pristine Lamborghini",
      text: "White Lamborghinis, like Bianco Monocerus or Balloon White, convey a sense of modern luxury and sleek, futuristic design.",
    },
    {
      id:6,
      src: img9,
      heading: "Electric Lamborghini",
      text: "An orange Lamborghini, such as Arancio Argos or Arancio Borealis, is a vibrant and unmistakable choice. This electric and bold hue has been a signature for the brand.",
    },
    {
      id:7,
      src: img10,
      heading: "Sophisticated Lamborghini",
      text: "Grey Lamborghinis, ranging from a sleek Grigio Lynx to a more aggressive matte finish, offer a powerful and understated aesthetic. ",
    },
  ];

 console.log(images);
 


  return (
    <div className="Fifth">
      <div className="container Fifth-inn">
        <Slider {...settings}>
          {images.map((img, i) => (
            <div className="img" key={i}>
              <figure>
                <img src={img.src} alt="" className="inn-img" />
                <figcaption>

                  <h3>{img.heading}</h3>
                  <p>{img.text}</p>
                </figcaption>
              </figure>
            </div>
          ))}
        </Slider> 
      </div>
    </div>
  );
}




export default Fifth
