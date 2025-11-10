import React from "react";
import StoreList from "../components/StoreList";

function DashboardPage({ stores }) {
  return (
    <div>
      <StoreList stores={stores} />
    </div>
  );
}
export default DashboardPage;
