import { useState, useEffect } from 'react';

const useFetch = (url) => {
    // Custom hook logic can be implemented here

    const [data, setData] = useState(null);

    const[dummy, setDummy] = useState(true) ;

    const[error,setError] = useState(null);

    useEffect(()=>{

        // console.log('Use Effect Called');
        // console.log(dummy)   
        
        setTimeout(() => { 

        fetch(url)
        
        // Command for JSON Server:
        // npx json-server --watch data/dummyData.json --port 3000 --static ./data
        .then(response => {
            if(!response.ok){
                throw new Error("Unable to fetch data from server");
            }   
            console.log(response);
            return response.json(); 
        }).then(data => setData(data)).catch((error)=>{
            console.log(error.message);
            setError(error.message);
        })
    },1000);
}, []);


    return [data, error,dummy, setDummy];
}
 
export default useFetch;

