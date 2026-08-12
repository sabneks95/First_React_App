import axios from "axios"
import { useEffect, useState } from "react"


export function FakeStore() {


    const [products, setProducts] = useState([{ id: 0, title: '', price: 0, image: null, category: '', description: '', rating: [{ rate: 0, count: 0 }] }])
    const [categories, setCategories] = useState([])

    function LoadProducts() {
        axios.get('https://fakestoreapi.com/products')
            .then(res => {
                setProducts(res.data)
            })
    }

    function LoadCategories(){
         axios.get('https://fakestoreapi.com/products/categories')
            .then(res => {
                setCategories(res.data)
            })
    }

    useEffect(() => {
        LoadProducts()
        LoadCategories()
    }, [])

    return (
        <div className="container-fluid ">
            <header className="d-flex justify-content-between p-2 bg-light mx-3 align-items-center">
                <span className="fw-bold fs-5 text-primary">Shop Direct</span>
                <div>
                    <div className="input-group ">
                        <input type="text" classname="form-control" placeholder="Search products..." />
                        <button className="btn bi bi-search"></button>
                    </div>
                </div>
                <div>
                    <span className="bi bi-cart"></span>
                    <span className="bi bi-bell mx-3"></span>
                    <span className="bi bi-person-fill"></span>
                </div>
            </header>
            <main className="row mx-3">
                <nav className="col-2 bg-bg-light-subtle p-3">
                    <div className="fw-bold text-primary fs-4">Welcome Back</div>
                    <div>Manage YOur Shopping</div>
                    <ul className="list-group mt-4">
                        <li className="list-group-item"><span className="bi bi-house-door-fill"></span> Home</li>
                        <li className="list-group-item"><span className="bi bi-ticket-fill"></span> Catogories</li>
                        <li className="list-group-item"><span className="bi bi-gear-fill"></span> Settings</li>
                        <li className="list-group-item"><span className="bi bi-house-door-fill"></span> Home</li>
                    </ul>
                </nav>
                <section className="col-10 ">
                    <div className="w-100 p-3">
                            <div className="fw-bold fs-1 ">Explore Products</div>
                    </div>
                    <div className="row">
                        <div className="col-3">
                            <div className="card p-2 m-2">
                                <div className="card-header d-flex justify-content-between">
                                    <span className="fw-bold">Filter</span>
                                    <span className="text-primary">Clear All</span>

                                </div>
                                <div className="card-body">
                                    <dl>
                                        <dt>Categories</dt>
                                        <dd className="mt-3">
                                            {
                                                categories.map(category =>
                                                    <div key={category}><input type="checkbox" className="form-check-input" /> <label>{category.toUpperCase()}</label> </div>
                                                )
                                            }
                                        </dd>
                                        <dt>Top Brands</dt>
                                        <dd className="mt-3">
                                            <button className="btn btn-light">Samsung</button>
                                            <button className="btn btn-light mx-2 my-2">Lee Copper</button>
                                            <button className="btn btn-light">Samsung</button>

                                        </dd>
                                    </dl>
                                </div>
                            </div>
                        </div>
                        <div className="col-9">
                            <div className="d-flex overflow-auto flex-wrap" style={{ height: '600px' }}>
                                {
                                    products.map(product =>
                                        <div key={product.id} className="card m-2 p-2" style={{ width: '200px' ,height: 'auto' }}>
                                            <img src={product.image} className="card-img-top" hright='110' alt={product.title} />
                                            <div className="card-body overflow-auto" style={{ height: '100px' }}>
                                                {product.title}
                                            </div>
                                            <div className="card-body">
                                                <dl>
                                                    <dt>Price</dt>
                                                    <dd>{product.price}</dd>
                                                    <dt>Ratings</dt>
                                                    <dd>{product.rating.rate} <span className="bi bi-star-fill text-success"></span> </dd>
                                                </dl>
                                            </div>
                                            <div className="card-footer">
                                                <button className="btn btn-warning w-100 bi bi-cart4">Add To Cart</button>

                                            </div>
                                        </div>
                                    )
                                }
                            </div>
                        </div>
                    </div>
                </section>
            </main>
        </div>
    )
}