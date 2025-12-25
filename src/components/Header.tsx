import logo from "../assets/images/logo-large.svg";
import cup from "../assets/images/icon-personal-best.svg";

const Header = () => {
  return (
    <header>
      <div>
        <img src={logo} alt="Typing speed test logo" />
      </div>
      <div>
        <img src={cup} alt="Personal best icon" />
        <p>
          <span>Personal best:</span> 92 WPM
        </p>
      </div>
    </header>
  );
};

export default Header;
