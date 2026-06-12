import React from "react";
import FoodCard from "./components/FoodCard";

import biryani from "./assets/biryani1.avif";
import friedRice from "./assets/fried-rice1.avif";
import MandiBiryani from "./assets/mandi-biryani.avif";
import MuttonBiryani from "./assets/mutton.jpg";
import paneerBiryani from "./assets/paneer-biryani.jpg";
import vegThali from "./assets/vegthali.avif";

const App=()=>{

  const foodItems=[
    {
      id:1,
      title:"Dum Biryani",
      descrption:"Authentic dum cooked biryani.",
      price:300,
      imageUrl:biryani
    },
    {
      id:2,
      title:"Fried Rice",
      descrption:"Delicious fried rice with vegetables.",
      price:200,
      imageUrl:friedRice
    },
    {
      id:3,
      title:"Mandi Biryani",
      descrption:"Traditional mandi biryani with aromatic spices.",
      price:500,
      imageUrl:MandiBiryani
    },
    {
      id:4,
      title:"Mutton Biryani",
      descrption:"Flavorful mutton biryani cooked to perfection.",
      price:400,
      imageUrl:MuttonBiryani
    },
    {
      id:5,
      title:"Panneer Biryani ",
      descrption:"Authentic dum cooked biryani.",
      price:250,
      imageUrl:paneerBiryani
    },
    {
      id:6,
      title:"Veg Thali",
      descrption:"A complete meal with various vegetarian dishes.",
      price:250,
      imageUrl:vegThali
    }
  ];

  return(
    <div className="container">
      {
        foodItems.map((foodItem)=>(
          <FoodCard
            key={foodItem.id}
            title={foodItem.title}
            description={foodItem.description}
            price={foodItem.price}
            imageUrl={foodItem.imageUrl}
          
          />
        ))
      }
    </div>
  );
};

export default App;