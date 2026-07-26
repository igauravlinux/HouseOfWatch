import { useState } from "react";
import Logo from "./Logo";
import Container from "../common/Container";
import Icons from "./Icons";
import NavLinks from "./NavLinks";
import MobileIcons from "./MobileIcons";
import MobileMenu from "./MobileMenu";
import SearchOverlay from "../common/SearchOverlay";

function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-neutral-800 bg-neutral-950/90 backdrop-blur-lg">
        <Container>
          <div className="flex items-center justify-between h-20">
            <div className="justify-self-start">
              <Logo />
            </div>

            <div className="hidden lg:flex justify-center">
              <NavLinks />
            </div>

            <div className="justify-self-end flex items-center gap-5">
              <div className="hidden lg:flex">
                <Icons onSearchClick={() => setSearchOpen(true)} />
              </div>

              <div className="lg:hidden">
                <MobileIcons
                  onMenuToggle={() => setMobileMenuOpen(!mobileMenuOpen)}
                  onSearchClick={() => setSearchOpen(true)}
                />
              </div>
            </div>
          </div>
        </Container>
      </header>

      {/* Mobile Menu */}
      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
      />

      {/* Search Overlay */}
      <SearchOverlay
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
      />
    </>
  );
}

export default Header;
