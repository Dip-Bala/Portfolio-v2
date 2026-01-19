import { createContext, useContext, useState } from "react";

type NavItemType = "home" | "about" | "projects" | "blogs" | "contact" | "theme";
const NavContext = createContext<NavItemType>("home");

export function NavProvider({children}: {children: React.ReactNode}){
    const [navItem, setNavItem] = useState<NavItemType>("home");
    
    return(
        <NavContext.Provider value={navItem}>
            {children}
        </NavContext.Provider>
    )
}

export function useNavItem(){
    return useContext(NavContext);
}