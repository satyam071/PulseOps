import { createContext, useContext, useState } from 'react';
import type {ReactNode} from 'react';


interface RepoStatusContextType {
  isRepoFetched: boolean;
  setIsRepoFetched: (status: boolean) => void;
  markRepoFetched: () => void;
  resetRepoFetched: () => void;
}


const RepoStatusContext = createContext<RepoStatusContextType | null>(null);


export function RepoStatusProvider({ children }: { children: ReactNode }) {
  const [isRepoFetched, setIsRepoFetched] = useState<boolean>(false);

  const markRepoFetched = () => setIsRepoFetched(true);
  const resetRepoFetched = () => setIsRepoFetched(false);

  return (
    <RepoStatusContext.Provider
      value={{
        isRepoFetched,
        setIsRepoFetched,
        markRepoFetched,
        resetRepoFetched,
      }}
    >
      {children}
    </RepoStatusContext.Provider>
  );
}


export function useRepoStatus() {
  const context = useContext(RepoStatusContext);
  if (!context) {
    throw new Error('useRepoStatus must be used within a RepoStatusProvider');
  }
  return context;
}
