import { forwardRef } from 'react';
import {  NavLink } from 'react-router-dom';
// import searchIMG from '@/assets/icons/search.svg?url';
import { useState } from 'react';
// import Fuse from "fuse.js";
// import { pages } from "@/components/pags";
// import { servicesContent } from '@/pages/Content';
import brand from '@/assets/icons/urist1.svg?url';
import { useRef } from 'react';
import { useEffect } from 'react';



const Header = forwardRef<HTMLElement>((_, ref) => {
  const [isWhite, setIsWhite] = useState(false);
  const sentinelRef = useRef<HTMLDivElement>(null);

 
  

  useEffect(() => {
  if (!sentinelRef.current) return;

  const observer = new IntersectionObserver(
    ([entry]) => {
      setIsWhite(entry.isIntersecting);
    },
    { threshold: 0 }
  );

  observer.observe(sentinelRef.current);
  return () => observer.disconnect();
}, []);

  return (
    <>
    <header
    ref={ref}
    className={`
      fixed top-0 w-full z-50   transition-colors duration-300
      ${isWhite ? 'bg-transparent text-white' : 'bg-white text-black'}
    `}
  >
      
      <nav className="flex items-center md:px-60   flex-row gap-10">
        <div className='flex'><img className='max-w-[54px] max-h-[54px]' src={brand} alt="" /></div>
        <div className=" gap-4 flex w-[80%] py-6 items-center flex-grow">
          <NavLink
            to="/"
             onClick={() => setTimeout(() => window.scrollTo({ top: 0, behavior: "smooth" }), 500)}
            className={({ isActive }) =>
              `transition-all duration-500   ${isActive
                ? "border-b-2 border-[#f5c161] font-evolventaBold transition-colors duration-200"
                : "hover:bg-[#0000008c] text-black px-2 py-1 rounded-3xl transition-colors duration-200"}`
            }
          >
            Главная
          </NavLink>
          <NavLink
            to="/catalog"
            onClick={() => setTimeout(() => window.scrollTo({ top: 0, behavior: "smooth" }), 500)}
            className={({ isActive }) =>
              `transition-all duration-500  ${isActive
                ? "border-b-2 text-black border-[#f5c161] font-evolventaBold transition-colors duration-200"
                : "hover:bg-[#0000008c] px-2 py-1 rounded-3xl transition-colors duration-200"}`
            }
          >
            Новостройки
          </NavLink>
          
        </div>
      </nav>
      
    </header>
    {}
    <div
      ref={sentinelRef}
      className="absolute top-[100px] h-px w-px pointer-events-none"
    />
  </>
  );
});

export default Header;
