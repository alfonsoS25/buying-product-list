import React from "react";
// Importamos usando 'type' para cumplir con verbatimModuleSyntax
import type { fullData } from "../../App";
import type { Product } from "../masterHead/type";

interface ProductListProps {
  product: fullData;
  onUpdate: (data: Partial<fullData>) => void;
}

export const ProductListElement: React.FC<ProductListProps> = ({
  product,
  onUpdate,
}) => {
  const addProduct = () => {
    const newProduct: Product = {
      name: "",
      price: 0,
      quantity: 1,
    };
    onUpdate({ list: [...product.list, newProduct] });
  };

  const handleUpdateItem = (
    index: number,
    field: keyof Product,
    value: string | number,
  ) => {
    const newList = [...product.list];

    newList[index] = {
      ...newList[index],
      [field]: value,
    };

    onUpdate({ list: newList });
  };

  const removeProduct = (index: number) => {
    const newList = product.list.filter((_, i) => i !== index);
    onUpdate({ list: newList });
  };

  return (
    <div className="p-4 md:p-10 bg-blue-800 text-white">
      <div className="mb-6 flex justify-between items-center">
        <h2 className="text-2xl font-bold text-amber-400">
          Lista de Ingredientes
        </h2>
        <button
          className="px-6 py-2 bg-amber-500 hover:bg-amber-400 text-slate-900 font-bold rounded-full transition-all shadow-lg active:scale-95"
          onClick={addProduct}
        >
          + Añadir Insumo
        </button>
      </div>

      <div className="space-y-3">
        {product.list.map((el, i) => (
          <ProductRow
            key={i} // En listas dinámicas simples el índice sirve, pero lo ideal sería un ID único
            index={i}
            item={el}
            onChange={handleUpdateItem}
            onRemove={removeProduct}
          />
        ))}
      </div>

      {product.list.length === 0 && (
        <p className="text-center text-slate-400 mt-10 italic">
          No hay ingredientes aún. ¡Añade el primero!
        </p>
      )}
    </div>
  );
};

type ProductRowProps = {
  item: Product;
  index: number;
  onChange: (
    index: number,
    field: keyof Product,
    value: string | number,
  ) => void;
  onRemove: (index: number) => void;
};

const ProductRow: React.FC<ProductRowProps> = ({
  item,
  index,
  onChange,
  onRemove,
}) => {
  return (
    <div className="flex flex-col sm:flex-row gap-3 p-4 bg-slate-800 border border-slate-700 rounded-xl shadow-md">
      <div className="flex-1">
        <label className="text-xs text-slate-400 uppercase font-bold mb-1 block">
          Ingrediente
        </label>
        <input
          type="text"
          placeholder="Ej. Harina"
          className="w-full p-2 bg-slate-700 text-white rounded border border-slate-600 focus:border-amber-400 outline-none"
          value={item.name}
          onChange={(e) => onChange(index, "name", e.target.value)}
        />
      </div>

      <div className="w-full sm:w-32">
        <label className="text-xs text-slate-400 uppercase font-bold mb-1 block">
          Precio (¥)
        </label>
        <input
          type="number"
          placeholder="0"
          className="w-full p-2 bg-slate-700 text-white rounded border border-slate-600 focus:border-amber-400 outline-none"
          value={item.price || ""}
          onChange={(e) => onChange(index, "price", Number(e.target.value))}
        />
      </div>

      <div className="w-full sm:w-32">
        <label className="text-xs text-slate-400 uppercase font-bold mb-1 block">
          Cantidad
        </label>
        <input
          type="number"
          placeholder="0"
          className="w-full p-2 bg-slate-700 text-white rounded border border-slate-600 focus:border-amber-400 outline-none"
          value={item.quantity || ""}
          onChange={(e) => onChange(index, "quantity", Number(e.target.value))}
        />
      </div>

      <div className="flex items-end">
        <button
          onClick={() => onRemove(index)}
          className="p-2 bg-red-500/20 hover:bg-red-500 text-red-500 hover:text-white rounded transition-colors"
          title="Eliminar"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
            />
          </svg>
        </button>
      </div>
    </div>
  );
};
