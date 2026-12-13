import {Link} from 'react-router-dom'

function Public() {
    const content = (
        <section className='public'>
            <header>
                <h1>Welcome to <span className='nowarp'>Dan D. Repair!</span></h1>
            </header>

            <main className='public_main'>
                <p>Located in Beautiful Downtown Foo City, Dan D. Repair
                    provides a trained staff ready to meet your tech repair needs.
                </p>
                <address className='public_addr'>
                    Dan D.Repair<br/>
                    555 Foo Drive<br/>
                    Foo city, CA 12435<br/>
                    <a href="+1234657980">(555) 555-5555</a>
                </address>
                <br/>
                <p>Owner:Dan Davidson</p>
            </main>
            <footer>
                <Link to="/login">Employee login</Link>
            </footer>
        </section>
    )
  return content
}

export default Public