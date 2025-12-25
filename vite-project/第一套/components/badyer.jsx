export default function Bodyer({houses}){
    return(
        <div>
            {houses.map(item=>(
                <ul key={item.id}>
                    <li><strong>{item.name}</strong></li>
                    <li>地址：{item.address}</li>
                    <li>标签：{item.tags}</li>
                    <li>挂牌量：{item.resaleCount}</li>
                    <li>户型：{item.houseType}</li>
                    <li>房龄：{item.houseAge}</li>
                    <li>物业：{item.propertyCompany}</li>
                    <li>单价：{item.pricePerM2.toLocaleString()}元/平方米</li>
                </ul>
            ))}
        </div>
    )
}