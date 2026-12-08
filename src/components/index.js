import { useState } from "react";

function Introduction() {
    const [showLogin, setShowLogin] = useState(false)

    function handleToggleLogin() {
        setShowLogin((prev) => !prev)
    }
  return (
   <div className="big-container">
        <div className="navbar-container">
            <div className="search-btn">
                <input type="search" placeholder="🔍GOLEK ONO DEWEEEE"/>
            </div>
            <div className="main-btn">
                <button onClick={handleToggleLogin} type="button">login</button>
                <button>Profile</button>
                <button>About</button>
            </div>
        </div>
        

        {showLogin && (

        <div className="form-login-container">
            <div className="sub-form-login-container">
                <h3>silakan login</h3>
                <p>user name</p>
                <input type="text" placeholder="user name" />
                <p>password</p>
                <input type="text" placeholder="password" />
                <button>Register</button>
            </div>
        </div>
        )}
    </div>
  )
}

export default Introduction;
