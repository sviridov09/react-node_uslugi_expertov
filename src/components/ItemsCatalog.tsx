import { useState, useEffect, useRef } from "react";

type Option = {
  label: string;
  value: string;
};
type Dropdown =
  | "options"
  | "checkbox"
  | "rooms"
  | "price"
  | "address"
  | null;

//   interface AddressInputProps {
//   value?: string;
//   onChange?: (value: string) => void;
//   placeholder?: string;
// }

const options: Option[] = [
  { label: "Первая опция", value: "one" },
  { label: "Вторая опция", value: "two" },
];

const options2: Option[] = [
  { label: "React", value: "react" },
  { label: "Vue", value: "vue" },
  { label: "Svelte", value: "svelte" },
];

const roomOptions: Option[] = [
  { label: "Студия", value: "studio" },
  { label: "1", value: "1" },
  { label: "2", value: "2" },
  { label: "3", value: "3" },
  { label: "4", value: "4" },
  { label: "5", value: "5" },
  { label: "6+", value: "6plus" },
  { label: "Свободная планировка", value: "free" },
];
const mockAddressSuggestions: Option[] = [
  { label: "ул. Центральная, 1", value: "central-1" },
  { label: "пр. Ленина, 25", value: "lenina-25" },
  { label: "ул. Мира, 10", value: "mira-10" },
  { label: "бул. Победы, 5", value: "pobedy-5" },
  { label: "ул. Гагарина, 77", value: "gagarina-77" },
];
export default function SelectInput() {
    
const [activeDropdown, setActiveDropdown] = useState<Dropdown>(null);

  const [selectedRooms, setSelectedRooms] = useState<string[]>([]);
  const [priceFrom, setPriceFrom] = useState("");
  const [priceTo, setPriceTo] = useState("");
  const [priceType, setPriceType] = useState<"object" | "meter">("object");
  const [selected, setSelected] = useState<Option | null>(null);
  const [selectedCheck, setSelectedCheck] = useState<string[]>([]);
const [addressInput, setAddressInput] = useState("");
  const [addressSuggestions, setAddressSuggestions] = useState<Option[]>([]);
  const [selectedAddress, setSelectedAddress] = useState<Option | null>(null);
  const addressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (activeDropdown === "address" && addressInput.length > 1) {
      // Имитация debounce и API запроса
      const timeout = setTimeout(() => {
        const filtered = mockAddressSuggestions.filter(suggestion =>
          suggestion.label.toLowerCase().includes(addressInput.toLowerCase())
        );
        setAddressSuggestions(filtered);
      }, 300);

      return () => clearTimeout(timeout);
    } else {
      setAddressSuggestions([]);
    }
  }, [addressInput, activeDropdown]);

  // Закрытие при клике вне адреса
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (addressRef.current && !addressRef.current.contains(event.target as Node)) {
        setActiveDropdown(null);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (option: Option) => {
    setSelected(option);
    setActiveDropdown(null);
  };

  const toggleCheckbox = (value: string) => {
    setSelectedCheck((prev) =>
      prev.includes(value)
        ? prev.filter((v) => v !== value)
        : [...prev, value]
    );
  };

  const toggleRooms = (value: string) => {
  setSelectedRooms((prev) =>
    prev.includes(value)
      ? prev.filter((v) => v !== value)
      : [...prev, value]
  );
};

  const selectedCheckLabels = options2
    .filter((o) => selectedCheck.includes(o.value))
    .map((o) => o.label)
    .join(", ");

    const selectAddress = (option: Option) => {
    setSelectedAddress(option);
    setAddressInput(option.label);
    setAddressSuggestions([]);
  };

  return (
    <div className="relative gap-x-5 flex flex-row w-full z-50">
      {/* ===== Первый селект ===== */}
      <div className="flexe w-1/5">
        <button
          type="button"
          onClick={() => setActiveDropdown (activeDropdown === "options" ? null : "options") }
          className="
            w-full rounded-xl border border-gray-300 bg-white
            px-4 py-2 text-left shadow-sm
            hover:border-gray-400
            focus:outline-none focus:ring-2 focus:ring-blue-500
          "
        >
          {selected ? selected.label : "Выбери опцию"}
        </button>

        {activeDropdown === "options" && (
          <ul
            className="
              absolute z-10 mt-2 
              rounded-xl border border-gray-200 bg-white
              shadow-lg overflow-hidden
            "
          >
            {options.map((option) => (
              <li
                key={option.value}
                onClick={() => handleSelect(option)}
                className="
                  cursor-pointer px-4 py-2
                  hover:bg-blue-50 transition-colors
                "
              >
                {option.label}
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* ===== Второй селект с чекбоксами ===== */}
      <div className="flex w-1/5 z-50">
        <button
          type="button"
          onClick={() => setActiveDropdown (activeDropdown === "checkbox" ? null : "checkbox") }
          className="
            w-full rounded-xl border border-gray-300 bg-white
             text-left shadow-sm
            hover:border-gray-400
            focus:outline-none focus:ring-2 focus:ring-blue-500
          "
        >
          {selectedCheck.length > 0
            ? selectedCheckLabels
            : "Выбери технологии"}
        </button>

        {activeDropdown === "checkbox" && (
          <div
            className="
              absolute z-10 mt-12 
              rounded-xl border border-gray-200 bg-white
              shadow-xl p-3
            "
          >
            <div className="space-y-2">
              {options2.map((option) => (
                <label
                  key={option.value}
                  className="
                    flex cursor-pointer items-center gap-2
                    rounded-lg px-2 py-1
                    hover:bg-blue-50
                  "
                >
                  <input
                    type="checkbox"
                    checked={selectedCheck.includes(option.value)}
                    onChange={() => toggleCheckbox(option.value)}
                    className="accent-blue-600"
                  />
                  <span>{option.label}</span>
                </label>
              ))}
            </div>

            <button
              onClick={() =>  setActiveDropdown(null)}
              className="
                mt-3 w-full rounded-lg
                bg-blue-600 py-1.5 text-white
                hover:bg-blue-700
              "
            >
              Готово
            </button>
          </div>
        )}
      </div>
       {/* ===== Третий селект ===== */}
       <div className="flex w-1/5 relative">
    <button
        type="button"
        onClick={() => setActiveDropdown (activeDropdown === "rooms" ? null : "rooms") }
        className="
        w-full rounded-xl border border-gray-300 bg-white
        px-4 py-2 text-left shadow-sm
        hover:border-gray-400
        focus:outline-none focus:ring-2 focus:ring-blue-500
        "
    >
        {selectedRooms.length > 0
        ? `${selectedRooms.length} выбрано`
        : "Комнат"}
    </button>

        {activeDropdown === "rooms" && (
        <div
        className="
            absolute z-10 mt-12 w-[420px]
            rounded-xl border border-gray-200 bg-white
            shadow-xl p-3
        "
        >
        <div className="flex flex-wrap gap-2">
            {roomOptions.map((option) => {
            const isActive = selectedRooms.includes(option.value);

            return (
                <button
                key={option.value}
                type="button"
                onClick={() => toggleRooms(option.value)}
                className={`
                    rounded-full px-4 py-1.5 text-sm border
                    transition
                    ${
                    isActive
                        ? "bg-blue-600 text-white border-blue-600"
                        : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"
                    }
                `}
                >
                {option.label}
                </button>
            );
            })}
        </div>

        <button
            onClick={() =>  setActiveDropdown(null)}
            className="
            mt-3 w-full rounded-lg
            bg-blue-600 py-1.5 text-white
            hover:bg-blue-700
            "
        >
            Готово
        </button>
        </div>
        )}
    </div>
    {/* ===== Четвертый селект ===== */}
    <div className="relative w-1/5">
                <button
                    type="button"
                    onClick={() => setActiveDropdown (activeDropdown === "price" ? null : "price") }
                    className="
                    w-full rounded-xl border border-gray-300 bg-white
                    px-4 py-2 text-left shadow-sm
                    hover:border-gray-400
                    focus:outline-none focus:ring-2 focus:ring-blue-500
                    "
                >
                    Цена, $
                </button>
                {activeDropdown === "price" && (
            <div
            className="
                absolute z-10 mt-3 w-[360px]
                rounded-xl border border-gray-200 bg-white
                shadow-xl p-4
            "
            >
            {/* Инпуты */}
            <div className="flex items-center gap-2">
                <div className="relative w-1/2">
                <input
                    type="number"
                    placeholder="от"
                    value={priceFrom}
                    onChange={(e) => setPriceFrom(e.target.value)}
                    className="
                    w-full rounded-lg border border-gray-300
                    px-3 py-2 pr-7
                    focus:outline-none focus:ring-2 focus:ring-blue-500
                    "
                />
                <span className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400">
                    $
                </span>
                </div>

                <div className="relative w-1/2">
                <input
                    type="number"
                    placeholder="до"
                    value={priceTo}
                    onChange={(e) => setPriceTo(e.target.value)}
                    className="
                    w-full rounded-lg border border-gray-300
                    px-3 py-2 pr-7
                    focus:outline-none focus:ring-2 focus:ring-blue-500
                    "
                />
                <span className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400">
                    $
                </span>
                </div>
            </div>

            {/* Кнопки типа цены */}
            <div className="mt-3 flex gap-2">
                <button
                type="button"
                onClick={() => setPriceType("object")}
                className={`
                    flex-1 rounded-full border px-3 py-1.5 text-sm transition
                    ${
                    priceType === "object"
                        ? "bg-blue-600 text-white border-blue-600"
                        : "border-gray-300 text-gray-700 hover:bg-gray-100"
                    }
                `}
                >
                За объект
                </button>

                <button
                type="button"
                onClick={() => setPriceType("meter")}
                className={`
                    flex-1 rounded-full border px-3 py-1.5 text-sm transition
                    ${
                    priceType === "meter"
                        ? "bg-blue-600 text-white border-blue-600"
                        : "border-gray-300 text-gray-700 hover:bg-gray-100"
                    }
                `}
                >
                За м²
                </button>
            </div>

            {/* Готово */}
            <button
                onClick={() => setActiveDropdown (null) }
                className="
                mt-4 w-full rounded-lg
                bg-blue-600 py-2 text-white
                hover:bg-blue-700
                "
            >
                Готово
            </button>
            </div>
        )}
        </div>
        <div className="relative w-1/5" ref={addressRef}>
        <button
          type="button"
          onClick={() => setActiveDropdown(activeDropdown === "address" ? null : "address")}
          className="
            w-full rounded-xl border border-gray-300 bg-white
            px-4 py-2 text-left shadow-sm
            hover:border-gray-400
            focus:outline-none focus:ring-2 focus:ring-blue-500
          "
        >
          {selectedAddress ? selectedAddress.label : "Адрес"}
        </button>

        {activeDropdown === "address" && (
          <div className="absolute z-20 mt-3 w-full max-h-60 rounded-xl border border-gray-200 bg-white shadow-xl overflow-hidden">
            {/* Input для ввода адреса */}
            <input
              type="text"
              value={addressInput}
              onChange={(e) => setAddressInput(e.target.value)}
              placeholder="Начните вводить адрес..."
              className="
                w-full border-b border-gray-200 px-4 py-3 text-sm
                focus:outline-none focus:ring-2 focus:ring-blue-500
              "
              autoFocus
            />
            
            {/* Предложения */}
            {addressSuggestions.length > 0 && (
              <div className="max-h-48 overflow-y-auto">
                {addressSuggestions.map((suggestion) => (
                  <button
                    key={suggestion.value}
                    type="button"
                    onClick={() => selectAddress(suggestion)}
                    className="
                      w-full text-left px-4 py-3 text-sm border-b border-gray-100
                      hover:bg-blue-50 transition-colors
                      first:border-t-0
                    "
                  >
                    {suggestion.label}
                  </button>
                ))}
              </div>
            )}
            
            {/* Пустой результат */}
            {addressSuggestions.length === 0 && addressInput.length > 1 && (
              <div className="px-4 py-6 text-center text-gray-500 text-sm">
                Адреса не найдены
              </div>
            )}
          </div>
        )}
        </div>



    </div>
  );
}
