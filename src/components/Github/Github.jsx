import React, { useEffect, useState } from 'react'
import { useLoaderData } from 'react-router'

function Github() {
    const data = useLoaderData()
    // const [data, setData] = useState([])
    // // jb github component load ho, tbhi API call ho...
    // useEffect(() => {
    //     fetch(`https://api.github.com/users/hiteshchoudhary`)
    //     .then((res) => res.json())
    //     .then((data) => {
    //         setData(data);
    //     })
    // }, [])
    return ( 
        <>
        <div className="text-center m-4 bg-gray-600 text-white p-4 text-3xl">
            Github followers: {data.followers}
            <img src={data.avatar_url} alt='Githiub profile pic' width={299}/>
        </div>
        
        </>
     );
}

export default Github;

export const githubInfoLoader = async () => {
    const response = await fetch(`https://api.github.com/users/hiteshchoudhary`)
    return response.json()
}