import api from './api';

export const sendAssistantMessage = (message, context = {}) =>
  api.post('/ai/chat', { message, context });
