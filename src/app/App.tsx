import React, { useState } from 'react';
import { FrontCover } from './components/FrontCover';
import { IndexPage } from './components/IndexPage';
import { HerEyes } from './components/chapters/HerEyes';
import { HerSmile } from './components/chapters/HerSmile';
import { HerHands } from './components/chapters/HerHands';
import { HerVoice } from './components/chapters/HerVoice';
import { HerPresence } from './components/chapters/HerPresence';
import { EndingPage } from './components/EndingPage';

type PageType = 'cover' | 'index' | 1 | 2 | 3 | 4 | 5 | 'end';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageType>('cover');

  const goToPage = (page: PageType) => {
    setCurrentPage(page);
  };

  const goToNextChapter = (current: number) => {
    if (current < 5) {
      setCurrentPage((current + 1) as PageType);
    } else {
      setCurrentPage('end');
    }
  };

  const goToPreviousChapter = (current: number) => {
    if (current > 1) {
      setCurrentPage((current - 1) as PageType);
    } else {
      setCurrentPage('index');
    }
  };

  const resetToBeginning = () => {
    setCurrentPage('cover');
  };

  return (
    <div className="min-h-screen">
      {currentPage === 'cover' && (
        <FrontCover onOpen={() => goToPage('index')} />
      )}
      
      {currentPage === 'index' && (
        <IndexPage 
          onNavigate={(page) => goToPage(page as PageType)}
          onBack={() => goToPage('cover')}
        />
      )}
      
      {currentPage === 1 && (
        <HerEyes
          onPrevious={() => goToPage('index')}
          onNext={() => goToNextChapter(1)}
        />
      )}
      
      {currentPage === 2 && (
        <HerSmile
          onPrevious={() => goToPreviousChapter(2)}
          onNext={() => goToNextChapter(2)}
        />
      )}
      
      {currentPage === 3 && (
        <HerHands
          onPrevious={() => goToPreviousChapter(3)}
          onNext={() => goToNextChapter(3)}
        />
      )}
      
      {currentPage === 4 && (
        <HerVoice
          onPrevious={() => goToPreviousChapter(4)}
          onNext={() => goToNextChapter(4)}
        />
      )}
      
      {currentPage === 5 && (
        <HerPresence
          onPrevious={() => goToPreviousChapter(5)}
          onNext={() => goToNextChapter(5)}
        />
      )}
      
      {currentPage === 'end' && (
        <EndingPage onReadAgain={resetToBeginning} />
      )}
    </div>
  );
}
