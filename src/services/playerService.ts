// Represents a player with varous properties
export interface player {
    id: number;
    name: string;
    wins: number;
    losses: number;
    totalScore: number;
}

// Represents an health s player with varous properties
export interface healthStatus {
       status: string;
       uptime: number;
       timestamp: string;
       version: string;
}

const healthInfo: healthStatus = {
       status: "OK",
       uptime: process.uptime(),
       timestamp: new Date().toISOString(),
       version: "1.0.0"
}

const playerList: player[] = [
       {
        id: 1,
        name: "ShadowStrike",
        wins: 15,
        losses: 5,
        totalScore: 28500
       },
       {
        id: 2,
        name: "NoobMaster",
        wins: 3,
        losses: 12,
        totalScore: 4200
       },
       {
        id: 3,
        name: "ProGamer99",
        wins: 0,
        losses: 0,
        totalScore: 0
       }
];

// Returns the current API health status
export const healthChecks = (): healthStatus => {
       return healthInfo;
};

// Returns all the players in the list
export const allPlayersWithACount = (): player[] => {
       return playerList;
};

// Returns a single player by player ID
export const singlePlayerById = (id: number): player | undefined => {
       let result: player | undefined;
       
       for(let i = 0; i < playerList.length; i++){
              if(playerList[i].id === id){
                     result = playerList[i];
              }
       }
       
       return result;
};

// Returns the calculated rating for a player by ID
export const calculateRating = (id: number): number => {
       let rating: number = 0;
       let totalGames: number = 0;

       for(let i = 0; i < playerList.length; i++){
              if(playerList[i].id === id){
                     totalGames = playerList[i].wins + playerList[i].losses;
                     if(totalGames !== 0){
                            rating = (playerList[i].wins / totalGames) * 100 
                            + (playerList[i].totalScore / totalGames);
                     }
                     break;
              }
       }
       return Number(rating.toFixed(2));
};
