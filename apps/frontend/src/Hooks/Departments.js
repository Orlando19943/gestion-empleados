import { useState, useEffect } from 'react'
import { getDepartments } from '../api/departments.api';

export function Departments() {
    const [departments, setDepartments] = useState([]);

    useEffect(() => {
        const fetchDepartments = async () => {
            const result = await getDepartments();
            setDepartments(result.data);
        }
        fetchDepartments();
    }, []);

    return (
        departments
    )

}
                        