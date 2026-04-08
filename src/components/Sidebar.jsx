import React, { useState } from "react";
import frootzaLogo from "../assets/frootza-logo.png";
import {
  Home,
  Tag,
  Image as ImageIcon,
  Store,
  PackagePlus,
  BookOpen,
  Bike,
  Ticket,
  Layers,
  Star,
  User,
  ChevronDown,
  ChevronRight,
} from "lucide-react";

const menuItems = [
  { title: "Dashboard", icon: Home, path: "/" },
  { title: "Daily Offer", icon: Tag, path: "/offers" },
  {
    title: "Slides",
    icon: ImageIcon,
    subItems: ["Add Slides", "Manage Slides"],
  },
  {
    title: "Restaurants",
    icon: Store,
    subItems: ["Add Restaurants", "Add Menu", "Menu List"],
  },
  {
    title: "Add Product",
    icon: PackagePlus,
    subItems: ["Add Product", "Product Order History"],
  },
  {
    title: "Recipes",
    icon: BookOpen,
    subItems: ["Recipe Category", "Recipe Detail"],
  },
  {
    title: "Delivery Boy",
    icon: Bike,
    subItems: ["Add Delivery Boy", "Delivery Boy Details"],
  },
  {
    title: "Coupons",
    icon: Ticket,
    subItems: ["Add New Coupons", "Coupons Details"],
  },
  {
    title: "My Orders",
    icon: Layers,
    subItems: ["Food Delivery Status", "Product Delivery Status"],
  },
  { title: "Ratings", icon: Star, path: "/ratings" },
  { title: "Profile", icon: User, path: "/profile" },
];

export default function Sidebar({ isOpen }) {
  const [openMenus, setOpenMenus] = useState({});

  const toggleMenu = (title) => {
    setOpenMenus((prev) => ({ ...prev, [title]: !prev[title] }));
  };

  return (
    <aside
      className={`bg-[#144726] text-white w-64 flex-shrink-0 transition-all duration-300 ${isOpen ? "translate-x-0" : "-translate-x-full hidden"}`}
    >
      <div className="h-16 flex items-center px-6 bg-white text-[#144726] font-bold text-xl border-b border-gray-200">
        <img className="mr-2 h-18 w-45 mt-2" src={frootzaLogo} alt="Logo" />
      </div>

      <nav className="p-4 space-y-1 h-[calc(100vh-4rem)] overflow-y-auto custom-scrollbar">
        {menuItems.map((item) => (
          <div key={item.title}>
            <button
              onClick={() => (item.subItems ? toggleMenu(item.title) : null)}
              className={`w-full flex items-center justify-between p-3 rounded-lg hover:bg-[#1a5b32] transition-colors ${item.title === "Dashboard" ? "bg-[#1a5b32]" : ""}`}
            >
              <div className="flex items-center space-x-3">
                <item.icon className="h-5 w-5 text-green-200" />
                <span className="font-medium text-sm">{item.title}</span>
              </div>
              {item.subItems &&
                (openMenus[item.title] ? (
                  <ChevronDown className="h-4 w-4" />
                ) : (
                  <ChevronRight className="h-4 w-4" />
                ))}
            </button>

            {item.subItems && openMenus[item.title] && (
              <div className="mt-1 ml-4 border-l border-green-700 pl-2 space-y-1">
                {item.subItems.map((subItem) => (
                  <a
                    href="#"
                    key={subItem}
                    className="block p-2 text-sm text-green-100 hover:text-white hover:bg-[#1a5b32] rounded-md transition-colors flex items-center"
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-green-500 mr-3"></div>
                    {subItem}
                  </a>
                ))}
              </div>
            )}
          </div>
        ))}
      </nav>
    </aside>
  );
}
