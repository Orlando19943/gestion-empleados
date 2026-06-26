import {react, useState} from "react";


function Button(props) {

  const { title, value } = props;

    return (
        <button
            value={value}
            onClick={(e) => props.onClick(e.target.value)}
            className="
                bg-blue-500
                hover:bg-blue-700
                text-white
                font-bold
                py-2
                px-4
                rounded
                m-4
            "
        >
            {title}
        </button>
    )
};


export default Button;