import React from 'react';
import { ARCHIVE_ARTICLES } from './ArchiveTab';
import { TO_FOLLOW_ARTICLES } from './ToFollowTab';
import { TopNav } from './TopNav';

interface HeroSectionProps {
  activeTab: 'home' | 'welcome' | 'to-follow' | 'archive' | 'contact';
  onTabChange: (tab: 'home' | 'welcome' | 'to-follow' | 'archive' | 'contact') => void;
  onOpenWelcome: () => void;
  showArrivalPopup?: boolean;
  isArrivalFading?: boolean;
  onDismissArrival?: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  activeTab,
  onTabChange,
  onOpenWelcome,
  showArrivalPopup = false,
  isArrivalFading = false,
  onDismissArrival,
}) => {
  const toFollowTotal = TO_FOLLOW_ARTICLES.length;
  const archiveTotal = ARCHIVE_ARTICLES.length;

  return (
    <>
      <div id="site-hero" aria-hidden="true" />

      {/* Sticky Top Navigation Bar: HOME + MENU dropdown */}
      <TopNav
        activeTab={activeTab}
        onTabChange={onTabChange}
        onOpenWelcome={onOpenWelcome}
        archiveTotal={archiveTotal}
        toFollowTotal={toFollowTotal}
      />
    </>
  );
};
