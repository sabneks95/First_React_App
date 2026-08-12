import { useEffect, useState } from "react";
import moment from "moment";
import axiox from "axios";

export function DataBinding() {

    const [url] = useState("product.json")

    const [user, setUser] = useState('John');
    const [price] = useState(562000.30);
    const [windspeed] = useState(130);
    const [likes] = useState(284455656);
    const [styleClass] = useState('bg-danger');
    const [stock] = useState(true);
    const [items] = useState(['All', 'Electronics', 'Electrical', 'Wood', 'Fashion'])

    // Date type
    const [today] = useState(new Date());

    // regex expression
    const [regEx] = useState(/^\+91\d{10}$/);
    const [mobile] = useState('+919295926356')

    // API data model and Use
    const produuctModel = { title: '', price: 0, image: null, rating: { ratings: 0, reviews: 0, rate: 0 }, features: [] };
    const [product, setProduct] = useState(produuctModel)

    // API calls with AJAX XMLHttpRequest
    // function LoadData() {
    //     let http = new XMLHttpRequest();
    //     http.open('GET', "product.json", true);
    //     http.send();

    //     http.onreadystatechange = function () {
    //         if (http.readyState === 4) {
    //             // console.log(JSON.parse(http.responseText));
    //             setProduct(JSON.parse(http.responseText));
    //         }
    //     }
    // }


    // Using JavaScript fetch method

    // function LoadData() {
    //     fetch("product.json")
    //         .then(res => res.json())
    //         .then(productData => { setProduct(productData) })
    //         .catch(err => { throw err })
    // }

    // using AXIOS Library API call
    function LoadData() {
        axiox.get(url)
            .then(res => {
                setProduct(res.data)
            })
            .catch(err => { throw err })
    }

    useEffect(() => {
        setTimeout(() => {
            LoadData();
            setUser("David");
        }, 1000)
    }, [])


    return (
        <div className="container-fluid">
            <h3>Data Binding Component Loaded</h3>
            <p>Hello, <b>{user}</b> </p>

            {/* product json data load */}
            <div className="row bg-light" >
                <div className="col-3">
                    <img src={product.image} alt={product.title} />
                </div>
                <div className="col-7">
                    <div className="fw-bold fs-5">{product.title} </div>
                    <div>
                        <span className="badge bg-success rounded ">{product.rating.rate}<span className="bi bi-star-fill"></span></span>
                        <span className="fw-bold text-secondary mx-2">{product.rating.ratings} ratings & {product.rating.reviews} reviews</span>
                    </div>
                    <div >
                        <ul className="list-unstyled mt-3">
                            {product.features.map((feature) => <li className="bi bi-dot my-1" key={feature}>{feature}</li>)}
                        </ul>
                    </div>
                </div>
                <div className="col-2">
                    <div className="fw-bold fs-5">{product.price.toLocaleString('en-in', { style: "currency", currency: "INR", minimumFractionDigits: 0, maximumFractionDigits: 0 })} </div>
                </div>
            </div>

            <br />
            <p>{price.toLocaleString('en-in', { style: 'currency', currency: 'INR' })}</p>
            <p>Wind Speed is {windspeed.toLocaleString('en-in', { style: 'unit', unit: 'kilometer-per-hour' })}</p>
            <p>
                <span className="bi bi-hand-thumbs-up">{likes.toLocaleString('en-in', { notation: 'compact' })} </span>Likes
            </p>

            {/* JS Binding technique ${} */}
            <p className={`text-center text-wrapping text-white ${styleClass}`}>Dynamic Style added on this text</p>
            {/* Use of if and else */}
            <p>Stock: {(stock === true) ? 'Avalilable' : 'Not Available'}</p>

            {/* Binding Array ELement in UI */}
            <div>
                <select name="" id="">
                    {items.map(item => <option key={item}>{item}</option>)}
                </select>
                <ul className="list-group w-25">
                    {items.map(item => <li key={item} className="list-group-item list-group-item-danger"><input type="checkbox" /><span>{item}</span></li>)}
                </ul>
            </div>

            {/* Date Types Example */}
            <div className="container-fluid">
                <p>{moment(today).format('DD dddd MMM, yyyy')}</p>
            </div>

            {/* regex expression */}
            <div>
                <p>{(mobile.match(regEx) ? mobile : 'Invalid Mobile')}</p>
            </div>
        </div>
    )
}