const employee  = [];

const Add = () => {
     
    let id = document.getElementById('id').value;
    let name = document.getElementById('name').value;
    let gender = document.getElementById('gender').value;
    let address = document.getElementById('address').value;
    let salary = document.getElementById('salary').value;

    if (id== "" || name == "" || gender == "" || address == "" || salary == "") {
        Swal.fire({
            icon: "error",
            title: "Please Enter all  Information Employee..",

        });
    } else {
        employee.push({ id , name, gender, address ,salary })
        Swal.fire({
            title: "Add employee Is Success",

            icon: "success"
        });
    }
    
 }
 const View = () =>{
    let show= `<thead class=" table-info">
            <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Gender</th>
                <th>Address</th>
                <th>Salary</th>
            </tr>
        </thead>`;
    employee.forEach(item=>{
        show+=` 
        <tbody>
            <tr>
                <td>${item.id}</td>
                <td>${item.name}</td>
                <td>${item.gender}</td>
                <td>${item.address}</td>
                <td>${item.salary}</td>
            </tr>
        </tbody>`
    })
    document.getElementById('show_emp').innerHTML=show;
}
const Search = () =>{
    const search = prompt("Enter ID Employee To Search:")
    let found = employee.filter(i=>i.id.toLowerCase() == search.toLowerCase());
    if(found.length>0){
        Swal.fire({
  title: "Search is Success",
 
  icon: "success"
      
});
   let show = ``;
   found.forEach(value=>{
    show+=` <tbody>
            <tr>
                <td>${value.id}</td>
                <td>${value.name}</td>
                <td>${value.dender}</td>
                <td>${value.address}</td>
                <td>${value.salary}</td>
            </tr>
        </tbody>`
   })
   document.getElementById('show_emp').innerHTML=show;
    
    }else{
         Swal.fire({
            icon: "error",
            title: "Employee Is Not Found...!",

        });
    }
}
const Delete = ()=>{
    const name = prompt("Enter id to delete:");
let index = employee.findIndex(
    s=> s.id.toLowerCase() === name.toLowerCase()
);

if (index !== -1){
    employee.splice(index, 1);
    Swal.fire({
        icon:"success",
        title:"employee deleted successfully!"
    });
    View();
} else{
    Swal.fire({
        icon:"error",
        title:"Employee not found!"
    });
}
};
 
