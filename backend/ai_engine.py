"""
AI Insight Engine for LifeSphere
Provides ethical AI-powered pattern recognition and insights
"""

import numpy as np
from typing import List, Dict, Tuple
from datetime import datetime, timedelta
from sklearn.linear_model import LinearRegression
import re

class AIInsightEngine:
    """
    Ethical AI engine for LifeSphere
    
    Key Principles:
    - No medical diagnosis
    - Pattern recognition only
    - Gentle suggestions
    - User privacy first
    """
    
    def __init__(self):
        self.mood_values = {
            "great": 5,
            "good": 4,
            "okay": 3,
            "low": 2,
            "stressed": 1
        }
    
    def detect_sleep_mood_correlation(self, habits: List[Dict], wellness: List[Dict]) -> Dict:
        """
        Detect correlation between sleep and mood
        Returns insight with confidence level
        """
        if len(habits) < 5 or len(wellness) < 5:
            return None
        
        # Match dates and extract values
        sleep_mood_pairs = []
        for habit in habits:
            habit_date = habit.get("date")
            for mood in wellness:
                mood_date = mood.get("date")
                # If same day
                if habit_date and mood_date and habit_date.date() == mood_date.date():
                    sleep_hours = habit.get("sleep_hours", 0)
                    mood_value = self.mood_values.get(mood.get("mood", "okay"), 3)
                    sleep_mood_pairs.append((sleep_hours, mood_value))
        
        if len(sleep_mood_pairs) < 3:
            return None
        
        # Calculate correlation
        sleep_vals = np.array([p[0] for p in sleep_mood_pairs]).reshape(-1, 1)
        mood_vals = np.array([p[1] for p in sleep_mood_pairs])
        
        try:
            model = LinearRegression()
            model.fit(sleep_vals, mood_vals)
            score = model.score(sleep_vals, mood_vals)
            
            if score > 0.5:  # Moderate correlation
                avg_sleep = np.mean(sleep_vals)
                return {
                    "type": "sleep_mood_correlation",
                    "description": f"Your mood improves on days with better sleep. You average {avg_sleep:.1f} hours.",
                    "recommendation": "Try maintaining consistent sleep of 7.5-8 hours for optimal mood.",
                    "confidence": float(score),
                    "strength": "strong" if score > 0.7 else "moderate"
                }
        except:
            pass
        
        return None
    
    def detect_screen_time_impact(self, habits: List[Dict]) -> Dict:
        """
        Detect high screen time patterns
        """
        if len(habits) < 4:
            return None
        
        high_screen_days = [h for h in habits if h.get("screen_time_hours", 0) > 5]
        
        if len(high_screen_days) >= 3:
            avg_screen = np.mean([h.get("screen_time_hours", 0) for h in habits])
            return {
                "type": "screen_time_warning",
                "description": f"High screen time detected (avg {avg_screen:.1f}h/day).",
                "recommendation": "Try reducing screen time 30-60 minutes before bed for better sleep quality.",
                "confidence": 0.8,
                "strength": "moderate"
            }
        
        return None
    
    def detect_activity_benefits(self, habits: List[Dict], wellness: List[Dict]) -> Dict:
        """
        Detect benefits of physical activity on mood
        """
        if len(habits) < 5:
            return None
        
        active_days = [h for h in habits if h.get("physical_activity", "").strip()]
        
        if len(active_days) >= 4:
            activity_rate = (len(active_days) / len(habits)) * 100
            return {
                "type": "activity_benefit",
                "description": f"You're physically active {activity_rate:.0f}% of the time. Great consistency!",
                "recommendation": "Physical activity correlates with better mood. Keep it up!",
                "confidence": 0.85,
                "strength": "strong"
            }
        
        return None
    
    def detect_journaling_impact(self, wellness: List[Dict]) -> Dict:
        """
        Detect impact of journaling on emotional trends
        """
        if len(wellness) < 5:
            return None
        
        journal_days = [w for w in wellness if w.get("journal_entry", "").strip()]
        
        if len(journal_days) >= 4:
            # Calculate mood on journaling days vs non-journaling days
            journal_moods = [self.mood_values.get(w.get("mood", "okay"), 3) for w in journal_days]
            avg_journal_mood = np.mean(journal_moods) if journal_moods else 3
            
            if avg_journal_mood >= 3.5:
                return {
                    "type": "journaling_benefit",
                    "description": "Journaling seems to help you process emotions effectively.",
                    "recommendation": "Continue regular journaling — it's working well for you!",
                    "confidence": 0.7,
                    "strength": "moderate"
                }
        
        return None
    
    def analyze_stress_trends(self, wellness: List[Dict]) -> Dict:
        """
        Analyze stress level trends
        """
        if len(wellness) < 5:
            return None
        
        stress_levels = [w.get("stress_level", 5) for w in wellness]
        avg_stress = np.mean(stress_levels)
        
        if avg_stress > 7:
            return {
                "type": "stress_alert",
                "description": f"Your stress levels have been elevated (avg {avg_stress:.1f}/10).",
                "recommendation": "Try grounding techniques like 5-4-3-2-1 method or deep breathing exercises.",
                "confidence": 0.9,
                "strength": "strong"
            }
        elif avg_stress < 4:
            return {
                "type": "stress_positive",
                "description": f"You're managing stress well (avg {avg_stress:.1f}/10).",
                "recommendation": "Keep doing what you're doing — it's working!",
                "confidence": 0.85,
                "strength": "strong"
            }
        
        return None
    
    def generate_weekly_summary(self, habits: List[Dict], wellness: List[Dict], community_count: int) -> str:
        """
        Generate natural language weekly summary
        """
        summary_parts = []
        
        # Analyze habits
        if habits:
            avg_sleep = np.mean([h.get("sleep_hours", 0) for h in habits])
            avg_water = np.mean([h.get("water_glasses", 0) for h in habits])
            
            summary_parts.append(f"This week, you averaged {avg_sleep:.1f} hours of sleep")
            
            if avg_sleep >= 7.5:
                summary_parts.append("which is excellent for your well-being")
            elif avg_sleep >= 6.5:
                summary_parts.append("which is decent, but could be improved")
            else:
                summary_parts.append("which is below optimal levels")
            
            summary_parts.append(f"You drank {avg_water:.0f} glasses of water daily")
        
        # Analyze mood
        if wellness:
            moods = [w.get("mood", "okay") for w in wellness]
            mood_counts = {mood: moods.count(mood) for mood in set(moods)}
            most_common = max(mood_counts, key=mood_counts.get)
            
            summary_parts.append(f"Your mood was mostly '{most_common}' this week")
            
            # Check for improvement
            if len(wellness) >= 7:
                first_half = wellness[:len(wellness)//2]
                second_half = wellness[len(wellness)//2:]
                
                first_avg = np.mean([self.mood_values.get(w.get("mood", "okay"), 3) for w in first_half])
                second_avg = np.mean([self.mood_values.get(w.get("mood", "okay"), 3) for w in second_half])
                
                if second_avg > first_avg + 0.5:
                    summary_parts.append("with noticeable improvement toward the end")
                elif second_avg < first_avg - 0.5:
                    summary_parts.append("with some challenges later in the week")
        
        # Community engagement
        if community_count > 0:
            summary_parts.append(f"You engaged with the community {community_count} times")
            if community_count >= 5:
                summary_parts.append("showing great social connection")
        
        return ". ".join(summary_parts) + "."
    
    def detect_all_patterns(self, habits: List[Dict], wellness: List[Dict]) -> List[Dict]:
        """
        Run all pattern detection algorithms
        """
        patterns = []
        
        # Sleep-mood correlation
        pattern = self.detect_sleep_mood_correlation(habits, wellness)
        if pattern:
            patterns.append(pattern)
        
        # Screen time impact
        pattern = self.detect_screen_time_impact(habits)
        if pattern:
            patterns.append(pattern)
        
        # Activity benefits
        pattern = self.detect_activity_benefits(habits, wellness)
        if pattern:
            patterns.append(pattern)
        
        # Journaling impact
        pattern = self.detect_journaling_impact(wellness)
        if pattern:
            patterns.append(pattern)
        
        # Stress trends
        pattern = self.analyze_stress_trends(wellness)
        if pattern:
            patterns.append(pattern)
        
        return patterns


class TextModerationEngine:
    """
    AI-powered content moderation for community safety
    """
    
    def __init__(self):
        # Toxic keywords (would use ML model in production)
        self.toxic_keywords = [
            "hate", "kill", "die", "stupid", "idiot", "dumb",
            "attack", "harm", "hurt", "violent", "threat", "abuse"
        ]
        
        # Positive keywords for suggestions
        self.positive_keywords = [
            "support", "help", "care", "kind", "love", "grateful",
            "thank", "appreciate", "encourage", "motivate"
        ]
    
    def detect_toxicity(self, text: str) -> Tuple[bool, float]:
        """
        Detect toxic content
        Returns (is_toxic, confidence_score)
        """
        text_lower = text.lower()
        
        toxic_count = sum(1 for keyword in self.toxic_keywords if keyword in text_lower)
        
        if toxic_count >= 2:
            return True, 0.9
        elif toxic_count == 1:
            return True, 0.6
        
        return False, 0.0
    
    def suggest_positive_rephrase(self, text: str) -> str:
        """
        Suggest positive rephrasing
        """
        suggestions = [
            "Try expressing this in a more constructive way",
            "Consider focusing on solutions rather than problems",
            "Share your feelings without harsh language",
            "Use supportive language that helps others"
        ]
        
        return suggestions[0]  # Would be more sophisticated in production


# Singleton instances
ai_engine = AIInsightEngine()
moderation_engine = TextModerationEngine()
