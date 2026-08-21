
//..............This is normal way to handle the inputs in forms...............
//.............we are gonna use react hook form library for the work to be done......


// import { useState, useRef } from "react";

// function Signup(){

//     const[name, setname]= useState("");
//     const[email, setemail]= useState("");
//     const[password, setpassword]= useState("");

//     const handlesubmit=(e)=>{
//         e.preventDefault();
//         console.log(name,email,password);
//     }


//     return(
//     <form onSubmit={handlesubmit}>

//         <input type="text" value={name} placeholder="Enter your name" onChange={(e)=>{
//             setname(e.target.value)
//         }}/>
//         <input type="text" value={email} placeholder="Enter your email" onChange={(e)=>{
//             setemail(e.target.value)
//         }}/>
//         <input type="password" value={password} placeholder="Enter your password" onChange={(e)=>{
//             setpassword(e.target.value)
//         }}/>
//         <button type="submit" className="btn btn-xl">Submit</button>
//     </form>
//     )
// } 

// export default Signup;


import { useForm } from 'react-hook-form';
 
function Signup() {

    const {register,handleSubmit,formState: { errors },} = useForm();

    const submitteddata = (data)=>{
        console.log(data);
    }

    return (
        <form onSubmit={handleSubmit(submitteddata)}>
            <input {...register("name")} placeholder='Enter your Name'/>
            
            <input {...register("email")} placeholder='Enter your Email'/>

            <input {...register("password")} placeholder='Enter your Password'/>
            
            <button type='submit' className='btn btn-xl'>Submit</button>
        </form>
    )
}

export default Signup;