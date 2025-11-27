import React,{useState,useRef,useEffect} from "react";
import './program.css';

function SAVEDATA()
{
     const[name,setName]=useState("")
     const[email,setEmail]=useState("")
     const[password,setPassword]=useState("")
     const[entries,setEntries]=useState([])
     const[IsEditing,setIsEditing]=useState(false)
     const[editindex,setEditIndex]=useState(null)

     useEffect(()=>
    {
        const storeEntires=localStorage.getItem("entries")
        if(storeEntires) setEntries(JSON.parse(storeEntires))
    },[])
 
    useEffect(() =>
    {
        localStorage.setItem("entries",JSON.stringify(entries))
    },[entries]);

    const handelSave=()=>
    {
        if (!name || !email||!password) return;
    if (IsEditing) {
      const updatedEntries = [...entries];
      updatedEntries[editindex] = { name, email,password };
      setEntries(updatedEntries);
      setIsEditing(false);
      setEditIndex(null);
    } else {
      setEntries([...entries, { name, email,password }]); // add a new row
    }
        setName("")
        setEmail("")
        setPassword("")
    }
    const Edithandel=(index)=>
    {
       setName(entries[index].name)
       setEmail(entries[index].email)
       setPassword(entries[index].password)
       setIsEditing(true)
       setEditIndex(index)
    }
    const Deletehandel=(index)=>
    {
        const update=entries.filter((_,i)=>i !==index)
        setEntries(update);
    };
    return(
        <>
        <div className='program'>
            <h6>Name</h6>
        <input
          type="text"
          placeholder="Enter Your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <h6>Email</h6>
        <input
          type="text"
          placeholder="Enter Your Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <h6>password</h6>
        <input type="password" placeholder="Enter your password" value={password}
        onChange={(e)=>setPassword(e.target.value)}/>
        <button  onClick={handelSave}>
        {IsEditing ? "UPADTE":"SAVE"}</button>
        </div>
        <div className='box1'>
            <table border="1" cellPadding="10">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>password</th>
              <th>Action</th>
            </tr>
                </thead>
                <tbody>
                   {entries.map((entry, index) => (
              <tr key={index}>
                <td>{entry.name}</td>
                <td>{entry.email}</td>
                <td>{entry.password}</td>
                <td>
                  <button className='btn1' onClick={() => Deletehandel(index)}>DELETE</button>
                  <button className='btn2' onClick={() => Edithandel(index)}>EDIT</button>
                </td>
              </tr>
            ))}
                </tbody>
            </table>
        </div>
        </>
    )

}
export default SAVEDATA