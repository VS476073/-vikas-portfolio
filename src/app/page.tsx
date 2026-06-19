"use client";
import TabContent from "../components/TabContent";
import { useTabContext } from "../components/TabContext";

export default function Home() {
  const { activeTab } = useTabContext();

  return (
    <div className="min-h-screen">
      <TabContent activeTab={activeTab} />
    </div>
  );
}
