import { createContext, useContext, useState, useEffect } from 'react';
import { defaultData } from './defaultData';

const DataContext = createContext(null);

export function DataProvider({ children }) {
  const [data, setData] = useState(defaultData);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('portfolio_data');
      if (saved) {
        setData(JSON.parse(saved));
      }
    } catch (e) {}
    setLoaded(true);
  }, []);

  const updateData = (newData) => {
    setData(newData);
    localStorage.setItem('portfolio_data', JSON.stringify(newData));
  };

  const resetData = () => {
    setData(defaultData);
    localStorage.removeItem('portfolio_data');
  };

  return (
    <DataContext.Provider value={{ data, updateData, resetData, loaded }}>
      {children}
    </DataContext.Provider>
  );
}

export const useData = () => useContext(DataContext);
