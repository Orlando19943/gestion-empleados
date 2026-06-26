import {react, useState} from "react";


function Card(props) {

  const { title, value } = props;

    return (
        <div className="bg-white rounded-xl shadow p-6">
          <h3 className="text-slate-500">
            {title}
          </h3>

          <p className="text-4xl font-bold mt-2">
            {value}
          </p>
        </div>
    )
};


export default Card;