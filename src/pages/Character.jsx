import { Gift, ShoppingBag, Sparkles, Users } from "lucide-react";
import { useNavigate } from "react-router-dom";
import BodyDataPanel from "../components/BodyDataPanel.jsx";
import CharacterPanel from "../components/CharacterPanel.jsx";
import ExpandablePanel from "../components/ExpandablePanel.jsx";
import PageHeader from "../components/PageHeader.jsx";
import StatusBar from "../components/StatusBar.jsx";
import { accessoryItems, petFriends } from "../data/petSocial.js";
import { getMikaStateConfig, resolveMikaStateFromStatus } from "../data/mikaStates.js";
import { getCharacterAdvice } from "../services/healthRules.js";

export default function Character({ store }) {
  const navigate = useNavigate();
  const { character, dailyRecord } = store;
  const coreStats = ["hunger", "health", "energy", "mood", "burden"];
  const mikaState = getMikaStateConfig(resolveMikaStateFromStatus(character));

  return (
    <>
      <PageHeader
        title="MIKA"
        subtitle="你的饮食陪伴伙伴"
        action={
          <button className="header-shop-button" type="button" onClick={() => navigate("/pet-shop")} aria-label="宠物商店">
            <ShoppingBag size={22} />
          </button>
        }
      />

      <section className="character-hero">
        <CharacterPanel
          status={character}
          feedback={dailyRecord.summary}
          featured
          skinId={store.skinState.activeSkinId}
          bodyForm={store.bodyProfile.form}
          bodyFormLabel={store.bodyProfile.label}
        />
        <div className="character-hero__meta">
          <span>Lv.{character.level}</span>
          <strong>{mikaState.statusText}</strong>
          <p>{dailyRecord.calorieTrend} · {dailyRecord.items.length} 条记录</p>
          <small>{getCharacterAdvice(character)}</small>
        </div>
      </section>

      <section className="status-panel card">
        <div className="status-panel__header">
          <strong>今日状态</strong>
          <span>轻轻照顾 MIKA 的节奏</span>
        </div>
        {coreStats.map((name) => (
          <StatusBar key={name} name={name} value={character[name]} />
        ))}
      </section>

      <section className="plaza-quick-grid section">
        <button className="plaza-quick-card" type="button" onClick={() => navigate("/pet-shop")}>
          <Sparkles size={20} />
          <span>皮肤</span>
          <strong>{store.skinState.ownedSkinIds.length}/3</strong>
        </button>
        <button className="plaza-quick-card" type="button">
          <Gift size={20} />
          <span>道具</span>
          <strong>{accessoryItems.length}</strong>
        </button>
        <button className="plaza-quick-card" type="button">
          <Users size={20} />
          <span>好友</span>
          <strong>{petFriends.length}</strong>
        </button>
      </section>

      <BodyDataPanel
        bodyData={store.bodyData}
        bodyProfile={store.bodyProfile}
        onChange={store.updateBodyData}
      />

      <section className="plaza-card card section">
        <ExpandablePanel title="装饰与道具" meta="点击查看" defaultOpen>
          <div className="accessory-list">
            {accessoryItems.map((item) => (
              <button className={`accessory-item accessory-item--${item.tone}`} key={item.id} type="button">
                <span className="accessory-orb" />
                <div>
                  <strong>{item.name}</strong>
                  <small>{item.type} · {item.effect}</small>
                </div>
                <em>{item.price} 星糖</em>
              </button>
            ))}
          </div>
        </ExpandablePanel>
      </section>

      <section className="plaza-card card section">
        <ExpandablePanel title="好友宠物" meta="查看数据" defaultOpen>
          <div className="friend-list">
            {petFriends.map((friend) => (
              <article className="friend-card" key={friend.id}>
                <span className={`mini-mika mini-mika--${friend.tone}`}>
                  <i />
                </span>
                <div>
                  <strong>{friend.name}</strong>
                  <small>{friend.owner} · {friend.form} · {friend.style}</small>
                </div>
                <div className="friend-card__stats">
                  <span>{friend.score}</span>
                  <small>健康</small>
                  <span>{friend.mood}</span>
                  <small>心情</small>
                </div>
              </article>
            ))}
          </div>
        </ExpandablePanel>
      </section>
    </>
  );
}
