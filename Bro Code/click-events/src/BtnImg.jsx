function BtnImg(){
    
    const imaeUrl = "./src/assets/1.png";

    const handleClick = (e) => e.target.style.display = "None";
    
    return(<>
        
        <img onDoubleClick={(e) => handleClick(e)} src={imaeUrl} className="mx-auto pt-5"></img>

    </>)
}

export default BtnImg