import { useEffect, useState } from "react"

export function DataBinding() {

    const [user, setUser] = useState('John');
    const [price, serPrice] = useState(562000.30);
    const [windspeed, setwindspeed] = useState(130);
    const [likes, setlikes] = useState(284455656);
    const [styleClass, setStyleClass] = useState('bg-danger');
    const [stock, setStock] = useState(true);
    const [items] = useState(['All', 'Electronics', 'Electrical', 'Wood', 'Fashion'])

    useEffect(() => {
        setTimeout(() => {
            setUser("David");
        }, 1000)
    }, [])


    return (
        <div>
            <h3>Data Binding Component Loaded</h3>
            <p>hello, <b>{user}</b> </p>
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
        </div>
    )
}