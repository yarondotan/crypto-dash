import { Link } from "react-router";

const Header = () => {
  return (
    <div className="top-nav">
      {/* <a href="/">Home</a>
      <a href="/about">About</a> the href will reload the pages */}
      {/*Link will navigate without reloading the pages*/}
      <Link to="/">Home</Link> <Link to="/about">About</Link>
    </div>
  );
};

export default Header;
