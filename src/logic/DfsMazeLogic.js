
export function initializeWall(side){
    const visited = Array.from({length:side},()=>Array(side).fill(false));
    const visitedOrder = [] ;
    const [r,c] = [1,1];
    visited[r][c] = true ;
    dfs(r,c,visited,visitedOrder);
    return visitedOrder
}

function dfs(r,c,visited,visitedOrder){
    let validN = shuffle(validNeighbors([[r,c+2],[r+2,c],[r-2,c],[r,c-2]],visited));
    visitedOrder.push([r,c]);
    for(const neighbor of validN){
        if(!visited[neighbor[0]][neighbor[1]]){
            visited[neighbor[0]][neighbor[1]] = true ;
            visitedOrder.push(calcMiddleWall([r,c],neighbor));
            dfs(neighbor[0],neighbor[1],visited,visitedOrder);
        }
    }
}

function randomOddNumber(max){
    return Math.floor(Math.random()*(max/2))*2+1 ; 
}

function isValidCell(cell,visited){
    if (cell[0] < 1 || cell[1] < 1 || cell[0] >= visited.length-1 || cell[1] >= visited.length-1  || visited[cell[0]][cell[1]] === true){
        return false ; 
    }
    return true; 
}

function validNeighbors(neighbors,visited){
    let valid = [];
    for (const neighbor of neighbors){
        if (isValidCell(neighbor,visited)){
            valid.push(neighbor);
        }
    }
    return valid ;
}

function calcMiddleWall(a,b){
    let x = (a[0]+b[0])/2 ;
    let y = (a[1]+b[1])/2 ; 
    return [x,y];
}

function shuffle(array){
    let shuffled = [...array];
    for(let i = shuffled.length-1 ; i > 0 ; i--){
        let j = Math.floor(Math.random()*(i+1));
        [shuffled[i],shuffled[j]] = [shuffled[j],shuffled[i]];
    }
    return shuffled ;
}

