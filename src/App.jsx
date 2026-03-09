import React from "react";
import Card from "./components/Card";
import "bootstrap/dist/css/bootstrap.min.css";
import Image1 from "./assets/developer.jpg";
import Image2 from "./assets/mobile App UI.avif";
import Image3 from "./assets/seo-analytics.avif";
import Image4 from "./assets/social icons.jfif";
import Image5 from "./assets/UI design.jpg";
import Image6 from "./assets/cloud server.jfif";
function App() {

const cardData = [
  {
      image: Image1,
      title: "Web Development",
       text: "We build responsive and modern websites using the latest technologies.",
      
  },
   {
    image: Image2,
    title: "App Development",
    text: "Custom mobile apps for iOS and Android.",
  },
  {
    image: Image3,
    title: "SEO Optimization",
    text: "Improve website ranking and visibility.",
  },
  {
    image: Image4,
    title: "Social Media Marketing",
    text: "Grow your brand on social media platforms.",
  },
  {
    image: Image5,
    title: "UI/UX Design",
    text: "Creative and user-friendly designs.",
  },
  {
    image: Image6,
    title: "Cloud Services",
    text: "Secure and scalable cloud solutions.",
  },
];

  

  return (
   
<div className="container mt-5  my-auto w-75">
<div className="row justify-content-center">
     
{cardData.map((item,index)=>(
  
<div className="col-md-4 d-flex justify-content-center mb-4 " key={index}>
        <Card  
        image={item.image}
        title={item.title}
        text={item.text}
        />
        </div>
      ))
      },
    </div>
    </div>
  )
}

export default App
