import React from "react";
import { useSearchParams } from "react-router-dom";
import "./styles.css";
 
const usersData = [
  {
    id: 1,
    name: "John Doe",
    email: "john@example.com",
    city: "New York",
    role: "Developer",
  },
  {
    id: 2,
    name: "Sarah Smith",
    email: "sarah@example.com",
    city: "Chicago",
    role: "Designer",
  },
  {
    id: 3,
    name: "Michael Brown",
    email: "michael@example.com",
    city: "Los Angeles",
    role: "Manager",
  },
  {
    id: 4,
    name: "Emma Wilson",
    email: "emma@example.com",
    city: "Houston",
    role: "Developer",
  },
  {
    id: 5,
    name: "David Lee",
    email: "david@example.com",
    city: "Phoenix",
    role: "Tester",
  },
  {
    id: 6,
    name: "Sophia Clark",
    email: "sophia@example.com",
    city: "Miami",
    role: "Designer",
  },
  {
    id: 7,
    name: "James Hall",
    email: "james@example.com",
    city: "Dallas",
    role: "Manager",
  },
  {
    id: 8,
    name: "Olivia Allen",
    email: "olivia@example.com",
    city: "Seattle",
    role: "Developer",
  },
  {
    id: 9,
    name: "Daniel Young",
    email: "daniel@example.com",
    city: "Boston",
    role: "Tester",
  },
  {
    id: 10,
    name: "Ava King",
    email: "ava@example.com",
    city: "Denver",
    role: "Designer",
  },
  {
    id: 11,
    name: "William Scott",
    email: "william@example.com",
    city: "Austin",
    role: "Manager",
  },
  {
    id: 12,
    name: "Mia Green",
    email: "mia@example.com",
    city: "Atlanta",
    role: "Developer",
  },
  {
    id: 13,
    name: "Benjamin Adams",
    email: "ben@example.com",
    city: "San Diego",
    role: "Tester",
  },
  {
    id: 14,
    name: "Charlotte Baker",
    email: "charlotte@example.com",
    city: "Portland",
    role: "Designer",
  },
  {
    id: 15,
    name: "Lucas Carter",
    email: "lucas@example.com",
    city: "Las Vegas",
    role: "Developer",
  },
  {
    id: 16,
    name: "Amelia Perez",
    email: "amelia@example.com",
    city: "Orlando",
    role: "Manager",
  },
  {
    id: 17,
    name: "Henry Roberts",
    email: "henry@example.com",
    city: "Detroit",
    role: "Tester",
  },
  {
    id: 18,
    name: "Evelyn Turner",
    email: "evelyn@example.com",
    city: "Nashville",
    role: "Developer",
  },
  {
    id: 19,
    name: "Alexander Phillips",
    email: "alex@example.com",
    city: "Columbus",
    role: "Designer",
  },
  {
    id: 20,
    name: "Harper Campbell",
    email: "harper@example.com",
    city: "Charlotte",
    role: "Manager",
  },
];
 
function Users() {
  const [searchParams, setSearchParams] = useSearchParams();
 
  const recordsPerPage = 5;
 
  const currentPage = Number(searchParams.get("page")) || 1;
 
  const totalPages = Math.ceil(usersData.length / recordsPerPage);
 
  const startIndex = (currentPage - 1) * recordsPerPage;
  const endIndex = startIndex + recordsPerPage;
 
  const currentUsers = usersData.slice(startIndex, endIndex);
 
  const handlePrevious = () => {
    if (currentPage > 1) {
      setSearchParams({ page: currentPage - 1 });
    }
  };
 
  const handleNext = () => {
    if (currentPage < totalPages) {
      setSearchParams({ page: currentPage + 1 });
    }
  };
 
  return (
<div className="container">
<h1>User Management</h1>
 
      <table>
<thead>
<tr>
<th>ID</th>
<th>Name</th>
<th>Email</th>
<th>City</th>
<th>Role</th>
</tr>
</thead>
 
        <tbody>
          {currentUsers.map((user) => (
<tr key={user.id}>
<td>{user.id}</td>
<td>{user.name}</td>
<td>{user.email}</td>
<td>{user.city}</td>
<td>{user.role}</td>
</tr>
          ))}
</tbody>
</table>
 
      <div className="pagination">
<button
          onClick={handlePrevious}
          disabled={currentPage === 1}
>
          Previous
</button>
 
        <span>
          Page {currentPage} of {totalPages}
</span>
 
        <button
          onClick={handleNext}
          disabled={currentPage === totalPages}
>
          Next
</button>
</div>
</div>
  );
}
 
export default Users;