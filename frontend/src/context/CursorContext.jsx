import { createContext, useContext, useState, useCallback } from 'react';

const CursorContext = createContext(null);

export function CursorProvider({ children }) {
    const [variant, setVariant] = useState('default');
    const [text, setText] = useState('');

    const enter = useCallback((v = 'hover', t = '') => {
        setVariant(v);
        setText(t);
    }, []);
    const leave = useCallback(() => {
        setVariant('default');
        setText('');
    }, []);

    return (
        <CursorContext.Provider value={{ variant, text, enter, leave }}>
            {children}
        </CursorContext.Provider>
    );
}

export const useCursor = () => useContext(CursorContext);
