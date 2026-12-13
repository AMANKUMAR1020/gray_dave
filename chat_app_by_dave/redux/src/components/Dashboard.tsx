import { useGetCharacteristicQuery, useGetStartQuery } from "../services/pokemon";
import '../index.css';
import { useState } from "react";

export default function Dashboard() {
    const [selectedKey, setSelectedKey] = useState<string|null>(null);
    const {data, error, isLoading} = useGetStartQuery();
    const {data:charData, error:charError, isLoading:charIsLoading, refetch } = useGetCharacteristicQuery(selectedKey! ,{
        skip: !selectedKey
    });

    let content =  null;
    let charContent = null;
    
    if(charIsLoading){
        charContent = <div>Loading characteristic...</div>;
    }

    if(charError){
        charContent = <div>Error loading characteristic data</div>;
    }

    if (isLoading) {
        content = <div>Loading...</div>;
    }
    
    if (error) {
        content = <div>Error loading dashboard data</div>;
    }

    if(charData && charData.results){
        charContent = (<div className="container">
            <button onClick={()=>refetch()}>Refetch Characteristic Data</button>
            <h2>Characteristic Data:</h2>
            <ul>
                {charData.results.map((item) => (
                    <li key={item.name}>{item.name}</li>
                ))}
            </ul>
        </div>
        );
    }

    if(data && data.characteristic){
        content = (
            <div className="">
                <div className="container">Characteristic: {Object.entries(data.characteristic).map(([key, value])=>{
                    return <span 
                            className="hash-tag" 
                            key={value} 
                            onClick={()=>{setSelectedKey(key)}}
                            >{key}</span>
                })}
                </div>
            </div>
        );
    }


  return <div style={{display:"flex", margin:"5px"}}>{content}{charContent}</div>
}