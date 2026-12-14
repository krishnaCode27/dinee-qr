import React from "react";
import { useApp } from "../../../context/AppContext";
import {
  TrendingUp,
  Smartphone,
  Store,
  UtensilsCrossed,
  ShieldCheck
} from "lucide-react";

export default function AnalyticsView() {
  const { restaurants, stats, analytics } = useApp();

  // Sort restaurants by real views
  const sortedRestaurants = [...restaurants].sort((a, b) => (b.viewsCount || 0) - (a.viewsCount || 0));
  const restaurantsWithViews = restaurants.filter((r) => (r.viewsCount || 0) > 0).length;

  const dailyViews = analytics?.last7Days || [];
  const maxDailyViews = Math.max(1, ...dailyViews.map((d) => d.views));
  const deviceBreakdown = analytics?.deviceBreakdown || [];
  const dishInteractions = analytics?.dishInteractions || {};

  // Collect real dish interactions across restaurants and sort
  const allItems = [];
  restaurants.forEach((r) => {
    (r.items || []).forEach((item) => {
      const interactions = Number(dishInteractions[`${r.slug}::${item.id}`]) || 0;
      if (interactions > 0) {
        allItems.push({
          ...item,
          restaurantName: r.name,
          interactions
        });
      }
    });
  });
  const topItems = allItems.sort((a, b) => b.interactions - a.interactions).slice(0, 5);

  return (
    <div className="admin-view-content analytics-view">
      <div className="view-header-bar">
        <div>
          <h2 className="view-title">Menu Views & Traffic Analytics</h2>
          <p className="view-subtitle">
            Track real customer menu page views, most viewed restaurants, top interacted dishes, and device distribution.
          </p>
        </div>

        <div className="analytics-notice-pill">
          <ShieldCheck size={14} className="text-coral" />
          <span>100% real tracked customer menu visits (no demo placeholders)</span>
        </div>
      </div>

      {/* Top Stats Cards */}
      <div className="metrics-grid-4">
        <div className="metric-card">
          <span className="metric-label">TOTAL MENU PAGE VIEWS</span>
          <div className="metric-value">{stats.totalViews.toLocaleString()}</div>
          <div className="metric-sub text-green">
            <TrendingUp size={13} /> Real tracked customer menu visits
          </div>
        </div>

        <div className="metric-card">
          <span className="metric-label">TODAY'S MENU VIEWS</span>
          <div className="metric-value">{(analytics?.todayViews || 0).toLocaleString()}</div>
          <div className="metric-sub">
            Avg {analytics?.avgDailyViews || 0} views / active day
          </div>
        </div>

        <div className="metric-card">
          <span className="metric-label">MOBILE SHARE</span>
          <div className="metric-value">{analytics?.mobileSharePct || 0}%</div>
          <div className="metric-sub">
            {analytics?.totalTrackedVisits > 0
              ? `From ${analytics.totalTrackedVisits} tracked visits`
              : "No visits recorded yet"}
          </div>
        </div>

        <div className="metric-card">
          <span className="metric-label">MENUS WITH TRAFFIC</span>
          <div className="metric-value">{restaurantsWithViews} / {stats.activeRestaurants}</div>
          <div className="metric-sub">Active menus with at least 1 view</div>
        </div>
      </div>

      {/* Charts Row */}
      <div className="admin-grid-2-col">
        {/* Daily Views Bar Chart */}
        <div className="dashboard-card">
          <div className="card-header-row">
            <div>
              <h3 className="card-title">Daily Menu Page Views (Last 7 Days)</h3>
              <p className="card-sub">Real customer menu page loads recorded per day</p>
            </div>
            <span className="trend-badge positive">{analytics?.last7DaysTotal || 0} total (7d)</span>
          </div>

          <div className="chart-bars-wrap tall">
            {dailyViews.map((item) => {
              const barHeightPct =
                item.views > 0 ? Math.max(8, Math.round((item.views / maxDailyViews) * 100)) : 0;

              return (
                <div key={item.dateKey} className="chart-bar-col">
                  <span className="chart-bar-val">{item.views}</span>
                  <div className="chart-bar-track">
                    <div
                      className="chart-bar-fill"
                      style={{ height: `${barHeightPct}%` }}
                      title={`${item.views} real views on ${item.dateKey}`}
                    />
                  </div>
                  <span className="chart-bar-label">{item.day}</span>
                </div>
              );
            })}
          </div>

          <p className="chart-note-text">
            * Increments only on live customer menu visits (excludes template preview links).
          </p>
        </div>

        {/* Device Breakdown */}
        <div className="dashboard-card">
          <div className="card-header-row">
            <div>
              <h3 className="card-title">Device & Browser Distribution</h3>
              <p className="card-sub">Real customer viewing devices</p>
            </div>
            <Smartphone size={18} className="text-coral" />
          </div>

          <div className="device-breakdown-list">
            {deviceBreakdown.map((d) => (
              <div key={d.device} className="device-row">
                <div className="device-info-row">
                  <span className="device-name">{d.device}</span>
                  <strong>{d.percentage}% ({d.count})</strong>
                </div>
                <div className="progress-bar-track">
                  <div
                    className="progress-bar-fill"
                    style={{ width: `${d.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="card-hint-box mt-6">
            <h4>Live Device Tracking:</h4>
            <p>
              {analytics?.totalTrackedVisits > 0
                ? `${analytics.mobileSharePct}% of your recorded ${analytics.totalTrackedVisits} menu visits came from mobile smartphones.`
                : "Device distribution updates automatically as customers open your live digital menu links."}
            </p>
          </div>
        </div>
      </div>

      {/* Top Restaurants & Top Dishes Row */}
      <div className="admin-grid-2-col mt-6">
        {/* Most Viewed Restaurants */}
        <div className="dashboard-card">
          <div className="card-header-row">
            <div>
              <h3 className="card-title">Most Viewed Restaurants</h3>
              <p className="card-sub">Ranked by real menu traffic</p>
            </div>
            <Store size={18} className="text-coral" />
          </div>

          <div className="table-responsive">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Restaurant</th>
                  <th>Category</th>
                  <th>Total Views</th>
                </tr>
              </thead>
              <tbody>
                {sortedRestaurants.map((r, i) => (
                  <tr key={r.id}>
                    <td>
                      <div className="table-rest-cell">
                        <span className="rank-num">#{i + 1}</span>
                        <span className="rest-avatar-sm">{r.logo || "🍽️"}</span>
                        <strong>{r.name}</strong>
                      </div>
                    </td>
                    <td>
                      <span className="category-tag-cell">{r.category}</span>
                    </td>
                    <td>
                      <strong className="dish-price-text">{(r.viewsCount || 0).toLocaleString()}</strong>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Most Interacted Dishes */}
        <div className="dashboard-card">
          <div className="card-header-row">
            <div>
              <h3 className="card-title">Top Interacted Menu Dishes</h3>
              <p className="card-sub">Real dish adds tracked from customer order trays</p>
            </div>
            <UtensilsCrossed size={18} className="text-coral" />
          </div>

          <div className="table-responsive">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Dish</th>
                  <th>Restaurant</th>
                  <th>Tray Adds</th>
                </tr>
              </thead>
              <tbody>
                {topItems.length === 0 ? (
                  <tr>
                    <td colSpan={3} style={{ textAlign: "center", padding: "20px", color: "var(--color-text-muted)" }}>
                      No dish interactions recorded yet. Counts update as customers add dishes to their order tray.
                    </td>
                  </tr>
                ) : (
                  topItems.map((dish, i) => (
                    <tr key={`${dish.restaurantName}-${dish.id}`}>
                      <td>
                        <div className="table-rest-cell">
                          <span className="rank-num">#{i + 1}</span>
                          <div>
                            <strong>{dish.name}</strong>
                            <small className="text-coral font-bold">₹{dish.price}</small>
                          </div>
                        </div>
                      </td>
                      <td>
                        <span className="rest-link-tag">{dish.restaurantName}</span>
                      </td>
                      <td>
                        <strong>{dish.interactions}</strong>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
