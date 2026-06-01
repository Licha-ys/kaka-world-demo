import { Camera, ImagePlus } from "lucide-react";
import SecondaryButton from "./SecondaryButton.jsx";

function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export default function ScanUpload({ onReady }) {
  async function handleFile(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    const preview = await fileToDataUrl(file);
    onReady({ file, preview });
  }

  function handleMockShot() {
    onReady({ file: null, preview: `${import.meta.env.BASE_URL}assets/generated/pixel-apple.png` });
  }

  return (
    <section className="scan-upload card">
      <div className="scan-helper">
        <span>MIKA 会把食物变成健康卡</span>
        <strong>对准餐盘，轻轻记录</strong>
      </div>
      <div className="scan-frame">
        <Camera size={48} />
        <strong>扫描食物</strong>
        <span>上传照片或模拟拍照</span>
      </div>
      <div className="scan-mika-tip">
        <span className="mini-mika mini-mika--pink"><i /></span>
        <p>今日可无限记录，先从眼前这一餐开始。</p>
      </div>
      <div className="scan-actions">
        <label className="upload-label">
          <input type="file" accept="image/*" capture="environment" onChange={handleFile} />
          <span className="button button-primary">
            <ImagePlus size={20} />
            <span>上传图片</span>
          </span>
        </label>
        <SecondaryButton icon={Camera} onClick={handleMockShot}>
          模拟拍照
        </SecondaryButton>
      </div>
    </section>
  );
}
