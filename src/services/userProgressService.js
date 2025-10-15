/**
 * User Progress Service - Track user learning progress and performance
 */

// Default user progress structure
const DEFAULT_PROGRESS = {
  profile: {
    name: 'User',
    level: 'Beginner',
    totalPoints: 0,
    joinDate: new Date().toISOString(),
  },
  skills: {
    'Data Structures & Algorithms': { level: 2, maxLevel: 10, points: 120, lastPracticed: null },
    'Database Management': { level: 3, maxLevel: 10, points: 180, lastPracticed: null },
    'Web Development': { level: 1, maxLevel: 10, points: 60, lastPracticed: null },
    'System Design': { level: 1, maxLevel: 10, points: 40, lastPracticed: null },
    'Cybersecurity': { level: 2, maxLevel: 10, points: 100, lastPracticed: null },
    'Machine Learning': { level: 1, maxLevel: 10, points: 30, lastPracticed: null },
    'Cloud Computing': { level: 1, maxLevel: 10, points: 50, lastPracticed: null },
    'DevOps': { level: 1, maxLevel: 10, points: 45, lastPracticed: null },
  },
  interviews: {
    completed: 8,
    totalScore: 672, // Sum of all interview scores
    averageScore: 84, // Average interview performance
    categories: {
      'Frontend': { attempts: 3, bestScore: 88, averageScore: 82 },
      'Backend': { attempts: 2, bestScore: 91, averageScore: 86 },
      'Data Science': { attempts: 2, bestScore: 79, averageScore: 76 },
      'Cybersecurity': { attempts: 1, bestScore: 85, averageScore: 85 },
    },
    recentPerformance: [
      { date: '2024-10-14', category: 'Frontend', score: 88 },
      { date: '2024-10-12', category: 'Backend', score: 91 },
      { date: '2024-10-10', category: 'Data Science', score: 79 },
    ],
  },
  learningPath: {
    currentGoal: 'Full-Stack Developer',
    completedModules: 12,
    totalModules: 25,
    weeklyHours: 15,
    streak: 7, // Days of continuous learning
  },
  strengths: ['Problem Solving', 'Database Design', 'API Development'],
  weaknesses: ['Frontend Frameworks', 'System Design', 'Testing'],
  careerGoals: {
    targetRole: 'Software Engineer at Google',
    targetCompany: 'Google',
    timeline: '6 months',
    requiredSkills: ['System Design', 'Algorithms', 'Leadership'],
  },
  achievements: [
    { id: 1, title: 'First Interview', description: 'Completed your first mock interview', date: '2024-10-01', icon: '🎤' },
    { id: 2, title: 'Week Streak', description: '7 days of continuous learning', date: '2024-10-14', icon: '🔥' },
    { id: 3, title: 'Algorithm Master', description: 'Scored 90+ in DSA interview', date: '2024-10-12', icon: '🧠' },
  ],
};

/**
 * Get user progress from localStorage or return default
 */
export function getUserProgress() {
  try {
    const stored = localStorage.getItem('skillbridge_user_progress');
    if (stored) {
      const progress = JSON.parse(stored);
      // Merge with default to ensure all fields exist
      return {
        ...DEFAULT_PROGRESS,
        ...progress,
        skills: { ...DEFAULT_PROGRESS.skills, ...progress.skills },
        interviews: { ...DEFAULT_PROGRESS.interviews, ...progress.interviews },
      };
    }
  } catch (error) {
    console.error('Error loading user progress:', error);
  }
  return DEFAULT_PROGRESS;
}

/**
 * Save user progress to localStorage
 */
export function saveUserProgress(progress) {
  try {
    localStorage.setItem('skillbridge_user_progress', JSON.stringify(progress));
    return true;
  } catch (error) {
    console.error('Error saving user progress:', error);
    return false;
  }
}

/**
 * Update interview performance
 */
export function updateInterviewScore(category, score) {
  const progress = getUserProgress();
  
  // Update interview stats
  progress.interviews.completed += 1;
  progress.interviews.totalScore += score;
  progress.interviews.averageScore = Math.round(progress.interviews.totalScore / progress.interviews.completed);
  
  // Update category stats
  if (!progress.interviews.categories[category]) {
    progress.interviews.categories[category] = { attempts: 0, bestScore: 0, averageScore: 0 };
  }
  
  const categoryStats = progress.interviews.categories[category];
  categoryStats.attempts += 1;
  categoryStats.bestScore = Math.max(categoryStats.bestScore, score);
  categoryStats.averageScore = Math.round(
    ((categoryStats.averageScore * (categoryStats.attempts - 1)) + score) / categoryStats.attempts
  );
  
  // Add to recent performance
  progress.interviews.recentPerformance.unshift({
    date: new Date().toISOString().split('T')[0],
    category,
    score,
  });
  
  // Keep only last 10 performances
  progress.interviews.recentPerformance = progress.interviews.recentPerformance.slice(0, 10);
  
  // Update total points
  progress.profile.totalPoints += Math.floor(score / 10);
  
  saveUserProgress(progress);
  return progress;
}

/**
 * Update skill progress
 */
export function updateSkillProgress(skillName, pointsGained = 10) {
  const progress = getUserProgress();
  
  if (progress.skills[skillName]) {
    progress.skills[skillName].points += pointsGained;
    progress.skills[skillName].lastPracticed = new Date().toISOString();
    
    // Level up logic (every 100 points = 1 level)
    const newLevel = Math.min(
      progress.skills[skillName].maxLevel,
      Math.floor(progress.skills[skillName].points / 100) + 1
    );
    
    if (newLevel > progress.skills[skillName].level) {
      progress.skills[skillName].level = newLevel;
      // Add achievement for leveling up
      addAchievement(progress, {
        title: `${skillName} Level Up!`,
        description: `Reached level ${newLevel} in ${skillName}`,
        icon: '📈',
      });
    }
    
    progress.profile.totalPoints += pointsGained;
    saveUserProgress(progress);
  }
  
  return progress;
}

/**
 * Add achievement
 */
function addAchievement(progress, achievement) {
  const newAchievement = {
    id: Date.now(),
    date: new Date().toISOString().split('T')[0],
    ...achievement,
  };
  
  progress.achievements.unshift(newAchievement);
  // Keep only last 20 achievements
  progress.achievements = progress.achievements.slice(0, 20);
}

/**
 * Get personalized career advice based on user progress
 */
export function getPersonalizedAdvice(userMessage = '') {
  const progress = getUserProgress();
  const { skills, interviews, careerGoals, strengths, weaknesses } = progress;
  
  // Analyze user's current state
  const strongSkills = Object.entries(skills)
    .filter(([_, skill]) => skill.level >= 3)
    .map(([name]) => name);
  
  const weakSkills = Object.entries(skills)
    .filter(([_, skill]) => skill.level <= 2)
    .map(([name]) => name);
  
  const avgScore = interviews.averageScore;
  const recentTrend = getPerformanceTrend(interviews.recentPerformance);
  
  // Generate contextual advice
  let advice = '';
  
  if (userMessage.toLowerCase().includes('google') || userMessage.toLowerCase().includes('job')) {
    advice = generateJobSpecificAdvice(progress, userMessage);
  } else if (userMessage.toLowerCase().includes('interview')) {
    advice = generateInterviewAdvice(progress);
  } else if (userMessage.toLowerCase().includes('skill') || userMessage.toLowerCase().includes('learn')) {
    advice = generateSkillAdvice(progress);
  } else {
    advice = generateGeneralAdvice(progress);
  }
  
  return advice;
}

function generateJobSpecificAdvice(progress, message) {
  const { skills, interviews, careerGoals } = progress;
  const targetRole = careerGoals.targetRole || 'Software Engineer';
  const targetCompany = careerGoals.targetCompany || 'Google';
  
  let advice = `Based on your SkillBridge progress for ${targetRole} at ${targetCompany}:\n\n`;
  
  // Analyze readiness
  const strongSkills = Object.entries(skills).filter(([_, skill]) => skill.level >= 3);
  const avgScore = interviews.averageScore;
  
  if (avgScore >= 85 && strongSkills.length >= 3) {
    advice += `🎉 **You're looking strong!** Your average interview score is ${avgScore}% and you have ${strongSkills.length} strong skill areas.\n\n`;
  } else {
    advice += `📈 **Keep building!** Your current interview average is ${avgScore}%. Let's focus on improvement areas.\n\n`;
  }
  
  // Specific recommendations
  advice += `**Your Strengths:**\n`;
  strongSkills.slice(0, 3).forEach(([skill]) => {
    advice += `✅ ${skill} (Level ${skills[skill].level})\n`;
  });
  
  advice += `\n**Areas to Improve for ${targetCompany}:**\n`;
  const weakAreas = Object.entries(skills).filter(([_, skill]) => skill.level <= 2);
  weakAreas.slice(0, 3).forEach(([skill]) => {
    advice += `🎯 ${skill} - Currently Level ${skills[skill].level}, aim for Level 4+\n`;
  });
  
  advice += `\n**Next Steps:**\n`;
  advice += `1. Focus on System Design (critical for ${targetCompany})\n`;
  advice += `2. Practice more ${targetCompany}-style interviews\n`;
  advice += `3. Build projects showcasing your strong skills\n`;
  advice += `4. Target interview score of 90+ consistently\n`;
  
  return advice;
}

function generateInterviewAdvice(progress) {
  const { interviews } = progress;
  const avgScore = interviews.averageScore;
  const recentTrend = getPerformanceTrend(interviews.recentPerformance);
  
  let advice = `**Your Interview Performance Analysis:**\n\n`;
  advice += `📊 Average Score: ${avgScore}%\n`;
  advice += `🎯 Interviews Completed: ${interviews.completed}\n`;
  advice += `📈 Recent Trend: ${recentTrend}\n\n`;
  
  // Category-specific advice
  const bestCategory = Object.entries(interviews.categories)
    .sort(([,a], [,b]) => b.averageScore - a.averageScore)[0];
  
  if (bestCategory) {
    advice += `🏆 **Strongest Area:** ${bestCategory[0]} (${bestCategory[1].averageScore}% avg)\n`;
  }
  
  const weakestCategory = Object.entries(interviews.categories)
    .sort(([,a], [,b]) => a.averageScore - b.averageScore)[0];
  
  if (weakestCategory && weakestCategory[1].averageScore < avgScore) {
    advice += `🎯 **Focus Area:** ${weakestCategory[0]} (${weakestCategory[1].averageScore}% avg)\n\n`;
    advice += `**Recommendations:**\n`;
    advice += `• Practice more ${weakestCategory[0]} questions\n`;
    advice += `• Review fundamentals in this area\n`;
    advice += `• Take mock interviews specifically for ${weakestCategory[0]}\n`;
  }
  
  return advice;
}

function generateSkillAdvice(progress) {
  const { skills } = progress;
  const skillLevels = Object.entries(skills).map(([name, skill]) => ({
    name,
    level: skill.level,
    points: skill.points,
  }));
  
  const strongSkills = skillLevels.filter(s => s.level >= 3);
  const improvementSkills = skillLevels.filter(s => s.level <= 2);
  
  let advice = `**Your Skill Development Plan:**\n\n`;
  
  advice += `🎯 **Strong Skills (Level 3+):**\n`;
  strongSkills.forEach(skill => {
    advice += `✅ ${skill.name} - Level ${skill.level}\n`;
  });
  
  advice += `\n📈 **Skills to Develop:**\n`;
  improvementSkills.slice(0, 3).forEach(skill => {
    advice += `🔄 ${skill.name} - Level ${skill.level} (${skill.points} points)\n`;
  });
  
  advice += `\n**Recommended Focus:**\n`;
  advice += `1. Prioritize ${improvementSkills[0]?.name || 'System Design'} - most impactful for career growth\n`;
  advice += `2. Practice daily coding problems\n`;
  advice += `3. Build projects using your weaker skills\n`;
  advice += `4. Join study groups or find a mentor\n`;
  
  return advice;
}

function generateGeneralAdvice(progress) {
  const { profile, learningPath, achievements } = progress;
  
  let advice = `**Your SkillBridge Journey:**\n\n`;
  advice += `🎯 Current Goal: ${learningPath.currentGoal}\n`;
  advice += `📚 Progress: ${learningPath.completedModules}/${learningPath.totalModules} modules\n`;
  advice += `⏰ Weekly Hours: ${learningPath.weeklyHours}h\n`;
  advice += `🔥 Learning Streak: ${learningPath.streak} days\n\n`;
  
  if (achievements.length > 0) {
    advice += `🏆 **Recent Achievement:** ${achievements[0].title}\n\n`;
  }
  
  advice += `**Keep up the momentum!** You're making great progress. Focus on consistency and practical application of your skills.\n`;
  
  return advice;
}

function getPerformanceTrend(recentPerformance) {
  if (recentPerformance.length < 2) return 'Not enough data';
  
  const recent = recentPerformance.slice(0, 3);
  const older = recentPerformance.slice(3, 6);
  
  const recentAvg = recent.reduce((sum, p) => sum + p.score, 0) / recent.length;
  const olderAvg = older.length > 0 ? older.reduce((sum, p) => sum + p.score, 0) / older.length : recentAvg;
  
  if (recentAvg > olderAvg + 5) return 'Improving 📈';
  if (recentAvg < olderAvg - 5) return 'Declining 📉';
  return 'Stable 📊';
}

/**
 * Get user's strengths and weaknesses for dashboard
 */
export function getStrengthsAndWeaknesses() {
  const progress = getUserProgress();
  const { skills, interviews } = progress;
  
  // Calculate strengths based on skill levels and interview performance
  const skillStrengths = Object.entries(skills)
    .filter(([_, skill]) => skill.level >= 3)
    .sort(([,a], [,b]) => b.level - a.level)
    .slice(0, 3)
    .map(([name]) => name);
  
  const skillWeaknesses = Object.entries(skills)
    .filter(([_, skill]) => skill.level <= 2)
    .sort(([,a], [,b]) => a.level - b.level)
    .slice(0, 3)
    .map(([name]) => name);
  
  return {
    strengths: skillStrengths.length > 0 ? skillStrengths : ['Problem Solving', 'Quick Learning'],
    weaknesses: skillWeaknesses.length > 0 ? skillWeaknesses : ['System Design', 'Advanced Algorithms'],
    overallScore: interviews.averageScore || 75,
    totalSkills: Object.keys(skills).length,
    masteredSkills: skillStrengths.length,
  };
}

export default {
  getUserProgress,
  saveUserProgress,
  updateInterviewScore,
  updateSkillProgress,
  getPersonalizedAdvice,
  getStrengthsAndWeaknesses,
};
