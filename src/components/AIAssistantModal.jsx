import React from 'react';
import { AiChatDrawer } from './AiChatDrawer';

export const AIAssistantModal = ({ isOpen, onClose }) => {
  return <AiChatDrawer isOpen={isOpen} onClose={onClose} />;
};
