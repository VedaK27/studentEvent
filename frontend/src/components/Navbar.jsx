import { Link } from "react-router-dom";

function Navbar() {
    return (
        <nav className="navbar">
            <h2>Student Event Manager</h2>

            <div>
                <Link to="/">Students</Link>
                <Link to="/events">Events</Link>
            </div>
        </nav>
    );
}

export default Navbar;