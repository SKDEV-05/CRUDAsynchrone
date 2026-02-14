import { useEffect ,useState} from "react";
import { productSelector } from "./selectors/selector";
import { useDispatch,useSelector } from "react-redux";
import { deleteData, getData } from "./thunks/thunks";
import { useNavigate } from "react-router-dom";
export default function App(){

    const navigate = useNavigate();

        const dispatch = useDispatch();
        
    const productsSelector = useSelector(productSelector)
     useEffect(()=>{
        dispatch(getData())
    },[dispatch])
    const deleteProduct = (e,product)=>{
        e.preventDefault();
        dispatch(deleteData(product))
    }
    const updateProduct = (e,product)=>{
        e.preventDefault();
        navigate('/edit',{state:{product}})
    }
        
   

    return(
        <div>
            <h1>Products</h1>
            <button onClick={()=>navigate("/add")}>Add Product</button>
            <table border={2}>
                <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Description</th>
                    <th>Price</th>
                    <th>QTE</th>
                    <th>Actions</th>


                </tr>
                <tbody>
                    {productsSelector&& productsSelector.map((product)=>(
                        <tr key={product.id}>
                            <td>{product.id}</td>
                            <td>{product.nameProduct}</td>
                            <td>{product.descriptionProduct}</td>
                            <td>{product.priceProduct}</td>
                            <td>{product.qtyProduct}</td>
                            <td><button onClick={(e)=>deleteProduct(e,product)}>Suprimer</button><button onClick={(e)=>updateProduct(e,product)}>Modifier</button></td>
                            </tr>
                    ))} 
                </tbody>
            </table>
        </div>
    )
            

    
}