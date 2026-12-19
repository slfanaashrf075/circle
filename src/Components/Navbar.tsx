import {
  Navbar as HeroUiNavbar,
  NavbarBrand,
  NavbarContent,
  NavbarItem,
} from "@heroui/navbar";

import { Avatar, Dropdown, DropdownItem, DropdownMenu, DropdownTrigger } from "@heroui/react";
import { useContext } from "react";

import { Link, NavLink } from "react-router-dom";
import { authContext } from "../contexts/auth-context";

export default function Navbar() {
  const { isAuthenticated, user, logout } = useContext(authContext);

  return (
    <HeroUiNavbar shouldHideOnScroll>
      <NavbarBrand>
        <p className="font-bold text-inherit">
          <Link to={"/"}>Circle</Link>
        </p>
      </NavbarBrand>
      {isAuthenticated && (
        <NavbarContent className="hidden sm:flex gap-4" justify="center">
          <NavbarItem>
            <NavLink to={"/"}>Feed</NavLink>
          </NavbarItem>

          <NavbarItem>
            <NavLink to={"/Profile"}>Profile</NavLink>
          </NavbarItem>
        </NavbarContent>
      )}

      <NavbarContent justify="end">
        {isAuthenticated ? (
          <NavbarContent as="div" justify="end">
            <Dropdown placement="bottom-end">
              <DropdownTrigger>
                <Avatar
                  isBordered
                  as="button"
                  className="transition-transform"
                  color="secondary"
                  name={user?.name}
                  size="sm"
                  src={user?.photo}
                />
              </DropdownTrigger>
              <DropdownMenu aria-label="Profile Actions" variant="flat">
                <DropdownItem key="profile" className="h-14 gap-2">
                  <p className="font-semibold">Signed in as {user?.name}</p>
                  <p className="font-semibold">{user?.email}</p>
                </DropdownItem>
                <DropdownItem onPress={logout} key="logout" color="danger">
                  Log Out
                </DropdownItem>
              </DropdownMenu>
            </Dropdown>
          </NavbarContent>
        ) : (
          <>
            <NavbarItem className="hidden lg:flex">
              <Link to={"/auth/signup"}>Sign Up</Link>
            </NavbarItem>

            <NavbarItem className="hidden lg:flex">
              <Link to={"/auth/signin"}>Sign in</Link>
            </NavbarItem>
          </>
        )}
      </NavbarContent>
    </HeroUiNavbar>
  );
}
