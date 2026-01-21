import "./Page1.css";
import logo from "../assets/logo.png"; // 取消注释并添加你的logo图片

export default function Page1() {
  return (
    <div className="slide-content page1-container">
      {/* Logo 区域 */}
      <div className="page1-logo">
        <img src={logo} alt="Logo" className="page1-logo-img" />
        {/* 取消上面注释并导入logo图片后即可显示 */}
      </div>

      <h1 className="page1-title">
        一键食安平台
        <br />
        2025年度运营报告
      </h1>
      <p className="page1-subtitle">天翼视联 · 明厨亮灶</p>
      <p className="page1-date">2026年1月</p>

      {/* 底部呈现单位 */}
      <div className="page1-footer">
        <p className="page1-company">呈现单位：蒲江分公司</p>
        <p className="page1-department">蒲江市场监督管理局</p>
      </div>

      <div className="scroll-tip page1-scroll-tip">上滑开始 ▲</div>
    </div>
  );
}
