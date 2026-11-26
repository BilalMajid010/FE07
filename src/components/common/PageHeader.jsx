
function PageHeader({ title, description, count }) {
    return (
        <header className="page-header">
            <div>
                <p className="eyebrow">COMPANY DIRECTORY</p>
                <h1>{title}</h1>
                <p className="header-description">{description}</p>
            </div>

            <div className="employee-count">
                <strong>{count}</strong>
                <span>Employees</span>
            </div>
        </header>
    );
}

export default PageHeader;
