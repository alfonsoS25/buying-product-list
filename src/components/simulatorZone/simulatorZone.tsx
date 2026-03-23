import type { SimulationValues } from "./type";

import type { fullData } from "../../App";

interface SimulationProps {
  product: SimulationValues;
  onUpdate: (data: Partial<fullData>) => void;
}

export const SimulationValuesEl: React.FC<SimulationProps> = ({
  product,
  onUpdate,
}) => {
  const setQuantityMade = (value: string) => {
    const actualNum = value === "" ? 0 : Number(value);
    if (actualNum != 0 && !actualNum) {
      return;
    }
    if (Number.isNaN(Number(value))) {
      return;
    }
    onUpdate({ quantityMade: actualNum });
  };
  return (
    <div className="p-10 bg-blue-800 text-white flex">
      <label className="p-3 bg-blue-800 text-white flex">sell quantity</label>
      <input
        className="p-2 m-2 bg-white text-black flex w-full"
        value={product.quantityMade}
        onChange={(e) => setQuantityMade(e.target.value)}
      ></input>
    </div>
  );
};
