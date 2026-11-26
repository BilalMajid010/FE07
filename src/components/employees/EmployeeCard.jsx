
import ProfileImage from "../common/ProfileImage";
import Button from "../common/Button";

function EmployeeCard({
    employee,
    onDelete,
    onToggleStatus,
    highlighted = false
}) {
    const {
        id,
        name,
        role,
        department,
        email,
        location,
        image,
        status,
        skills
    } = employee;

    return (
        <article className={`employee-card ${highlighted ? "highlighted" : ""}`}>
            <div className="card-top">
                <ProfileImage
                    src={image}
                    alt={name}
                    size="large"
                />

                <span className={`status status-${status.toLowerCase()}`}>
                    {status}
                </span>
            </div>

            <div className="employee-info">
                <h3>{name}</h3>
                <p className="employee-role">{role}</p>
                <p className="employee-department">{department}</p>

                <div className="employee-details">
                    <p>✉ {email}</p>
                    <p>📍 {location}</p>
                </div>

                <div className="skills">
                    {skills.map((skill) => (
                        <span className="skill-tag" key={skill}>
                            {skill}
                        </span>
                    ))}
                </div>
            </div>

            <div className="card-actions">
                <Button
                    variant="secondary"
                    onClick={() => onToggleStatus(id)}
                >
                    Change Status
                </Button>

                <Button
                    variant="danger"
                    onClick={() => onDelete(id)}
                >
                    Remove
                </Button>
            </div>
        </article>
    );
}

export default EmployeeCard;
