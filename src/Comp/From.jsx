import React, { useState, useEffect } from "react";


export default function Local() {
    const [formData, setFormData] = useState({
  name: "",
  email: "",
  password: "",
  phone: "",
  gender: "",
  checkbox: false,
  selection: "",
  
});
    const [savedData, setSavedData] = useState([]);
    const [editData,seteditData]=useState(null)
    const [search, setSearch] = useState("");
const filteredData = savedData.filter((item) =>
  item.name.toLowerCase().includes(search.toLowerCase()) ||
  item.email.toLowerCase().includes(search.toLowerCase()) ||
  item.phone.toLowerCase().includes(search.toLowerCase())  ||
  item.password.toLowerCase().includes(search.toLowerCase())   ||  
  item.gender.toLowerCase().includes(search.toLowerCase())     ||
  item.selection.toLowerCase().includes(search.toLowerCase())   
  
    
);
    useEffect(() => {
        const oldData = JSON.parse(localStorage.getItem("users")) || [];
        setSavedData(oldData);
    }, []);

    function handleChange(e) {
        const { name, value, type, checked } = e.target;
        setFormData({
            ...formData,
            [name]: type === "checkbox" ? checked : value,
        });
    }

    function handleSubmit(e) {
        e.preventDefault();

        let updatedData;
        
        if(editData !=null){
        updatedData=[...savedData]
        updatedData[editData]=formData
        seteditData(null)
            
        
        }

        else{
             updatedData = [...savedData, formData];
          }
            setSavedData(updatedData);
            localStorage.setItem("users", JSON.stringify(updatedData));


        setFormData({
            name: "",
            email: "",
            password: "",
            phone: "",
            gender: "",
            checkbox: false,
            selection: ""
        });


    }

    function Delete(id){
            let ans=savedData.filter((el,i)=> i != id)
            setSavedData(ans)
            localStorage.setItem("users", JSON.stringify(ans));
            
            
}   

    function Edit(id){

           
           setFormData(savedData[id])
           seteditData(id)
    }
    return (
        <div className="container mt-5">
            <div className="card p-4 shadow">
                <h2 className="text-center mb-4">Registration Form</h2>

                <form onSubmit={handleSubmit}>

                    <div className="mb-3">
                        <label>Name</label>
                        <input
                            type="text"
                            name="name"
                            className="form-control"
                            value={formData.name}
                            onChange={handleChange}
                            required
                        />
                    </div>
                 

                    <div className="mb-3">
                        <label>Email</label>
                        <input type="email" name="email" className="form-control"value={formData.email}onChange={handleChange} required />
                    </div>

                    <div className="mb-3">
                        <label>Password</label>
                        <input
                            type="password"
                            name="password"
                            className="form-control"
                            value={formData.password}
                            onChange={handleChange}
                            required
                        />
                    </div>


                    <div className="mb-3">
                        <label>Phone No</label>
                        <input
                            type="tel"
                            name="phone"
                            className="form-control"
                            value={formData.phone}
                            onChange={handleChange}
                            required
                        />
                    </div>


                    <div className="mb-3">
                        <label className="me-3">Gender:</label>

                        <input
                            type="radio"
                            name="gender"
                            value="Male"
                            checked={formData.gender === "Male"}
                            onChange={handleChange}
                            required
                        />
                        <label className="me-3 ms-1">Male</label>

                        <input
                            type="radio"
                            name="gender"
                            value="Female"
                            checked={formData.gender === "Female"}
                            onChange={handleChange}
                        />
                        <label className="ms-1">Female</label>
                    </div>

                    <div className="mb-3">
                        <input
                            type="checkbox"
                            name="checkbox"
                            checked={formData.checkbox}
                            onChange={handleChange}
                            required
                        />
                        <label className="ms-2">Accept Terms & Conditions</label>
                    </div>
                   






                    <div className="mb-3">
                        <label>Select Course</label>
                        <select
                            name="selection"
                            className="form-select"
                            value={formData.selection}
                            onChange={handleChange}
                            required
                        >
                            <option value="">Select</option>
                            <option value="React">React</option>
                            <option value="JavaScript">JavaScript</option>
                            <option value="Bootstrap">Bootstrap</option>
                        </select>
                    </div>

                    <button type="submit" className="btn btn-primary w-100">
                        Save
                    </button>
                </form>
            </div>

            <div className="max-w-4xl mx-auto mt-8 bg-white rounded-2xl shadow-lg p-6">
                <h3 className="text-xl font-bold mb-4 text-center">Saved Data</h3>
                <input type="text"  placeholder="Search by name...."className="form-control mb-3" value={search}onChange={(e) => setSearch(e.target.value)}/>
              
                <table className="w-full border">
                    <thead>
                        <tr className="border-b">
                            <th className="p-2">Name</th>
                            <th className="p-2">Email</th>
                            <th className="p-2">Phone</th>
                            <th className="p-2">Gender</th>
                            <th className="p-2">Course</th>
                            <th className="p-2">Password</th>
                           
                                
                <th className="p-2">button</th>
                        </tr>
                    </thead>
               <tbody>
  {filteredData.map((item, index) => (
    <tr key={index} className="border-b text-center">
      <td className="p-2">{item.name}</td>
      <td className="p-2">{item.email}</td>
      <td className="p-2">{item.phone}</td>
      <td className="p-2">{item.gender}</td>
      <td className="p-2">{item.selection}</td>
      <td className="p-2">{item.password}</td>
      

     
        
      <td className="p-2">
        <button onClick={() => Delete(index)}>Delete</button>
        <button onClick={() => Edit(index)}>Edit</button>
      </td>
    </tr>
  ))}
</tbody>
                </table>
            </div>      
        </div>
        




    );
}