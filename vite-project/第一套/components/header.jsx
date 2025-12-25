import axios from "axios"
import { useEffect,useState } from "react"

export default function Header({onFilterChange}){
    const [filters,setFilters]=useState({
        area:'不限',
        price:'不限',
        houseAge:'不限',
        property:'不限',    
        houseType:'不限'
    })
    const [filterOptions,setFilterOptions]=useState({})
    const getFilterOptions=async()=>{
        const res=await axios.get('http://localhost:3000/filters')
        setFilterOptions(res.data)
    }
    useEffect(()=>{
        getFilterOptions()
    },[])
    const handleFilterChange=(type,value)=>{
        const newFilters={...filters,[type]:value}
        setFilters(newFilters)
        onFilterChange(newFilters)//传递筛选条件给父组件
    }
    //价格区间映射
    const priceRanges={
        '3万以下':[0,30000],
        '3-5万':[30000,50000],
        '5-7万':[50000,70000],
        '7-9万':[70000,90000],
        '9万以上':[90000,Infinity]
    }
    return(
        <div>
            <input type="text" /> <button>搜索</button>
            {Object.entries({
                area:'位置',
                price:'均价',
                houseAge:'房龄',
                property:'品牌物业',
                houseType:'户型'
            }).map(([type,label])=>(
                <ul key={type} style={{display:"flex", listStyle:"none"}}>
                    <li style={{margin:"10px"}}>{label}</li>
                    {filterOptions[type]?.map(item=>(
                        <li key={item} style={{margin:"10px"}} onClick={()=>handleFilterChange(type,item)}>
                            {item}
                        </li>
                    ))}
                </ul>
            ))}
        </div>
    )
}