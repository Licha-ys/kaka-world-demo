import PageHeader from "../components/PageHeader.jsx";
import SkinShop from "../components/SkinShop.jsx";

export default function PetShop({ store }) {
  return (
    <>
      <PageHeader title="宠物商店" subtitle="购买并更换 MIKA 皮肤" back />
      <SkinShop
        activeSkinId={store.skinState.activeSkinId}
        ownedSkinIds={store.skinState.ownedSkinIds}
        onBuyOrEquip={store.buyOrEquipSkin}
      />
    </>
  );
}
