import React, { useState } from 'react';
import { Header } from '../components/Header';
import { TodayTasks } from '../components/TodayTasks';
import { LongTermGoals } from '../components/LongTermGoals';
import { StickyNotesBoard } from '../components/StickyNotesBoard';
import { CottageGarden } from '../components/CottageGarden';
import { StudyTimer } from '../components/StudyTimer';
import { CompanionModal } from '../components/CompanionModal';

export const MainDashboard = () => {
  const [currentTab, setCurrentTab] = useState('tasks');
  const [isCompanionModalOpen, setIsCompanionModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#462B1A] flex flex-col font-cottage select-none">
      {/* Top Header */}
      <Header
        onOpenCompanionModal={() => setIsCompanionModalOpen(true)}
        currentTab={currentTab}
        setCurrentTab={setCurrentTab}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-6 md:p-8 overflow-y-auto">
        {currentTab === 'tasks' && <TodayTasks />}
        {currentTab === 'goals' && <LongTermGoals />}
        {currentTab === 'notes' && <StickyNotesBoard />}
        {currentTab === 'garden' && <CottageGarden />}
        {currentTab === 'timer' && <StudyTimer />}
      </main>

      {/* Companion Selection Modal */}
      <CompanionModal
        isOpen={isCompanionModalOpen}
        onClose={() => setIsCompanionModalOpen(false)}
      />
    </div>
  );
};
