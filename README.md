# Rabbit Tap Game on Base.app

## Game Features
- Tap game with a central angry rabbit character
- Score tracking (1 point per tap)
- Leaderboard functionality
- Check-in system with multiplier rewards
- City-themed dark background with street lights
- Modern-styled buttons

## Check-in System Rules
- Daily check-ins reset at 00:00 UTC
- Each successful check-in adds 10% multiplier to taps
- Missing 1 day resets all check-ins to zero
- Countdown timer for next check-in opportunity
- Check-in count is saved per user

## Game Flow
- Main menu with three buttons:
  1. Leaderboard
  2. On-chain check-in (with simple transactions)
  3. Start tapping

## Technical Requirements
- Built as a Base.app mini app
- Uses React/Next.js framework
- On-chain interactions for check-ins
- User authentication and data persistence