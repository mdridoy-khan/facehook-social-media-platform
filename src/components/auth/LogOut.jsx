import { useNavigate } from "react-router-dom";
import LogoutIcon from "../../assets/icons/logout.svg";
const LogOut = () => {
  const navigate = useNavigate();
  const handleLogut = () => {
    navigate("/login");
  };
  return (
    <button className="icon-btn cursor-pointer" onClick={handleLogut}>
      <img src={LogoutIcon} alt="Logout Icon" />
    </button>
  );
};

export default LogOut;
