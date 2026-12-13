import {Link} from 'react-router-dom'

function DashHeader() {
    const content =(
        <header className='dash-header'>
            <div className="dash-header_container">
                <Link to="/dash/notes">
                    <h1 className='dash-header_title'>teactNotes</h1>
                </Link>
                <nav className='dash-header_nav'>
                    {/*add nav button later*/}
                </nav>
            </div>
        </header>
    )

    return content
}

export default DashHeader