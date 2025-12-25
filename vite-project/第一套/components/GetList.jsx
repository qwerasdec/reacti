import { useEffect, useState } from "react";
import Header from "./header";
import Bodyer from "./badyer";
import axios from "axios";
import { dividerProps } from "element-plus";

export default function GetList(){
    const [allHouses,setAllHouses]=useState([])
    const [filteredHoust,setFilterHouses]=useState([])
    useEffect(()=>{
        const getHouses=async()=>{
            const res=await axios.get('http://localhost:3000/houses')
            setAllHouses(res.data)
            setFilterHouses(res.data)
        }
        getHouses()
    },[])
    const handleFilter=(filters)=>{
        let result=[...allHouses]
    }
   // 1. 筛选位置（area）
    if (filters.area !== '不限') {
      result = result.filter(house => 
        house.address.includes(filters.area)
      )
    }
    if(filters.price!=='不限'){
        const priceRanges={
                    '3万以下': [0, 30000],
            '3-5万': [30000, 50000],
            '5-7万': [50000, 70000],
            '7-9万': [70000, 90000],
            '9万以上': [90000, Infinity]
        }
            const [min,max]=priceRanges[filters.price]
            result=result.filter(house=>
                house.pricePerM2>=min&&house.pricePerM2<max
            )
    }
    if(filters.houseAge!=='不限'){
        result=result.filter(house=>
            house.houseAge===filters.houseAge
        )
    }

    if(filters.property!=='不限'){
        result=result.filter(house=>
            house.propertyCompany===filters.property
        )
    }
    if(filters.houseType!=='不限'){
        result=result.filter(house=>
            house.houseType===filters.houseType
        )
    }
    setFilterHouses(result)
}
return(
    <div>
        <Header onFilterChange={handleFilter} />
        <Bodyer filterob={filteredHoust} />
    </div>
)