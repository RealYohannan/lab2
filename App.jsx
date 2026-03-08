import { useState, useEffect } from "react";
import "./App.css";

function App() {

const API_URL = "http://localhost:5000";

const [page,setPage] = useState("login");

const [employees,setEmployees] = useState([]);

const [form,setForm] = useState({
name:"",
email:"",
password:"",
department:""
});

const [message,setMessage] = useState("");

/* FETCH EMPLOYEES */

const fetchEmployees = async () => {

const res = await fetch(`${API_URL}/emp`);
const data = await res.json();
setEmployees(data);

};

useEffect(()=>{
if(page==="dashboard"){
fetchEmployees();
}
},[page]);


/* REGISTER */

const handleRegister = async () => {

const res = await fetch(`${API_URL}/register`,{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({
name:form.name,
email:form.email,
password:form.password
})

});

const data = await res.json();

setMessage(data.message);

setPage("login");

};


/* LOGIN */

const handleLogin = async () => {

const res = await fetch(`${API_URL}/login`,{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({
email:form.email,
password:form.password
})

});

const data = await res.json();

if(data.success){

setPage("dashboard");

}else{

setMessage("Invalid login");

}

};


/* ADD EMPLOYEE */

const handleAddEmployee = async () => {

const res = await fetch(`${API_URL}/emp`,{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({
name:form.name,
email:form.email,
department:form.department
})

});

const data = await res.json();

setMessage(data.message);

fetchEmployees();

};

return(

<div className="container">

<h1>Employee Management System</h1>

{/* LOGIN */}

{page==="login" && (

<div className="card">

<h2>Login</h2>

<input placeholder="Email"
onChange={(e)=>setForm({...form,email:e.target.value})}
/>

<input type="password"
placeholder="Password"
onChange={(e)=>setForm({...form,password:e.target.value})}
/>

<button onClick={handleLogin}>Login</button>

<p onClick={()=>setPage("register")}>Register</p>

</div>

)}


{/* REGISTER */}

{page==="register" && (

<div className="card">

<h2>Register</h2>

<input placeholder="Name"
onChange={(e)=>setForm({...form,name:e.target.value})}
/>

<input placeholder="Email"
onChange={(e)=>setForm({...form,email:e.target.value})}
/>

<input type="password"
placeholder="Password"
onChange={(e)=>setForm({...form,password:e.target.value})}
/>

<button onClick={handleRegister}>Register</button>

<p onClick={()=>setPage("login")}>Back to login</p>

</div>

)}


{/* DASHBOARD */}

{page==="dashboard" && (

<div className="card">

<h2>Add Employee</h2>

<input placeholder="Name"
onChange={(e)=>setForm({...form,name:e.target.value})}
/>

<input placeholder="Email"
onChange={(e)=>setForm({...form,email:e.target.value})}
/>

<input placeholder="Department"
onChange={(e)=>setForm({...form,department:e.target.value})}
/>

<button onClick={handleAddEmployee}>Add Employee</button>

<h2>Employee List</h2>

<table>

<thead>

<tr>
<th>ID</th>
<th>Name</th>
<th>Email</th>
<th>Department</th>
</tr>

</thead>

<tbody>

{employees.map((emp)=>(
<tr key={emp.id}>
<td>{emp.id}</td>
<td>{emp.name}</td>
<td>{emp.email}</td>
<td>{emp.department}</td>
</tr>
))}

</tbody>

</table>

</div>

)}

<p>{message}</p>

</div>

);

}

export default App;