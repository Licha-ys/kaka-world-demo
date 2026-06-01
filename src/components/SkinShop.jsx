import { Check, ShoppingBag } from "lucide-react";
import { petSkins } from "../data/petSkins.js";

export default function SkinShop({ activeSkinId, ownedSkinIds, onBuyOrEquip }) {
  return (
    <section className="skin-shop card">
      <div className="skin-shop__header">
        <div>
          <strong>宠物商店</strong>
          <p>购买并更换 MIKA 皮肤</p>
        </div>
        <span className="skin-shop__coin">120 星糖</span>
      </div>
      <div className="skin-grid">
        {petSkins.map((skin) => {
          const isOwned = ownedSkinIds.includes(skin.id);
          const isActive = activeSkinId === skin.id;
          return (
            <button
              className={`skin-card skin-card--${skin.palette} ${isActive ? "is-active" : ""}`}
              key={skin.id}
              type="button"
              onClick={() => onBuyOrEquip(skin.id)}
            >
              <span className="skin-preview">
                <i />
              </span>
              <strong>{skin.name}</strong>
              <small>{skin.description}</small>
              <span className="skin-card__action">
                {isActive && <Check size={14} />}
                {!isActive && isOwned && "使用"}
                {!isOwned && (
                  <>
                    <ShoppingBag size={14} />
                    {skin.price}
                  </>
                )}
                {isActive && "使用中"}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
