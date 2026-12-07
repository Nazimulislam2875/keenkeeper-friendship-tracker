import { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react';
import { createInteraction, getInteractions, saveInteractions } from '../utils/interactionStorage.js';

const InteractionContext = createContext(null);

export function InteractionProvider({ children }) {
  const [interactions, setInteractions] = useState(() => getInteractions());
  const interactionsRef = useRef(interactions);

  const addInteraction = useCallback((details) => {
    const interaction = createInteraction(details);
    const updatedInteractions = [...interactionsRef.current, interaction];

    // Persist before updating in-memory state so failures can be reported to the caller.
    saveInteractions(updatedInteractions);
    interactionsRef.current = updatedInteractions;
    setInteractions(updatedInteractions);
    return interaction;
  }, []);

  const value = useMemo(() => ({ interactions, addInteraction }), [interactions, addInteraction]);

  return <InteractionContext.Provider value={value}>{children}</InteractionContext.Provider>;
}

export function useInteractions() {
  const context = useContext(InteractionContext);
  if (!context) throw new Error('useInteractions must be used inside InteractionProvider.');
  return context;
}
