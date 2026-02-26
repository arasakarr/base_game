// Service for handling leaderboard functionality

import { Player } from '../types';

class LeaderboardService {
  private static readonly STORAGE_KEY = 'rabbit_tap_game_leaderboard';
  
  // Get the current leaderboard
  static getLeaderboard(): Player[] {
    try {
      const data = localStorage.getItem(this.STORAGE_KEY);
      if (data) {
        return JSON.parse(data);
      } else {
        // Return some default players if no data exists
        return [
          { id: '1', name: 'Alice', score: 1500 },
          { id: '2', name: 'Bob', score: 1200 },
          { id: '3', name: 'Charlie', score: 950 },
          { id: '4', name: 'Diana', score: 800 },
          { id: '5', name: 'Eve', score: 750 },
        ];
      }
    } catch (error) {
      console.error('Error reading leaderboard from storage:', error);
      return [];
    }
  }
  
  // Update the leaderboard with a new player score
  static updateLeaderboard(playerName: string, newScore: number): Player[] {
    try {
      let leaderboard = this.getLeaderboard();
      
      // Find if player already exists in leaderboard
      const existingPlayerIndex = leaderboard.findIndex(p => p.name === playerName);
      
      if (existingPlayerIndex !== -1) {
        // Update existing player's score if new score is higher
        if (newScore > leaderboard[existingPlayerIndex].score) {
          leaderboard[existingPlayerIndex].score = newScore;
        }
      } else {
        // Add new player to leaderboard
        const newPlayer: Player = {
          id: Date.now().toString(), // Simple ID generation
          name: playerName,
          score: newScore
        };
        leaderboard.push(newPlayer);
      }
      
      // Sort leaderboard by score (descending)
      leaderboard.sort((a, b) => b.score - a.score);
      
      // Keep only top 10 players
      leaderboard = leaderboard.slice(0, 10);
      
      // Save updated leaderboard to storage
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(leaderboard));
      
      return leaderboard;
    } catch (error) {
      console.error('Error updating leaderboard:', error);
      return this.getLeaderboard();
    }
  }
  
  // Set a mock leaderboard for demo purposes
  static setDemoLeaderboard(): Player[] {
    const demoPlayers: Player[] = [
      { id: '1', name: 'Alice', score: 1500 },
      { id: '2', name: 'Bob', score: 1200 },
      { id: '3', name: 'Charlie', score: 950 },
      { id: '4', name: 'Diana', score: 800 },
      { id: '5', name: 'Eve', score: 750 },
      { id: '6', name: 'Frank', score: 700 },
      { id: '7', name: 'Grace', score: 650 },
      { id: '8', name: 'Henry', score: 600 },
      { id: '9', name: 'Ivy', score: 550 },
      { id: '10', name: 'Jack', score: 500 },
    ];
    
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(demoPlayers));
    return demoPlayers;
  }
}

export default LeaderboardService;