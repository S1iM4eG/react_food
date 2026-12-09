import Meal from './Meal';

function MealList(props)
{
    return(
        <div className="category-list">
            {
                props.meal.map
                (
                    meal => 
                    {
                        {/* <Meal key={meal.idMeal} props={meal} /> */}
                        return <Meal meal={meal} />
                    }
                )
            }

        </div>

    )
}
export default MealList;