export type AppPage = "dual" | "word";

type PageNavProps = {
  activePage: AppPage;
  onChange: (page: AppPage) => void;
};

export function PageNav({ activePage, onChange }: PageNavProps) {
  return (
    <nav className="pageNav" aria-label="주요 페이지">
      <button
        type="button"
        className={activePage === "dual" ? "isActive" : ""}
        onClick={() => onChange("dual")}
      >
        양손 박자 챌린지
      </button>
      <button
        type="button"
        className={activePage === "word" ? "isActive" : ""}
        onClick={() => onChange("word")}
      >
        Say the Word on Beat
      </button>
    </nav>
  );
}
