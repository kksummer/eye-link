import { useState } from "react";
import "./Page7.css";

export default function Page7() {
  const [showToast, setShowToast] = useState(false);

  const handleShareClick = async () => {
    const shareUrl = window.location.href; // 获取当前网址

    try {
      // 尝试使用现代剪贴板 API
      await navigator.clipboard.writeText(shareUrl);
      setShowToast(true);
      setTimeout(() => setShowToast(false), 2000); // 2秒后隐藏提示
    } catch (err) {
      // 降级方案：使用传统方法
      const textArea = document.createElement("textarea");
      textArea.value = shareUrl;
      textArea.style.position = "fixed";
      textArea.style.left = "-999999px";
      document.body.appendChild(textArea);
      textArea.select();
      try {
        document.execCommand("copy");
        setShowToast(true);
        setTimeout(() => setShowToast(false), 2000);
      } catch (e) {
        console.error("复制失败:", e);
      }
      document.body.removeChild(textArea);
    }
  };

  return (
    <div className="slide-content page7-container">
      <div className="page7-content">
        <h2 className="page7-title">2025年度总结</h2>

        <div className="page7-summary">
          <div className="page7-summary-item">
            <div className="page7-icon">📈</div>
            <h3>接入持续增长</h3>
            <p>
              平台接入设备突破<span className="highlight">465台</span>，
              同比增长<span className="highlight">360%</span>，
              覆盖范围持续扩大。
            </p>
          </div>

          <div className="page7-summary-item">
            <div className="page7-icon">🎯</div>
            <h3>运营持续向好</h3>
            <p>
              平台在线率保持<span className="highlight">59.9%</span>，
              AI检测准确率达<span className="highlight">85%以上</span>，
              服务质量稳步提升。
            </p>
          </div>

          <div className="page7-summary-item">
            <div className="page7-icon">✨</div>
            <h3>智能化升级与展望</h3>
            <p>
              AI智能巡检全面铺开，闭环完成率达
              <span className="highlight">67%</span>。
              持续优化平台能力，拓展更多应用场景， 助力
              <span className="highlight">智慧监管</span>全面升级。
            </p>
          </div>
        </div>

        <div className="page7-footer">
          <h3 className="page7-thanks">感谢您的观看</h3>
          <p className="page7-company">一键食安平台 · 蒲江分公司运营中心</p>
          <p className="page7-date">2026年1月</p>
          <button className="page7-share-button" onClick={handleShareClick}>
            分享报告
          </button>

          {/* 复制成功提示 */}
          {showToast && <div className="page7-toast">✓ 已复制当前网址</div>}
        </div>
      </div>
    </div>
  );
}
