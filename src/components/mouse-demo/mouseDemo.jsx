import { useEffect, useState } from "react";
import axios from "axios";
import './mouseDemo.css'


export function MouseDemo() {

    const [products, setProducts] = useState([{ id: 0, image: null }]);
    const [preview, setPreview] = useState('');

    function LoadProducts() {
        axios.get(`https://fakestoreapi.com/products/category/jewelery`)
            .then(response => {
                setProducts(response.data);
                setPreview(response.data[0].image);
            })
    }

    function handleMouseOver(e){
        setPreview(e.target.src)
    }

    useEffect(() => {
        LoadProducts();
    }, [])

    return (
        <div className="container-fluid">
            <div className="row">
                <div className="col-2">
                    {
                        products.map(product =>
                            <div key={product.id} className="my-4 border-style">
                                <img onMouseOver={handleMouseOver} src={product.image} width="30" height="50" />
                            </div>
                        )
                    }
                </div>
                <div className="col-10">
                    <img src={preview} width="400px" height="400px" className="mt-4" />
                </div>
            </div>
        </div>
    )
}