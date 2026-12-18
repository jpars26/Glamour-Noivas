import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { computeAvailableFilterOptions, filterProducts, parseFilterParam } from "../utils/productFilters";

// Filtros na URL (?modelo=princesa&cor=rosa&tamanho=4&codigo=DM3), para o
// link filtrado poder ser compartilhado. Na Iara essa lógica estava
// duplicada em duas páginas; aqui é um hook só.
const PARAM_TO_KEY = { cor: "colors", modelo: "models", tamanho: "sizes" };

export const useCatalogFilters = (products) => {
  const [searchParams, setSearchParams] = useSearchParams();

  const selected = useMemo(
    () => ({
      colors: parseFilterParam(searchParams.get("cor")),
      models: parseFilterParam(searchParams.get("modelo")),
      sizes: parseFilterParam(searchParams.get("tamanho")),
    }),
    [searchParams]
  );
  const code = searchParams.get("codigo") ?? "";

  const options = useMemo(() => computeAvailableFilterOptions(products), [products]);
  const filtered = useMemo(
    () => filterProducts(products, { ...selected, code }),
    [products, selected, code]
  );

  const hasActiveFilter =
    selected.colors.length + selected.models.length + selected.sizes.length > 0 || code.trim() !== "";

  const toggle = (param, value) => {
    const current = selected[PARAM_TO_KEY[param]];
    const next = current.includes(value) ? current.filter((item) => item !== value) : [...current, value];
    const params = new URLSearchParams(searchParams);
    if (next.length) params.set(param, next.join(","));
    else params.delete(param);
    setSearchParams(params, { replace: true });
  };

  const setCode = (value) => {
    const params = new URLSearchParams(searchParams);
    if (value.trim()) params.set("codigo", value);
    else params.delete("codigo");
    setSearchParams(params, { replace: true });
  };

  const clear = () => setSearchParams({}, { replace: true });

  return { options, selected, code, filtered, hasActiveFilter, toggle, setCode, clear };
};
