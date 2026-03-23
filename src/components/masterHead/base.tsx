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
    <div className="p-10 bg-blue-800 text-white flex">
      <label className="block mb-2">Product Name:</label>
      <input
        className="bg-white w-full text-black p-2 rounded m-3"
        value={product.name}
        onChange={(e) => onUpdate({ name: e.target.value })}
      />
      <label className="block mb-2">Product Price:</label>
      <input
        className="bg-white w-full text-black p-2 rounded m-3"
        value={product.price}
        onChange={(e) => onUpdate({ price: Number(e.target.value) })}
      />
      <label className="block mb-3">Product Made Quantity:</label>
      <input
        className="bg-white w-full text-black p-2 rounded m-3 "
        value={product.quantity}
        onChange={(e) => onUpdate({ quantity: Number(e.target.value) })}
      />
      {/* <button
        className="w-full mt-4 bg-amber-400 text-black font-bold m-3 p-2 rounded"
        onClick={() => console.log(product)}
      >
        Log Name
      </button> */}
    </div>
  );
};
