import { UserModel } from '../users/user.model.js';

/**
 * Fair points strategy:
 * - Base by effort (estimatedHours)
 * - Difficulty multiplier by priority
 * - Quality multiplier by qualityScore after approval
 * - Time efficiency bonus capped to avoid unfair spikes
 */
export function calculateTaskPoints(task) {
  const base = Math.max(10, task.estimatedHours * 5);
  const difficultyMultiplier = 1 + (task.priority - 1) * 0.15;
  const qualityMultiplier = 0.7 + task.qualityScore * 0.1;

  const efficiencyRatio = task.actualHours ? task.estimatedHours / task.actualHours : 1;
  const efficiencyBonus = Math.min(1.25, Math.max(0.85, efficiencyRatio));

  return Math.round(base * difficultyMultiplier * qualityMultiplier * efficiencyBonus);
}

export function resolveLevel(points) {
  if (points < 250) return 1;
  if (points < 700) return 2;
  if (points < 1400) return 3;
  if (points < 2500) return 4;
  return 5;
}

export async function awardPoints(userId, points) {
  const user = await UserModel.findById(userId);
  user.points += points;
  user.level = resolveLevel(user.points);

  if (user.points >= 700 && !user.badges.includes('نجم الأداء')) {
    user.badges.push('نجم الأداء');
  }
  if (user.points >= 1400 && !user.badges.includes('خبير Delta Plus')) {
    user.badges.push('خبير Delta Plus');
  }

  return user.save();
}
