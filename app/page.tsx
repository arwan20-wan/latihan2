import Navbar from "./components/Navbar";
import Card from "./about/components/Card";


export default function Home() {
  return (
    <>
    <Navbar></Navbar>
    <div>
        <Card title="Komponen 1" description="Ini Adalah Komponen Pertama" />
        <Card title="Komponen 2" description="Ini Adalah Komponen Kedua" />
    </div>
    </>
  );
}