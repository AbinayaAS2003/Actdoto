import React from "react";

function Card(props){
    return(
        <div className={`${props.bgcolor} h-40 rounded-xl text-center mx-10 p-10 text-xl font-medium`}>
            <h1>{props.title}</h1>
            <p>{props.subtitle}</p>
        </div>
    )
}

export default Card;