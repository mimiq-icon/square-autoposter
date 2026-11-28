import axios from 'axios';

const BINANCE_API_URL = 'https://api.binance.com'; // Replace with the actual Binance API endpoint if available
const WRITE_TO_EARN_ENDPOINT = '/v1/writeToEarn/balance'; // Hypothetical endpoint for Write to Earn balance
const USDC_FLOOR = 0.1;
const ACCOUNT_HEALTH_CHECK_THRESHOLD = 4;

async function checkWriteToEarnBalance(userId: string): Promise<number> {
    try {
        const response = await axios.get(`${BINANCE_API_URL}${WRITE_TO_EARN_ENDPOINT}`, {
            params: { userId }
        });
        return response.data.balance;
    } catch (error) {
        console.error('Error fetching Write to Earn balance:', error);
        throw new Error('Failed to fetch balance');
    }
}

async function shouldContinueAutomation(userId: string, pastBalances: number[]): Promise<boolean> {
    const currentBalance = await checkWriteToEarnBalance(userId);
    const belowFloorCount = pastBalances.filter(balance => balance < USDC_FLOOR).length;

    if (currentBalance < USDC_FLOOR) {
        if (belowFloorCount >= ACCOUNT_HEALTH_CHECK_THRESHOLD) {
            console.warn('Account health warning: balance below floor for 4 consecutive weeks.');
            return false; // Signal to turn off automation
        }
    }
    
    return true; // Continue automation
}

// Example usage
(async () => {
    const userId = 'your_user_id_here'; // Replace with actual user ID
    const pastBalances = [0.05, 0.08, 0.09, 0.07]; // Example past balances for the last 4 weeks

    const continueAutomation = await shouldContinueAutomation(userId, pastBalances);
    if (!continueAutomation) {
        console.log('Consider investing more in content or turning off automation.');
    } else {
        console.log('Automation can continue.');
    }
})();