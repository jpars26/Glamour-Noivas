import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

// "Minha Seleção" — equivalente aos Favoritos da Iara, mas:
//  - carrega o que estava salvo no localStorage ao abrir o site
//    (na Iara a lista era salva, mas nunca relida);
//  - guarda só o necessário de cada peça (id, código, nome, categoria).
const STORAGE_KEY = "glamour:selecao";

const SelectionContext = createContext(null);

const readStorage = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

const toStoredItem = ({ id, code, name, category, image }) => ({ id, code, name, category, image });

export const SelectionProvider = ({ children }) => {
  // Começa vazio e lê o localStorage depois de montar: assim o HTML gerado no
  // build (pré-renderização) e o primeiro render no navegador são iguais.
  const [items, setItems] = useState([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setItems(readStorage());
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // modo privado / storage cheio: segue só em memória
    }
  }, [items, loaded]);

  const isSelected = useCallback((id) => items.some((item) => item.id === id), [items]);

  const toggle = useCallback((product) => {
    setItems((prev) =>
      prev.some((item) => item.id === product.id)
        ? prev.filter((item) => item.id !== product.id)
        : [...prev, toStoredItem(product)]
    );
  }, []);

  const remove = useCallback((id) => setItems((prev) => prev.filter((item) => item.id !== id)), []);
  const clear = useCallback(() => setItems([]), []);

  const value = useMemo(
    () => ({ items, isSelected, toggle, remove, clear }),
    [items, isSelected, toggle, remove, clear]
  );

  return <SelectionContext.Provider value={value}>{children}</SelectionContext.Provider>;
};

export const useSelection = () => {
  const context = useContext(SelectionContext);
  if (!context) throw new Error("useSelection precisa estar dentro de <SelectionProvider>");
  return context;
};
