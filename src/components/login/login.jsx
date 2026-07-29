
export function Login() {
    return (
        <div className="d-flex justify-content-center">
            <form className="form-container alert alert-dismissible alert-warning">
                <h3 className="bi bi-person-fill">User Login</h3>
                <button className="btn btn-close" data-bs-dismiss="alert"></button>
                <dl>
                    <dt>User Name: </dt>
                    <dt><input type='text' className="form-control" /></dt>
                    <dt>Password: </dt>
                    <dt><input type='password' className="form-control" /></dt>
                </dl>
                <button type="submit" className="btn btn-warning w-100">Login</button>
            </form>
        </div>
    )
}