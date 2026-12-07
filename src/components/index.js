

function Introduction() {
  return (
   <div className="big-container">
        <div className="navbar-container">
            <div className="search-btn">
                <input type="search" placeholder="🔍GOLEK ONO DEWEEEE"/>
            </div>
            <div className="main-btn">
                <button>login</button>
                <button>Profile</button>
                <button>About</button>
            </div>
        </div>
        

        
        <div classNames="form-login-container">
            <div className="sub-form-login-container">
                <h3>silakan login</h3>
                <p>user name</p>
                <input type="text" placeholder="user name" />
                <p>password</p>
                <input type="text" placeholder="password" />
            </div>
        </div>
    </div>
  )
}

export default Introduction;
