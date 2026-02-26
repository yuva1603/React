
function Button2(){

    const handleClick = (e) => e.target.textContent = "Ouch";
    
    return(<>
        <button onDoubleClick={(e)=> handleClick(e)} className="mx-auto border border-black-1 text-center flex px-27 text-xl text-emerald-900 bg-blue-300 w-75 mt-2  rounded-xl ">Click Me</button>
        </>)
}

export default Button2