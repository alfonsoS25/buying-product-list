import type { fullData } from "../../App";

interface TotalTableProps {
  product: fullData;
  onUpdate: (data: Partial<fullData>) => void;
}

export const TotalTable: React.FC<TotalTableProps> = ({ product }) => {
  const total = product.list.reduce(
    (totals, actual) => ({
      totalPrice: totals.totalPrice + actual.price * (actual?.quantity ?? 0),
    }),
    { totalPrice: 0 },
  );

  return (
    <div className="p-10 bg-blue-800 text-white flex flex-col sm:flex-row">
      <div className="p-6 m-2 bg-blue-600 text-white w-full rounded-2xl">
        cost :{total.totalPrice}
      </div>
      <div className="p-6 m-2 bg-blue-600 text-white w-full rounded-2xl">
        made quantity :{product.quantityMade}
      </div>
      <div className="p-6 m-2 bg-blue-600 text-white w-full rounded-2xl">
        total wins :{product.price * product.quantityMade}
      </div>
      <div className="p-6 m-2 bg-blue-600 text-white w-full rounded-2xl">
        total profit :{product.price * product.quantityMade - total.totalPrice}
      </div>
    </div>
  );
};
