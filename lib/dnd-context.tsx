import { createContext, useContext, useState, ReactNode, Dispatch, SetStateAction } from 'react';

// Define the context type
type DnDContextType = [string | null, Dispatch<SetStateAction<string | null>>];

// Create the context with default value
const DnDContext = createContext<DnDContextType>([null, () => {}]);

// Props for the provider
interface DnDProviderProps {
  children: ReactNode;
}

export const DnDProvider = ({ children }: DnDProviderProps) => {
  const [type, setType] = useState<string | null>(null);

  return (
    <DnDContext.Provider value={[type, setType]}>
      {children}
    </DnDContext.Provider>
  );
};

export default DnDContext;

// Hook for using the context
export const useDnD = (): DnDContextType => {
  return useContext(DnDContext);
};
