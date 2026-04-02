import React from 'react'
import { useState,useEffect } from 'react';
import Card from './Card';

const Page = () => {
    
    const [index, setIndex] = useState(1)
    const [data, setData] = useState([])

    const images = async function(index){
        const response= await fetch(`https://picsum.photos/v2/list?page=${index}&limit=2%%grayscale`)
        const d= await response.json();
        setData(d);
    }

    useEffect(()=>{
        images(index);
    },[index])

    return (
        <div className='flex flex-col gap-20'>
            <Card/>
            <div className='flex flex-wrap rounded-2xl justify-between gap-10'>
                { data.map((elem)=>(
                    <img key={elem.id} src={elem.download_url} alt='img' className='w-70 h-60 object-cover rounded-lg'/>
                ))}
            </div>
            <div className='flex  justify-center gap-10 items-center text-2xl'>
                <button onClick={()=>{
                    if(index>1)setIndex(index-1)
                }} className='p-3 pl-6 pr-6 text-2xl bg-white text-black rounded-2xl'>Prev</button>
                <h1>{index}</h1>
                <button onClick={()=>(setIndex(index+1))} className='p-3 pl-6 pr-6 text-2xl bg-white text-black rounded-2xl'>Next</button>
            </div>

        </div>
    )
}

export default Page