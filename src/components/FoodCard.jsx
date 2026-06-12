import React from "react";

const FoodCard=({title,description,price,imageUrl})=>{

    return (
        <div className="card">
            <img src={imageUrl} alt={title} className="card-image"/>

            <h2>{title}</h2>

            <p>{description}</p>

            <h3>₹{price}</h3>

            <button className="order-button">Order Now</button>
        </div>
    );
};
export default FoodCard;