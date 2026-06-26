import {react, useState} from "react";


function SelectMenu(props) {

    const onChangeHandler = (e) => {
        props.setFilterValue(e.target.value);
    }

    return (
        <select
            value={props.filterValue}
            onChange={onChangeHandler}
            className="
                border
                border-slate-300
                rounded-lg
                px-4
                py-2
                bg-white
                focus:outline-none
                focus:ring-2
                focus:ring-blue-500
                m-4
            "
            >
            <option value="">
                Todos los departamentos
            </option>

            {props.data.map((department) => (
                <option
                key={department.id_department}
                value={department.id_department}
                >
                {department.name}
                </option>
            ))}
            </select>
    )
};


export default SelectMenu;