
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

    const submitteddata = (data) => {
        console.log(data);
    }

    return (
        <div className="min-h-screen bg-black flex items-center justify-center px-4">

            <form
                onSubmit={handleSubmit(submitteddata)}
                className="bg-zinc-900 p-8 rounded-2xl w-96 border border-zinc-800 shadow-2xl"
            >

                <h2 className="text-3xl font-bold text-yellow-400 text-center mb-2">
                    Sign Up
                </h2>

                <p className="text-zinc-400 text-center mb-8">
                    Create your account
                </p>

                <input
                    {...register("name")}
                    placeholder="Enter your Name"
                    className="w-full p-4 mb-4 bg-black text-white border border-zinc-700 rounded-lg outline-none focus:border-yellow-400 focus:ring-1 focus:ring-yellow-400 transition"
                />

                <input
                    {...register("email")}
                    placeholder="Enter your Email"
                    className="w-full p-4 mb-4 bg-black text-white border border-zinc-700 rounded-lg outline-none focus:border-yellow-400 focus:ring-1 focus:ring-yellow-400 transition"
                />

                <input
                    {...register("password")}
                    placeholder="Enter your Password"
                    className="w-full p-4 mb-6 bg-black text-white border border-zinc-700 rounded-lg outline-none focus:border-yellow-400 focus:ring-1 focus:ring-yellow-400 transition"
                />

                <button
                    type="submit"
                    className="w-full bg-yellow-400 text-black font-bold py-4 rounded-lg hover:bg-yellow-300 transition duration-200"
                >
                    Sign Up
                </button>

            </form>

        </div>
    )
}

export default Signup;