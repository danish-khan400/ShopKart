import React from "react";
import Button from "@mui/material/Button";
import Badge from "@mui/material/Badge";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";

import { RiMenu2Fill } from "react-icons/ri";
import { FaRegBell } from "react-icons/fa6";

import axios from "axios";
import { useNavigate } from "react-router-dom";

const Hearder = () => {
  const navigate = useNavigate();

  const [anchorMyAcc, setAnchorMyAcc] = React.useState(null);
  const open = Boolean(anchorMyAcc);

  const handleClick = (event) => {
    setAnchorMyAcc(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorMyAcc(null);
  };

  const logout = async () => {
    try {
      await axios.post(
        "http://localhost:5000/api/admin/logout",
        {},
        { withCredentials: true }
      );

      navigate("/admin/login");
    } catch (error) {
      console.log(error);
      alert("Logout failed");
    }
  };

  return (
    <header className="h-[60px] px-8 bg-white flex items-center justify-between border-b border-gray-200">
      <div className="part1">
        <Button className="!w-[40px] !h-[40px] !rounded-full !min-w-[40px] !text-[rgba(0,0,0,0.8)]">
          <RiMenu2Fill className="text-[18px] text-[rgba(0,0,0,0.8)]" />
        </Button>
      </div>

      <div className="part2 w-[40%] flex items-center justify-end gap-5">
        <Button className="!w-[40px] !h-[40px] !rounded-full !min-w-[40px] !text-[rgba(0,0,0,0.8)]">
          <Badge badgeContent={4} color="secondary">
            <FaRegBell className="text-[18px] text-[rgba(0,0,0,0.8)]" />
          </Badge>
        </Button>

        <div
          className="rounded-full w-[40px] h-[40px] overflow-hidden cursor-pointer"
          onClick={handleClick}
        >
          <img
            src="https://img.magnific.com/free-vector/blue-circle-with-white-user_78370-4707.jpg?semt=ais_hybrid&w=740&q=80"
            alt="Admin"
            className="w-full h-full object-cover"
          />
        </div>

        <Menu
          anchorEl={anchorMyAcc}
          open={open}
          onClose={handleClose}
          anchorOrigin={{
            vertical: "bottom",
            horizontal: "right",
          }}
          transformOrigin={{
            vertical: "top",
            horizontal: "right",
          }}
        >
          <MenuItem
  onClick={() => {
    handleClose();
    navigate("/admin/profile");
  }}
>
  My Profile
</MenuItem>
          <MenuItem onClick={handleClose}>Settings</MenuItem>

          <MenuItem
  onClick={async () => {
    try {
      await axios.post(
        "http://localhost:5000/api/admin/logout",
        {},
        { withCredentials: true }
      );

      window.location.href = "/admin/login";
    } catch (error) {
      console.log(error);
      alert("Logout failed");
    }
  }}
  className="!text-red-600"
>
  Logout
</MenuItem>
        </Menu>
      </div>
    </header>
  );
};

export default Hearder;