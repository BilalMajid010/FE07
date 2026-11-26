
import EmployeeCard from "./EmployeeCard";

function EmployeeList({
    employees,
    onDelete,
    onToggleStatus
}) {
    if (employees.length === 0) {
        return (
            <div className="empty-state">
                <h3>No employees found</h3>
                <p>Try selecting another department.</p>
            </div>
        );
    }

    return (
        <div className="employee-grid">
            {employees.map((employee, index) => (
                <EmployeeCard
                    key={employee.id}
                    employee={employee}
                    onDelete={onDelete}
                    onToggleStatus={onToggleStatus}
                    highlighted={index === 0}
                />
            ))}
        </div>
    );
}

export default EmployeeList;
