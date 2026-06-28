export function initializeGrid(gridSize,start,end){
        const grid = [];
        grid.length = gridSize;
        for(let i = 0 ; i < gridSize ; i++){
            grid[i] = []
            for (let j = 0 ; j <gridSize ;j++){
                if ((start[0] == i && start[1] ==j)||(end[0] == i && end[1] == j)){
                    grid[i][j] = {active:0 ,isWall:false,isVisited:false,endPoint:true}  ;
                }   
                else{
                    grid[i][j] = {active:0 ,isWall:false,isVisited:false,endPoint:false}  ;
                }
                
            }
        }
        return grid ;
}

export function bfs(r,c,visited,grid,end){
        let queue = [[r,c]];
        const visitedOrder = [];
        const parent =Array.from({length:grid.length},() => Array(grid.length).fill(null));
        visited.current[r][c] = true
        while(queue.length > 0){
            const cell = queue.shift();
            visitedOrder.push(cell);
            if (cell[0] === end[0] && cell[1] == end[1]){
                return {visitedOrder,parent} ;
            }
            const neighbors =[[cell[0],cell[1]+1],[cell[0]+1,cell[1]],[cell[0],cell[1]-1],[cell[0]-1,cell[1]]];
            for(const neighbor of neighbors){
                if (checkValidCell(neighbor[0],neighbor[1],grid,visited)){
                    visited.current[neighbor[0]][neighbor[1]] = true ;
                    parent[neighbor[0]][neighbor[1]] = cell ;
                    queue.push(neighbor);
                }
            } 
        }
        return {visitedOrder,parent};
}

export function dfs(r,c,visited,grid,end){
    let stack = [[r,c]];
    const visitedOrder = []; 
    const parent = Array.from({length : grid.length},() => Array(grid.length).fill(null));
    visited.current[r][c] = true ;
    while(stack.length > 0){
        const cell = stack.pop();
        visitedOrder.push(cell);
        if (cell[0] === end[0] && cell[1] == end[1]){
                return {visitedOrder,parent} ;
        }
        const neighbors =[[cell[0]-1,cell[1]],[cell[0],cell[1]-1],[cell[0]+1,cell[1]],[cell[0],cell[1]+1]];
        for(const neighbor of neighbors){
            if (checkValidCell(neighbor[0],neighbor[1],grid,visited)){
                    visited.current[neighbor[0]][neighbor[1]] = true ;
                    parent[neighbor[0]][neighbor[1]] = cell ;
                    stack.push(neighbor);
                }
        }
    }
    return {visitedOrder,parent};
}



export function checkValidCell(r,c,grid,visited){
        if (r < grid.length && c < grid.length && r >=0 && c >= 0&& visited.current[r][c] == false && grid[r][c].isWall ==false){
            return true ;
        }
        return false ;
}