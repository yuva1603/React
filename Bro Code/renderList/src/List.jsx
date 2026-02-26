import propTypes from 'prop-types';

function List(props){
    
        // fruits.sort((a,b)=> a.name.localeCompare(b.name))  ALPHABHETICAL
        // fruits.sort((a,b)=> b.name.localeCompare(a.name))   REVERSE ALPHABETICAL 
        // fruits.sort((a,b)=>a.calories - b.calories);  CALORIES IN ASC  ORDER
        // fruits.sort((a,b)=>b.calories - a.calories);  CALORIES IN DESC ORDER


// const lowCalFruits = fruits.filter(fruit => fruit.calories < 100);
// const highCalFruits = fruits.filter(fruit => fruit.calories >= 100);

        //  LOW CALORIES FRUITS

//       const listItems = lowCalFruits.map(lowCalFruit => (
//     <li key={lowCalFruit.id} className="m-5">
//       {lowCalFruit.name}: &nbsp;
//       <b>{lowCalFruit.calories}</b>
//     </li>
//   ));

    // HIGH CALORIES FRUITS

// const listItems = highCalFruits.map(highCalFruit => (
//     <li key={highCalFruit.id} className="m-5">
//       {highCalFruit.name}: &nbsp;
//       <b>{highCalFruit.calories}</b>
//     </li>
//   ));

    //  FRUITS

// const listItems = fruits.map(fruit => (
//                   <li key={fruit.if} className="m-5">
//                     {fruit.name} : &nbsp;
//                     <b>{fruit.calories}</b>
//                   </li>
// ))

    const category = props.category;
    const itemList = props.items

    const listItems = itemList.map(item => <li key={item.id}>
                                            {item.name} : &nbsp;
                                            <b>{item.calories}</b></li>)

    // fruits.sort();

    return(
       <>
        <div className="Card">
          <h1 className="m-3 font-serif text-3xl font-bold text-center border-2 border-black bg-blue-500"><b>{category}</b></h1>
          <ol className="text-2xl font-mono list-none text-center m-0 cursor-pointer hover: bg-teal-400 in-hover:via-violet-200">{listItems}</ol> &nbsp;
        </div>

        <div class="flex flex-col gap-2 p-8 sm:flex-row sm:items-center sm:gap-6 sm:py-4 ...">
        <img class="mx-auto block h-24 rounded-full sm:mx-0 sm:shrink-0" src="src/assets/1.png" width={125} height={100} alt="No Image" />
            <div class="space-y-2 text-center sm:text-left">
         <div class="space-y-0.5">
        <p class="text-lg font-semibold text-black">Yuvaraj G</p>
        <p class="font-medium text-gray-500">Product Engineer</p>
        </div>
      <button class="border-purple-200 text-purple-600 hover:border-transparent hover:bg-purple-600 hover:text-white active:bg-purple-700 ...">
      Message
      </button>
        </div>
      </div>
       </>)

}
List.propTypes = {
  category : propTypes.string,
  items : propTypes.arrayOf(propTypes.shape({id : propTypes.number,
                                              name : propTypes.string,
                                              calories : propTypes.number
  }))
}
List.defaultProps = {
  category : "Category",
  items : []
}

export default List