import { useNavigate } from "react-router-dom";
import PageHeader from "../components/PageHeader.jsx";
import ScanUpload from "../components/ScanUpload.jsx";

export default function Scan({ store }) {
  const navigate = useNavigate();

  function handleReady(draft) {
    store.saveScanDraft(draft);
    navigate("/analyzing");
  }

  return (
    <>
      <PageHeader title="拍照识别" subtitle="拍下你的食物，我来生成健康卡！" back />
      <ScanUpload onReady={handleReady} />
    </>
  );
}
