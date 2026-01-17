import React from "react";
import { ChapterPage } from "../ChapterPage";
import handsPhoto from "../../../assets/091861d9a73f94f157eb539e1199237ce7294610.png";

interface HerHandsProps {
  onPrevious?: () => void;
  onNext?: () => void;
}

export function HerHands({
  onPrevious,
  onNext,
}: HerHandsProps) {
  const content = (
    <>
      <p>I still remember the first time I held your hand.</p>

      <p>
        It felt simple…
        <br />
        but it also felt like the best thing in the world.
      </p>

      <p>
        Your hands are gentle,
        <br />
        and they make me feel loved.
      </p>

      <p>
        If I could pause one moment forever,
        <br />
        it would be the feeling of your hand in mine.
      </p>

      <div className="bg-white/50 border-l-4 border-[#C46A6A] p-6 rounded-r-lg shadow-sm my-6">
        <p className="italic text-xl">
          "The first best thing to touch me… was you."
        </p>
      </div>

      <p className="text-base">
        You're my calm in every storm.
      </p>
    </>
  );

  return (
    <ChapterPage
      pageNumber={3}
      title="Her Hands"
      content={content}
      imageUrl={handsPhoto}
      onPrevious={onPrevious}
      onNext={onNext}
    />
  );
}