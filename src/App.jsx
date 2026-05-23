import { useTheme } from './contexts/themeContext.jsx'

function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <>
      <div className={`min-vh-100 bg-${theme} text-${theme === 'light' ? 'dark' : 'light'}`}>

        <header>

          <nav className="nav justify-content-center" data-bs-theme={theme}>
            <a className="nav-link active" href="#" aria-current="page">Active link</a>
            <a className="nav-link" href="#">Link</a>
            <button className="btn btn-outline-primary" onClick={toggleTheme}>Toggle Theme <i className={`bi ${theme === 'light' ? 'bi-moon' : 'bi-sun'}`}></i></button>
          </nav>

        </header>

        <main className="container text-center py-5">
          <h1 style={{ margin: '2rem auto' }}>Hello, World!</h1>
          <button className="btn btn-outline-primary" onClick={toggleTheme}>Toggle Theme <i className={`bi ${theme === 'light' ? 'bi-moon' : 'bi-sun'}`}></i></button>

          <div className="container my-5">
            <div className="row ${1| ,row-cols-2,row-cols-3, auto,justify-content-md-center,|}">



              <div className="card" style={{ width: '18rem', margin: '1rem auto' }} data-bs-theme={theme}>
                <img src="https://placedog.net/500" className="card-img-top" alt="random dog" />
                <div className="card-body">
                  <h5 className="card-title">Card title</h5>
                  <p className="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
                  <a href="#" className="btn btn-primary">Go somewhere</a>
                </div>
              </div>

              <div className="card" style={{ width: '18rem', margin: '1rem auto' }} data-bs-theme={theme}>
                <img src="https://placedog.net/500" className="card-img-top" alt="random dog" />
                <div className="card-body">
                  <h5 className="card-title">Card title</h5>
                  <p className="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
                  <a href="#" className="btn btn-primary">Go somewhere</a>
                </div>
              </div>

              <div className="card" style={{ width: '18rem', margin: '1rem auto' }} data-bs-theme={theme}>
                <img src="https://placedog.net/500" className="card-img-top" alt="random dog" />
                <div className="card-body">
                  <h5 className="card-title">Card title</h5>
                  <p className="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
                  <a href="#" className="btn btn-primary">Go somewhere</a>
                </div>
              </div>

            </div>
          </div>

        </main>

      </div>
    </>
  )
}

export default App
