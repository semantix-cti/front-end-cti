import { MOCK_DAILY_BRIEF } from '../mocks/dailyMocks';

export async function getLatestDailyBrief() {
  await new Promise((resolve) => setTimeout(resolve, 200));
  return MOCK_DAILY_BRIEF;
}