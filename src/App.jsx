
import { useState } from "react";

import { employees as initialEmployees, departments } from "./data/employees";

import PageHeader from "./components/common/PageHeader";
import Button from "./components/common/Button";
import EmployeeList from "./components/employees/EmployeeList";
import DepartmentCard from "./components/employees/DepartmentCard";

function App() {
    const [employeeList, setEmployeeList] = useState(initialEmployees);
    const [selectedDepartment, setSelectedDepartment] = useState("All");

    function handleDelete(id) {
        setEmployeeList((currentEmployees) =>
            currentEmployees.filter((employee) => employee.id !== id)
        );
    }

    function handleToggleStatus(id) {
        setEmployeeList((currentEmployees) =>
            currentEmployees.map((employee) =>
                employee.id === id
                    ? {
                          ...employee,
                          status: employee.status === "Active" ? "Inactive" : "Active"
                      }
                    : employee
            )
        );
    }

    const filteredEmployees =
        selectedDepartment === "All"
            ? employeeList
            : employeeList.filter(
                  (employee) => employee.department === selectedDepartment
              );

    return (
        <main className="container">
            <PageHeader
                title="Employee Directory"
                description="Meet our team and explore employees across different departments."
                count={employeeList.length}
            />

            <section className="departments-section">
                <div className="section-heading">
                    <div>
                        <h2>Departments</h2>
                        <p>Explore our company departments.</p>
                    </div>
                </div>

                <div className="department-grid">
                    {departments.map((department) => {
                        const employeeCount = employeeList.filter(
                            (employee) => employee.department === department.name
                        ).length;

                        return (
                            <DepartmentCard
                                key={department.id}
                                department={department}
                                employeeCount={employeeCount}
                            />
                        );
                    })}
                </div>
            </section>

            <section className="employees-section">
                <div className="section-heading employee-heading">
                    <div>
                        <h2>Our Employees</h2>
                        <p>Browse and manage company employees.</p>
                    </div>

                    <span className="result-count">
                        {filteredEmployees.length} Results
                    </span>
                </div>

                <div className="filter-buttons">
                    <Button
                        variant={selectedDepartment === "All" ? "primary" : "secondary"}
                        onClick={() => setSelectedDepartment("All")}
                    >
                        All
                    </Button>

                    {departments.map((department) => (
                        <Button
                            key={department.id}
                            variant={
                                selectedDepartment === department.name
                                    ? "primary"
                                    : "secondary"
                            }
                            onClick={() => setSelectedDepartment(department.name)}
                        >
                            {department.name}
                        </Button>
                    ))}
                </div>

                <EmployeeList
                    employees={filteredEmployees}
                    onDelete={handleDelete}
                    onToggleStatus={handleToggleStatus}
                />
            </section>
        </main>
    );
}

export default App;
