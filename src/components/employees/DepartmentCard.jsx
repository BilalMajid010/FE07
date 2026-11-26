
function DepartmentCard({ department, employeeCount }) {
    const { name, description, icon, color } = department;

    return (
        <article className={`department-card department-${color}`}>
            <div className="department-icon">{icon}</div>

            <div>
                <h3>{name}</h3>
                <p>{description}</p>
                <strong>{employeeCount} Employees</strong>
            </div>
        </article>
    );
}

export default DepartmentCard;
