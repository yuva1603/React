
function Button(){

    const handleClick  = () => console.log("Ouch");

    const handleClick2 = (name) => console.log(`${name} Stop Clicking me`);
    
        
    return(<>
        <button onClick={() => handleClick2('bro')} className="mx-auto border border-black-1 text-center flex px-27 text-xl text-emerald-900 bg-blue-300 w-75 mt-2  rounded-xl ">Click Me</button>
        </>)
}

export default Button