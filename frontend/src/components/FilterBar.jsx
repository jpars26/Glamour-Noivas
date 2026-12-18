import { colorHex } from "../data/colors";
import { displayLabel } from "../utils/productFilters";

const Chip = ({ active, onClick, children, label }) => (
  <button
    type="button"
    aria-pressed={active}
    aria-label={label}
    onClick={onClick}
    className={`rounded-full border px-4 py-1.5 text-xs tracking-wide transition-colors ${
      active
        ? "border-midnight bg-midnight text-pearl"
        : "border-line bg-surface text-midnight/70 hover:border-champagne hover:text-midnight"
    }`}
  >
    {children}
  </button>
);

const Group = ({ title, children }) => (
  <div className="flex flex-wrap items-center gap-2">
    <span className="eyebrow mr-1">{title}</span>
    {children}
  </div>
);

const FilterBar = ({
  options,
  selected,
  onToggle,
  onClear,
  codeValue = "",
  onCodeChange,
  sizeLabel = "Tamanho",
  sizeSuffix = "",
}) => {
  const hasActive =
    selected.colors.length + selected.models.length + selected.sizes.length > 0 ||
    codeValue.trim() !== "";

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6" data-testid="filter-bar">
      <div className="flex flex-col gap-5 rounded-3xl border border-line bg-surface/70 p-5 sm:p-6">
        {options.models.length > 0 && (
          <Group title="Modelo">
            {options.models.map((model) => (
              <Chip key={model} active={selected.models.includes(model)} onClick={() => onToggle("modelo", model)}>
                {displayLabel(model)}
              </Chip>
            ))}
          </Group>
        )}

        {options.sizes.length > 0 && (
          <Group title={sizeLabel}>
            {options.sizes.map((size) => (
              <Chip key={size} active={selected.sizes.includes(size)} onClick={() => onToggle("tamanho", size)}>
                {size}
                {sizeSuffix === " anos" && size === "1" ? " ano" : sizeSuffix}
              </Chip>
            ))}
          </Group>
        )}

        <div className="flex flex-wrap items-center justify-between gap-4">
          {options.colors.length > 0 && (
            <Group title="Cor">
              {options.colors.map((color) => (
                <button
                  key={color}
                  type="button"
                  title={displayLabel(color)}
                  aria-label={`Filtrar por cor ${displayLabel(color)}`}
                  aria-pressed={selected.colors.includes(color)}
                  onClick={() => onToggle("cor", color)}
                  className={`h-7 w-7 rounded-full border shadow-inner ring-offset-2 ring-offset-surface transition-all ${
                    selected.colors.includes(color) ? "ring-2 ring-champagne" : "border-line"
                  }`}
                  style={{ backgroundColor: colorHex(color) }}
                />
              ))}
            </Group>
          )}

          <div className="flex items-center gap-3">
            {onCodeChange && (
              <label className="flex items-center gap-2">
                <span className="eyebrow">Código</span>
                <input
                  type="search"
                  value={codeValue}
                  onChange={(event) => onCodeChange(event.target.value)}
                  placeholder="Ex.: DM0003"
                  aria-label="Buscar pelo código"
                  autoComplete="off"
                  className="w-32 rounded-full border border-line bg-pearl px-4 py-1.5 text-xs uppercase tracking-wide text-midnight placeholder:normal-case placeholder:text-midnight/40 focus:border-champagne focus:outline-none"
                />
              </label>
            )}
            {hasActive && (
              <button type="button" onClick={onClear} className="text-xs text-midnight/60 underline underline-offset-4 hover:text-midnight">
                Limpar
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FilterBar;
