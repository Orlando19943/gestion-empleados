import { useState, useEffect } from 'react'
import { AuthProvider , useAuth}  from '../context/AuthContext';
import { getUserByEmail, getUsers } from '../api/users.api';
import { getEmployees } from '../api/employees.api';
import { getDepartments } from '../api/departments.api';
import  Table  from '../components/Table';

function Users() {

    const [users, setUsers] = useState([]);
    const [page, setPage] = useState(1);
    const [limit, setLimit] = useState(5);
    const [total, setTotal] = useState(0);
    const [filter, setFilter] = useState();

    const colums = [
        "Número",
        "Nombre",
        "Email",
        "Departamento",
        "Teléfono"
    ]

    useEffect(() => {
        const fetchEmployees = async () => {
            try {
                const result = await getEmployees(
                    page,
                    limit,
                    {department_id: filter}
                );
                setUsers(result.data);
                setLimit(result.limit);
                setTotal(result.total);
            } catch (error) {
                console.error("Error fetching employees:", error);
            }
        };
        fetchEmployees();
    }, [page, limit, filter]);

    return (
        <div>
            <h1 className="text-3xl font-bold mb-6">
                Users
            </h1>
            <Table
                title="Lista de Usuarios"
                columns={colums}
                setFilter={setFilter}
                description="Esta es la lista de usuarios registrados en el sistema."
                setPage={setPage}
                page={page}
                limit={limit}
                setLimit={setLimit}
                total={total}
                data={users.map((user) => [
                    user.id,
                    user.userName,
                    user.email,
                    user.department,
                    user.phoneNumber,
                ])}
            />
        </div>
    );
}

export default Users