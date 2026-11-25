import { faChevronDown } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { type ReactNode, useEffect, useId, useRef, useState } from "react";
import { useLocation } from "react-router-dom";

interface DropdownProps {
  align?: "end" | "start";
  children: ReactNode;
  label: ReactNode;
  toggleClassName: string;
}

// Closes on a click outside, on Escape and when the player reaches another page.
export default function Dropdown({ align = "start", children, label, toggleClassName }: DropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const menuId = useId();
  const { pathname } = useLocation();

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  useEffect(() => {
    function handleClick(event: MouseEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setIsOpen(false);
    }
    function handleKey(event: KeyboardEvent) {
      if (event.key === "Escape") setIsOpen(false);
    }
    document.addEventListener("click", handleClick);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("click", handleClick);
      document.removeEventListener("keydown", handleKey);
    };
  }, []);

  return (
    <div className="dropdown" ref={rootRef}>
      <button
        type="button"
        className={toggleClassName}
        aria-expanded={isOpen}
        aria-controls={menuId}
        onClick={() => {
          setIsOpen((current) => !current);
        }}
      >
        {label}
        <FontAwesomeIcon icon={faChevronDown} className="dropdown__arrow" />
      </button>
      {isOpen && (
        <ul id={menuId} className={align === "end" ? "dropdown__menu dropdown__menu--end" : "dropdown__menu"}>
          {children}
        </ul>
      )}
    </div>
  );
}
