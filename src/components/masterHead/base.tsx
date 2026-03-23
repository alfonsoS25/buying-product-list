import type { Product } from "./type";

interface MainProductProps {
  product: Product;
  onUpdate: (data: Partial<Product>) => void;
}

export const MainProduct: React.FC<MainProductProps> = ({
  product,
  onUpdate,
}) => {
  return (
    <div className="p-6 md:p-10 bg-blue-800 text-white flex flex-col sm:flex-row gap-4">
      {/* El contenedor padre ahora es 'flex-col' por defecto y 'sm:flex-row' en pantallas grandes */}

      <div className="flex-1">
        {" "}
        {/* 'flex-1' hace que todos midan lo mismo en horizontal */}
        <label className="block mb-1 text-sm font-medium">Product Name:</label>
        <input
          className="bg-white w-full text-black p-2 rounded shadow-sm focus:ring-2 focus:ring-amber-400 outline-none"
          value={product.name}
          onChange={(e) => onUpdate({ name: e.target.value })}
        />
      </div>

      <div className="flex-1">
        <label className="block mb-1 text-sm font-medium">Product Price:</label>
        <input
          type="number"
          className="bg-white w-full text-black p-2 rounded shadow-sm focus:ring-2 focus:ring-amber-400 outline-none"
          value={product.price}
          onChange={(e) => onUpdate({ price: Number(e.target.value) })}
        />
      </div>

      <div className="flex-1">
        <label className="block mb-1 text-sm font-medium">Quantity:</label>
        <input
          type="number"
          className="bg-white w-full text-black p-2 rounded shadow-sm focus:ring-2 focus:ring-amber-400 outline-none"
          value={product.quantity}
          onChange={(e) => onUpdate({ quantity: Number(e.target.value) })}
        />
      </div>
      {/* <button
        className="w-full mt-4 bg-amber-400 text-black font-bold m-3 p-2 rounded"
        onClick={() => console.log(product)}
      >
        Log Name
      </button> */}
    </div>
  );
};
