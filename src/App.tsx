import "./App.css";
import { MainProduct } from "./components/masterHead/base";
import type { Product } from "./components/masterHead/type";
import type { ProductList } from "./components/productList/type";
import type { SimulationValues } from "./components/simulatorZone/type";
import { SimulationValuesEl } from "./components/simulatorZone/simulatorZone";
import { TotalTable } from "./components/totalCalculator/base";
import { ProductListElement } from "./components/productList/base";
import { useState } from "react";

export type fullData = Product & ProductList & SimulationValues;

function App() {
  const [product, setProduct] = useState<fullData>({
    name: "",
    price: 0,
    quantity: 1,
    list: [],
    quantityMade: 0,
  });

  const dataSetter = (data: Partial<Product>) => {
    setProduct((prev) => ({ ...prev, ...data }));
  };

  return (
    <main className="min-h-screen bg-gray-100">
      <MainProduct product={product} onUpdate={dataSetter} />
      <ProductListElement product={product} onUpdate={dataSetter} />
      <SimulationValuesEl product={product} onUpdate={dataSetter} />
      <TotalTable product={product} onUpdate={dataSetter} />
    </main>
  );
}
export default App;
