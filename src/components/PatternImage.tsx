import { useState } from "react";

type PatternImageProps = {
  src?: string;
  alt: string;
};

export function PatternImage({ src, alt }: PatternImageProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return <div className="icecreamPlaceholder">이미지 준비 중</div>;
  }

  return (
    <img
      className="icecreamImage"
      src={src}
      alt={alt}
      onError={() => setFailed(true)}
    />
  );
}
