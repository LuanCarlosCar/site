import Header from "@/src/components/Header";
import Main from "@/src/components/Main";
import Companies from "@/src/components/Companies";
import ProductionPlanning from "@/src/components/ProductionPlanning";
import CostsAndSupplies from "@/src/components/CostsAndSupplies";
import QualityControl from "@/src/components/QualityControl";

export default function Home() {
  return (
    <>
      <Header />
      <Main />
      <Companies />
      <ProductionPlanning />
      <CostsAndSupplies />
      <QualityControl />
    </>
  );
}
