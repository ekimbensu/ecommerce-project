import { useState } from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { User, Search, Heart, Menu, X, Phone, Mail, ChevronDown } from "lucide-react";
import Gravatar from "../components/Gravatar";
import CartDropdown from "../components/CartDropdown";
import { categoryPath } from "../utils/categoryHelpers";
import instagramIcon from "../icons/instagram.svg";
import facebookIcon from "../icons/facebook.svg";
import twitterIcon from "../icons/x.svg";
import youtubeIcon from "../icons/youtube.svg";

const menu = [
  { name: "Home", to: "/" },
  { name: "Shop", to: "/shop" },
  { name: "About", to: "/about" },
  { name: "Blog", to: "/blog" },
  { name: "Contact", to: "/contact" },
  { name: "Pages", to: "/team" },
];

function Header() {
  const [open, setOpen] = useState(false);
  const [shopOpen, setShopOpen] = useState(false);
  const user = useSelector((state) => state.client.user);
  const categories = useSelector((state) => state.product.categories);
  const isLoggedIn = Boolean(user && user.email);

  const columns = [
    { title: "Kadın", list: categories.filter((category) => category.gender === "k") },
    { title: "Erkek", list: categories.filter((category) => category.gender === "e") },
  ];

  return (
    <header className="w-full">
      <div className="hidden md:flex px-8 py-3 w-full bg-[#252B42] text-white items-center justify-between gap-5">
        <div className="flex items-center gap-4">
          <Phone size={16} />
          <span className="font-montserrat font-bold text-sm">(225) 555-0118</span>
          <Mail size={16} />
          <span className="font-montserrat font-bold text-sm">michelle.rivera@example.com</span>
        </div>
        <p className="font-montserrat font-bold text-sm">Follow Us and get a chance to win 80% off</p>
        <div className="flex items-center gap-5">
          <p className="font-montserrat font-bold text-sm">Follow us: </p>
          <img src={instagramIcon} alt="Instagram" className="w-4 h-4" />
          <img src={youtubeIcon} alt="YouTube" className="w-4 h-4" />
          <img src={twitterIcon} alt="Twitter" className="w-4 h-4" />
          <img src={facebookIcon} alt="Facebook" className="w-4 h-4" />
        </div>
      </div>

      <div className="relative w-full flex items-center justify-between px-4 md:px-8 py-4 bg-white">
        <Link to="/" className="font-montserrat font-bold text-2xl leading-8 tracking-[0.1px] text-[#252B42]">
          Bandage
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          {menu.map((item) => (
            <div key={item.name} className="relative group flex items-center gap-1 py-4 -my-4">
              <Link to={item.to} className="font-montserrat font-bold text-sm text-[#737373]">
                {item.name}
              </Link>
              {item.name === "Shop" && <ChevronDown size={16} className="text-[#737373]" />}

              {item.name === "Shop" && categories.length > 0 && (
                <div className="absolute left-0 top-full z-50 hidden group-hover:flex group-focus-within:flex gap-[90px] min-w-[413px] bg-white px-[25px] py-6 shadow-lg">
                  {columns.map((column) => (
                    <div key={column.title} className="flex flex-col gap-4">
                      <h6 className="font-montserrat font-bold text-sm leading-6 tracking-[0.2px] text-[#252B42] pb-3">
                        {column.title}
                      </h6>
                      {column.list.map((category) => (
                        <Link
                          key={category.id}
                          to={categoryPath(category)}
                          className="font-montserrat font-bold text-sm leading-6 tracking-[0.2px] text-[#737373] hover:text-[#23A6F0]"
                        >
                          {category.title}
                        </Link>
                      ))}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>

        <div className="flex items-center gap-4 text-[#23A6F0]">
          {isLoggedIn ? (
            <div className="hidden md:flex relative group items-center gap-2 py-4 -my-4 cursor-pointer">
              <Gravatar email={user.email} size={32} alt={user.name} className="w-8 h-8 rounded-full" />
              <span className="font-montserrat font-bold text-sm">{user.name}</span>
              <ChevronDown size={16} />
              <div className="absolute right-0 top-full z-50 hidden group-hover:flex group-focus-within:flex flex-col min-w-[200px] bg-white shadow-lg py-2">
                <Link
                  to="/orders"
                  className="px-5 py-3 font-montserrat font-bold text-sm text-[#737373] hover:text-[#23A6F0]"
                >
                  Previous Orders
                </Link>
              </div>
            </div>
          ) : (
            <div className="hidden md:flex items-center gap-1">
              <User size={18} />
              <Link to="/login" className="font-montserrat font-bold text-sm">Login</Link>
              <span className="font-montserrat font-bold text-sm">/</span>
              <Link to="/signup" className="font-montserrat font-bold text-sm">Register</Link>
            </div>
          )}
          <Search size={18} />
          <CartDropdown />
          <div className="hidden md:flex items-center gap-1">
            <Heart size={18} />
            <span className="font-montserrat text-sm">1</span>
          </div>
          <button onClick={() => setOpen(!open)} className="md:hidden text-[#252B42]">
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="md:hidden flex flex-col items-center gap-6 py-8 bg-white">
          {menu.map((item) =>
            item.name === "Shop" ? (
              <div key={item.name} className="flex flex-col items-center gap-4">
                <div className="flex items-center gap-2">
                  <Link
                    to={item.to}
                    onClick={() => setOpen(false)}
                    className="font-montserrat font-normal text-[30px] leading-[45px] text-[#737373]"
                  >
                    {item.name}
                  </Link>
                  <button onClick={() => setShopOpen(!shopOpen)} className="text-[#737373]">
                    <ChevronDown size={24} className={shopOpen ? "rotate-180" : ""} />
                  </button>
                </div>
                {shopOpen && (
                  <div className="flex gap-12">
                    {columns.map((column) => (
                      <div key={column.title} className="flex flex-col items-center gap-3">
                        <h6 className="font-montserrat font-bold text-sm text-[#252B42]">{column.title}</h6>
                        {column.list.map((category) => (
                          <Link
                            key={category.id}
                            to={categoryPath(category)}
                            onClick={() => setOpen(false)}
                            className="font-montserrat font-bold text-sm text-[#737373]"
                          >
                            {category.title}
                          </Link>
                        ))}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={item.name}
                to={item.to}
                onClick={() => setOpen(false)}
                className="font-montserrat font-normal text-[30px] leading-[45px] text-[#737373]"
              >
                {item.name}
              </Link>
            )
          )}
          {isLoggedIn ? (
            <div className="flex flex-col items-center gap-3 text-[#23A6F0]">
              <div className="flex items-center gap-2">
                <Gravatar email={user.email} size={32} alt={user.name} className="w-8 h-8 rounded-full" />
                <span className="font-montserrat font-bold text-sm">{user.name}</span>
              </div>
              <Link to="/orders" onClick={() => setOpen(false)} className="font-montserrat font-bold text-sm text-[#737373]">
                Previous Orders
              </Link>
            </div>
          ) : (
            <div className="flex items-center gap-2 font-montserrat font-bold text-sm text-[#23A6F0]">
              <Link to="/login" onClick={() => setOpen(false)}>Login</Link>
              <span>/</span>
              <Link to="/signup" onClick={() => setOpen(false)}>Register</Link>
            </div>
          )}
        </nav>
      )}
    </header>
  );
}

export default Header;