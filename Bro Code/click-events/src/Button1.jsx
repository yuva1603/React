
function Button1(){
    
    let count = 0;

    const handleClick = (name) => {
        if (count < 3) {
            count++;
            console.log(`${name} you clicked me ${count} time/s`);
        }
        else{
            console.log(`${name} Stop Clicking me`);
            
        }
    }
        
    return(<>
        <button onClick={() => handleClick("Yuva")} className="mx-auto border border-black-1 text-center flex px-27 text-xl text-emerald-900 bg-blue-300 w-75 mt-2  rounded-xl ">Click Me</button>
        </>)
}

export default Button1