function Login() {

    return (

        <div className="min-h-screen bg-black flex items-center justify-center px-4">

            <form className="w-full max-w-md bg-zinc-900 p-8 rounded-2xl border border-zinc-800 shadow-2xl">

                <h2 className="text-3xl font-bold text-white text-center mb-2">
                    Welcome Back
                </h2>

                <p className="text-zinc-400 text-center mb-8">
                    Login to your account
                </p>

                <input
                    type="text"
                    placeholder="Enter your Email"
                    className="w-full p-4 mb-4 bg-black text-white border border-zinc-700 rounded-lg outline-none focus:border-yellow-400 focus:ring-1 focus:ring-yellow-400 transition"
                />

                <input
                    type="password"
                    placeholder="Enter your Password"
                    className="w-full p-4 mb-6 bg-black text-white border border-zinc-700 rounded-lg outline-none focus:border-yellow-400 focus:ring-1 focus:ring-yellow-400 transition"
                />

                <button
                    type="submit"
                    className="w-full bg-yellow-400 text-black font-bold py-4 rounded-lg hover:bg-yellow-300 transition duration-200"
                >
                    Login
                </button>

            </form>

        </div>

    )

}

export default Login;