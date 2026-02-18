import { createContext, useState } from 'react';

export const SearchContext = createContext();

export const SearchProvider = ({ children }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <SearchContext.Provider value={{ searchQuery, setSearchQuery, sidebarOpen, setSidebarOpen }}>
      {children}
    </SearchContext.Provider>
  );
};
