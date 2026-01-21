import "./Page2.css";

// 核心指标数据
const keyMetrics = [
  { label: "接入设备数", value: "460+", unit: "台" },
  { label: "平台在线率", value: "63.7%", unit: "" },
  { label: "累计用户数", value: "380+", unit: "户" },
  { label: "AI告警处理", value: "2,000+", unit: "次/日" },
];

export default function Page2() {
  return (
    <div className="slide-content page2-container">
      <div className="page-title page2-title">
        蒲江县 · 互联网AI+
        <br />
        年度运营报告统计
      </div>
      <p className="page-subtitle">天翼视界，智绘未来</p>

      <div className="page2-metrics-container">
        {keyMetrics.map((item, index) => (
          <div key={index} className="page2-metric-card">
            <div className="page2-metric-label">{item.label}</div>
            <div className="page2-metric-value">
              {item.value}{" "}
              <span className="page2-metric-unit">{item.unit}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="scroll-tip">上滑查看更多 ▲</div>
    </div>
  );
}
