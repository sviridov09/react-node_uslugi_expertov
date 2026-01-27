import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { servicesContent } from '@/pages/Content';

interface Props {
  price?: number;
}

const Items: React.FC<Props> = ({ price = 500 }) => {
  const itemsArray = Object.entries(servicesContent).map(([key, value]) => ({
    id: key,
    ...value,
    link: `/services/${key}`,
  }));

  const doubled = [...itemsArray, ...itemsArray];

  const trackRef = useRef<HTMLDivElement>(null);
  const [animName, setAnimName] = useState("");

  useEffect(() => {
    const width = trackRef.current?.scrollWidth;
    if (!width) return;

    const name = "scrollDynamic";

    const style = document.createElement("style");
    style.innerHTML = `
      @keyframes ${name} {
        0% { transform: translateX(0); }
        100% { transform: translateX(-${width}px); }
      }
    `;
    document.head.appendChild(style);

    setAnimName(name);
  }, []);

  return (
    <div className="relative w-full overflow-hidden py-8">
      <div
        ref={trackRef}
        style={{
          display: "flex",
          whiteSpace: "nowrap",
          animation: animName ? `${animName} 150s linear infinite` : "none",
          animationPlayState: "running",
        }}
        onMouseEnter={e => (e.currentTarget.style.animationPlayState = "paused")}
        onMouseLeave={e => (e.currentTarget.style.animationPlayState = "running")}
      >
        {doubled.map(({ id, title, link, description, price: itemPrice }, index) => (
          <div
            key={id + index}
            className="min-w-[320px] max-w-[320px] mx-4"
          >
            <h3 className="text-xl text-[#471E00] font-semibold text-center">
              {title}
            </h3>
            <div className="pt-6 p-4 flex flex-col justify-between glass bg-[#99623227] h-[200px]">
              <p className="text-gray-700 flex-grow overflow-hidden whitespace-normal">
                {Array.isArray(description) 
                  ? description.map((item, index) => (
                      <span key={index}>
                        {item}
                        {index < description.length - 1 && <br />}
                      </span>
                    ))
                  : description
                }
              </p>

              <div className="mt-4 flex items-center justify-between">
                <span className="text-lg text-[#471E00] font-bold">
                  {itemPrice ?? price} ₽
                </span>
                <Link
                  to={link}
                  className="px-4 py-2 glass text-[#471E00] active:scale-105 hover:scale-110 transition"
                >
                  Подробнее
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Items;
