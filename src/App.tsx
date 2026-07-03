import { useState } from "react";
import { LionMascot } from "./components/LionMascot";
import { PageNav } from "./components/PageNav";
import type { AppPage } from "./components/PageNav";
import { DualBeatChallengePage } from "./pages/DualBeatChallengePage";
import { SayTheWordOnBeatPage } from "./pages/SayTheWordOnBeatPage";

export default function App() {
  const [activePage, setActivePage] = useState<AppPage>("dual");

  return (
    <div className="appShell">
      <header className="appHeader">
        <div className="brandLockup">
          <LionMascot label="사자왕 리듬 연습장 캐릭터" />
          <div>
            <p className="eyebrow">개인용 박자 학습 도구</p>
            <strong>Sunrise Choir Beatmaster</strong>
          </div>
        </div>
        <PageNav activePage={activePage} onChange={setActivePage} />
      </header>

      <main>
        {activePage === "dual" ? (
          <DualBeatChallengePage />
        ) : (
          <SayTheWordOnBeatPage />
        )}
      </main>
    </div>
  );
}
