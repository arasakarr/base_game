// Service for handling check-in functionality and on-chain transactions

import { CheckInData } from '../types';

class CheckInService {
  private static readonly STORAGE_KEY = 'rabbit_tap_game_checkin_data';
  
  // Get stored check-in data for the user
  static getCheckInData(): CheckInData | null {
    try {
      const data = localStorage.getItem(this.STORAGE_KEY);
      return data ? JSON.parse(data) : null;
    } catch (error) {
      console.error('Error reading check-in data from storage:', error);
      return null;
    }
  }
  
  // Save check-in data for the user
  static saveCheckInData(data: CheckInData): void {
    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(data));
    } catch (error) {
      console.error('Error saving check-in data to storage:', error);
    }
  }
  
  // Process a new check-in
  static processCheckIn(userId: string): CheckInData {
    const now = new Date();
    const today = now.toISOString().split('T')[0];
    const currentData = this.getCheckInData();
    
    // Check if it's consecutive day
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayStr = yesterday.toISOString().split('T')[0];
    
    let newCheckins = 1;
    let newMultiplier = 1;
    
    if (currentData) {
      if (currentData.lastCheckinDate === yesterdayStr || currentData.lastCheckinDate === today) {
        // Consecutive check-in or same day check-in
        newCheckins = currentData.lastCheckinDate === today 
          ? currentData.checkins 
          : currentData.checkins + 1;
        newMultiplier = 1 + (newCheckins * 0.1); // 10% bonus per check-in
      } else if (currentData.lastCheckinDate !== null) {
        // Not consecutive - reset
        newCheckins = 1;
        newMultiplier = 1;
      } else {
        // First ever check-in
        newCheckins = 1;
        newMultiplier = 1;
      }
    }
    
    const newData: CheckInData = {
      userId,
      checkins: newCheckins,
      lastCheckinDate: today,
      multiplier: newMultiplier
    };
    
    this.saveCheckInData(newData);
    return newData;
  }
  
  // Check if user can check in today
  static canCheckInToday(): boolean {
    const today = new Date().toISOString().split('T')[0];
    const currentData = this.getCheckInData();
    
    return !currentData || currentData.lastCheckinDate !== today;
  }
  
  // Simulate on-chain transaction for check-in
  static async simulateOnChainTransaction(userId: string): Promise<boolean> {
    // In a real implementation, this would interact with a blockchain
    // For now, we'll simulate the transaction with a delay
    
    console.log(`Simulating on-chain check-in transaction for user: ${userId}`);
    
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    try {
      // This would normally send a transaction to the blockchain
      // For simulation purposes, we'll just return success
      console.log('Transaction sent to blockchain');
      return true;
    } catch (error) {
      console.error('Error processing on-chain transaction:', error);
      return false;
    }
  }
}

export default CheckInService;