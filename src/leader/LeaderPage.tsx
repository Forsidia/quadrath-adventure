import { useEffect } from 'react';
import './leader.css';

export function LeaderPage() {
  useEffect(() => { document.title = 'The Leader · Quadrath'; }, []);
  return <main className="leader-page">
    <header className="leader-topline"><a href="/?view=compendium">Quadrath <span>/</span> Compendium</a></header>
    <article className="leader-card">
      <div className="leader-kicker">YOU HAVE JUST MET</div>
      <h1>The Leader</h1>
      <p className="leader-subtitle">A hooded stranger, fresh from the storm, has reached Okla Deli.</p>
      <section className="leader-character-card" aria-label="RPG character card">
        <div className="leader-card-heading"><div><div className="leader-card-label">CHARACTER</div><h2>Travellers of the Dark</h2></div><span className="leader-role">Cult Leader</span></div>
        <div className="leader-stat-grid"><div><span>HP</span><strong>200</strong></div><div><span>AC</span><strong>12</strong><small>Magical cloak</small></div><div><span>SPEED</span><strong>70 ft</strong></div></div>
        <div className="leader-visual"><strong>Appearance</strong><p>Dark hooded cloak, with most of the face in shadow; prescription glasses; white mask covering the mouth.</p></div>
        <div className="leader-card-section"><h3>Defenses</h3><ul><li><strong>Mask:</strong> Immune to poison and acid. Removing it causes damage.</li><li><strong>Magical cloak:</strong> AC 12, immune to slashing, resistant to piercing and bludgeoning.</li></ul></div>
        <div className="leader-card-section"><h3>Abilities</h3><ul><li><strong>Invisibility in darkness:</strong> Cannot be seen in darkness or partial darkness unless he chooses. Direct light can reveal him; in total darkness, only the exceptionally perceptive can sense him.</li><li><strong>Elemental mastery:</strong> Water — high · Fire — high · Lightning — medium.</li><li><strong>Bladiks:</strong> A sword enchantment that controls nearby liquids and strengthens slashing attacks. <b>+6 to hit · 4d6 slashing.</b> Other cult members with sufficient skill can wield it.</li></ul></div>
      </section>
      <div className="leader-divider"><span>✦</span></div>
      <section aria-labelledby="lore-title">
        <h2 id="lore-title">What you know</h2>
        <p>The figure you have just encountered is the founder of the Travellers of the Dark. His strongest elements are water and fire; he also commands lightning. Bladiks, the liquid-controlling sword enchantment, is used by cult members skilled enough to wield it.</p>
        <p>An ancient curse gave him great magical knowledge at a cost, including an ailment that affects his eyesight. His connection to TrueDark remains a mystery, as does what happened to him in the storm.</p>
        <p className="leader-open-thread">He has made it to Okla Deli. He offers no explanation for the storm—or what comes next.</p>
      </section>
      <footer className="leader-footer"><span>KNOWLEDGE AT A COST</span><span>QUADRATH · OPEN CONTENT</span></footer>
    </article>
  </main>;
}
