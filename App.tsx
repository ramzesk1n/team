import React from 'react';
import TeamSlider from './components/TeamSlider';

const App: React.FC = () => {
  return (
    <div className="min-h-screen w-full bg-[#33302e] text-white">
      <main className="flex min-h-screen flex-col items-center justify-center">
        <div className="w-full bg-[#33302e]">
             {/* 
                This section serves as a preview wrapper. 
                In Webflow, you would place the logic inside TeamSlider 
                into your embedded block.
             */}
            <TeamSlider />
        </div>

        {/* Instructions for the user viewing this preview */}
        <div className="mt-12 max-w-2xl p-6 text-center text-[#d4b883]/60">
            <p className="text-sm">
                Просмотрите файл <strong>WEBFLOW_INSTRUCTIONS.md</strong>, чтобы узнать, как импортировать этот слайдер в ваш проект Webflow.
            </p>
        </div>
      </main>
    </div>
  );
};

export default App;
