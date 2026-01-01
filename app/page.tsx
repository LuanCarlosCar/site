import Header from "@/src/components/Header";
import Main from "@/src/components/Main";
import Companies from "@/src/components/Companies";
import ProductionPlanning from "@/src/components/ProductionPlanning";
import CostsAndSupplies from "@/src/components/CostsAndSupplies";
import QualityControl from "@/src/components/QualityControl";
import WorkSafety from "@/src/components/WorkSafety";
import Environment from "@/src/components/Environment";
import Stats from "@/src/components/Stats";
import Contact from "@/src/components/Contact";
import Footer from "@/src/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <Main />
      <Companies />
      <ProductionPlanning />
      <CostsAndSupplies />
      <QualityControl />
      <WorkSafety />
      <Environment />
      <Stats />
      <Contact />
      <Footer />
    </>
  );
}
