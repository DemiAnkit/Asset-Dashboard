"use client";

import { useAssets } from "@/hooks/useAssets";

type DashboardPageProps = {
  goldPrice: number;
  silverPrice: number;
  platinumPrice: number;
  prices: {
    gold: number;
    silver: number;
    platinum: number;
    goldChange: number;
    silverChange: number;
    platinumChange: number;
  };
};

export default function DashboardPage({
  goldPrice,
  silverPrice,
  platinumPrice,
  prices,
}: DashboardPageProps) {
  const { assets } = useAssets(goldPrice, silverPrice, platinumPrice);

  const totalItems = assets.reduce((acc, asset) => acc + asset.items.length, 0);
  const totalPurchaseValue = assets.reduce(
    (acc, asset) => acc + asset.items.reduce((sum, item) => sum + item.purchasePrice, 0),
    0
  );
  const totalCurrentValue = assets.reduce(
    (acc, asset) => acc + asset.items.reduce((sum, item) => sum + item.currentValue, 0),
    0
  );
  const totalGainLoss = totalCurrentValue - totalPurchaseValue;
  const totalGainLossPercent = totalPurchaseValue > 0 
    ? ((totalGainLoss / totalPurchaseValue) * 100) 
    : 0;

  const goldWeight = assets
    .filter(a => a.type.startsWith("gold"))
    .reduce((acc, a) => acc + a.items.reduce((sum, i) => sum + (i.weightUnit === "oz" ? i.weight : i.weight / 31.1035), 0), 0);
  
  const silverWeight = assets
    .filter(a => a.type.startsWith("silver"))
    .reduce((acc, a) => acc + a.items.reduce((sum, i) => sum + (i.weightUnit === "oz" ? i.weight : i.weight / 31.1035), 0), 0);
  
  const platinumWeight = assets
    .filter(a => a.type === "platinum-bar")
    .reduce((acc, a) => acc + a.items.reduce((sum, i) => sum + (i.weightUnit === "oz" ? i.weight : i.weight / 31.1035), 0), 0);

  const priceData = [
    { name: "Gold", price: goldPrice, change: prices.goldChange, unit: "oz" },
    { name: "Silver", price: silverPrice, change: prices.silverChange, unit: "oz" },
    { name: "Platinum", price: platinumPrice, change: prices.platinumChange, unit: "oz" },
  ];

  const recentAssets = assets.slice(0, 5);

  return (
    <section className="content-section">
      <div className="dashboard-grid">
        {/* Portfolio Value Card */}
        <div className="panel dashboard-card">
          <div className="card-header">
            <h3>Portfolio Value</h3>
          </div>
          <div className="card-value">${totalCurrentValue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
          <div className={`card-change ${totalGainLoss >= 0 ? "positive" : "negative"}`}>
            {totalGainLoss >= 0 ? "+" : ""}${totalGainLoss.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} ({totalGainLossPercent.toFixed(2)}%)
          </div>
        </div>

        {/* Total Assets Card */}
        <div className="panel dashboard-card">
          <div className="card-header">
            <h3>Total Items</h3>
          </div>
          <div className="card-value">{totalItems}</div>
          <div className="card-subtitle">across {assets.length} categories</div>
        </div>

        {/* Total Weight Card */}
        <div className="panel dashboard-card">
          <div className="card-header">
            <h3>Total Weight</h3>
          </div>
          <div className="card-value">{(goldWeight + silverWeight + platinumWeight).toFixed(2)} oz</div>
          <div className="card-subtitle">
            Gold: {goldWeight.toFixed(2)} | Silver: {silverWeight.toFixed(2)} | Platinum: {platinumWeight.toFixed(2)}
          </div>
        </div>

        {/* Live Prices Card */}
        <div className="panel dashboard-card">
          <div className="card-header">
            <h3>Live Prices</h3>
            <span className="live-indicator">● Live</span>
          </div>
          <div className="price-list">
            {priceData.map((metal) => (
              <div key={metal.name} className="price-item">
                <span className="metal-name">{metal.name}</span>
                <span className="metal-price">${metal.price.toFixed(2)}</span>
                <span className={`metal-change ${metal.change >= 0 ? "positive" : "negative"}`}>
                  {metal.change >= 0 ? "▲" : "▼"} {Math.abs(metal.change).toFixed(2)}%
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Holdings Breakdown */}
      <div className="panel holdings-panel">
        <h3>Holdings Breakdown</h3>
        <div className="holdings-grid">
          <div className="holding-item">
            <div className="holding-bar gold-bar" style={{ width: totalCurrentValue > 0 ? `${(goldWeight * goldPrice * 31.1035 / totalCurrentValue) * 100}%` : "0%" }}></div>
            <div className="holding-info">
              <span>Gold</span>
              <span>${(goldWeight * goldPrice).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
            </div>
          </div>
          <div className="holding-item">
            <div className="holding-bar silver-bar" style={{ width: totalCurrentValue > 0 ? `${(silverWeight * silverPrice * 31.1035 / totalCurrentValue) * 100}%` : "0%" }}></div>
            <div className="holding-info">
              <span>Silver</span>
              <span>${(silverWeight * silverPrice).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
            </div>
          </div>
          <div className="holding-item">
            <div className="holding-bar platinum-bar" style={{ width: totalCurrentValue > 0 ? `${(platinumWeight * platinumPrice * 31.1035 / totalCurrentValue) * 100}%` : "0%" }}></div>
            <div className="holding-info">
              <span>Platinum</span>
              <span>${(platinumWeight * platinumPrice).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Assets */}
      <div className="panel">
        <h3>Recent Assets</h3>
        {recentAssets.length > 0 ? (
          <table className="data-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Type</th>
                <th>Items</th>
                <th>Value</th>
              </tr>
            </thead>
            <tbody>
              {recentAssets.map((asset) => (
                <tr key={asset.id}>
                  <td>{asset.name}</td>
                  <td>{asset.type}</td>
                  <td>{asset.items.length}</td>
                  <td>${asset.items.reduce((sum, i) => sum + i.currentValue, 0).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p className="empty-message">No assets yet. Add your first asset in the Assets section.</p>
        )}
      </div>
    </section>
  );
}
