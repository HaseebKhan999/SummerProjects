

function Food({foods}){   //The curly bracket represents the destructuring of only the foods prop


    return(
        <>
            <ul>
                {foods.map(food=><li key={food}>{food}</li>)}
            </ul>
        </>
    )
    
}

export default Food;