import { useState, useEffect } from 'react';
import { getAllCategories } from '../api';
import CategoryLsit from '../components/CategoryList';
function Home()
{
    const [catalog, setCatalog] = useState([]);
    useEffect
    (
        () =>
        {
            getAllCategories().then
            (
                (data) =>
                {
                    setCatalog(data.categories);
                }   
            )
        },
        []
    )

    return (
        <div className="wrap">
            { /*<h1>Food router homepage</h1>*/}
            <CategoryLsit catalog={{catalog}} />
        </div>
    )
}
export default Home;