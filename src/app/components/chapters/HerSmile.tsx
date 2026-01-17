import React from 'react';
import { ChapterPage } from '../ChapterPage';
import smilePhoto from '../../../assets/fd752d1ff25dfd68ce55fc3602e235b44faf3cb9.png';

interface HerSmileProps {
  onPrevious?: () => void;
  onNext?: () => void;
}

export function HerSmile({ onPrevious, onNext }: HerSmileProps) {
  const content = (
    <>
      <p>Your smile is my favorite kind of magic.</p>
      
      <p>It makes my chest feel warm,<br />
      like everything is going to be okay.</p>
      
      <p>Even on my worst days,<br />
      one smile from you can fix me.</p>
      
      <p>I love the way you smile without trying…<br />
      and how you make happiness look so beautiful.</p>
    </>
  );

  return (
    <ChapterPage
      pageNumber={2}
      title="Her Smile"
      content={content}
      imageUrl={smilePhoto}
      onPrevious={onPrevious}
      onNext={onNext}
    />
  );
}