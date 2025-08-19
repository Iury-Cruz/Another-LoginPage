import facebookic from './icons/facebook.png'
import googleic from './icons/google.png'
import loginic from './icons/login.png'

function LoginP (){

    return (

        <>
            <section className="section-loginpage-container">
                <form className="form-loginpage-container">
                   
                    <h2 className="h2-loginpage-container">Welcome</h2>
                    <p className="UnderH2P-loginpage-container">Please enter your details to sign in</p>
                    <div className="div-loginpage-container">     
                        <input type="email" placeholder="Email" className="email-loginpage-container" />
                        <input type="password" placeholder="Password" className="password-loginpage-container" />
                        <div className="div-btn-loginpage-container"><input type="button" value={"Login"} className="btn-loginpage-container" /></div>
                    </div>
                     <div className="div-icon-container" id='googleicon-container'><a href=""><img src={googleic} alt="googleicon" className='img-loginpage-container' /></a></div>



                    <div className="div-icon-container" id='facebookicon-container' >
                        <a href=""><img src={facebookic} alt="facebookicon" className='img-loginpage-container' /></a>

                    </div>
                    <p className='signupmsg-p-container'>New here ? <a href="sign-up">Sign Up</a></p>
                </form>
            </section>
        </>
    )
}

export default LoginP