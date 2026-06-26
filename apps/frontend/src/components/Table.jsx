import { useState, useEffect } from 'react'
import { Departments } from '../Hooks/Departments'
import  SelectMenu  from './SelectMenu'
import Button from './Button'

function Table(props) {
    const [departmentFilter, setDepartmentFilter] = useState("");
    const departments = Departments();

    const onFilterClick = () => {
        props.setFilter(departmentFilter);
        props.setPage(1);
    }

    const onNextClick = () => {
        if (props.page < Math.ceil(props.total / props.limit)) {
            props.setPage(props.page + 1);
        }
    }

    const onPrevClick = () => {
        if (props.page > 1) {
            props.setPage(props.page - 1);
        }
    }

    return (
        <div className="bg-white rounded-xl shadow-md overflow-hidden">
            <h3 className="text-lg font-semibold text-slate-700 px-6 py-4">
                {props.title}
            </h3>
            <div className="flex items-center px-6 py-4">
                <div className="flex items-center gap-2">
                    <SelectMenu
                        title="Filtrar por departamento"
                        data={departments}
                        filterValue={departmentFilter}
                        setFilterValue={setDepartmentFilter}
                    />
                    <Button
                        title="Filtrar"
                        value="filter"
                        onClick={onFilterClick}
                    />
                </div>
                <div className="ml-auto">
                    Página {props.page} de {Math.ceil(props.total / props.limit)}
                    <Button
                        title="Regresar"
                        value="filter"
                        onClick={onPrevClick}
                    />
                    <Button
                        title="Avanzar"
                        value="filter"
                        onClick={onNextClick}
                    />
                </div>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full">
                <thead className="bg-slate-50">
                    <tr>
                        {props.columns.map((column, index) => (
                            <th
                                key={index}
                                className="px-6 py-3 text-left text-sm font-semibold text-slate-600"
                            >
                                {column}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {props.data.map((data) => (
                    <tr
                        key={data.id}
                        className="border-b hover:bg-slate-50 transition"
                    >
                        {data.map((value, index) => (
                            <td
                                key={index}
                                className="px-6 py-4"
                            >
                                {value}
                            </td>
                        ))}
                        <td className="px-6 py-4 text-center">
                        
                        </td>
                    </tr>
                    ))}
                </tbody>
                </table>
            </div>
        </div>
    );
}

export default Table;