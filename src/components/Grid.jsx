import { useEffect, useRef, useState } from "react";
import { initializeGrid,bfs,dfs } from "../logic/logic";
import { initializeWall } from "../logic/DfsMazeLogic";

 

function Grid(){
    
    const [GRID_SIZE,setGridSize] = useState(41);
    const [wall,setWall] = useState(false);
    const visited = useRef(Array.from({length:GRID_SIZE},() => Array(GRID_SIZE).fill(false)));
    const [showPath,setPath] = useState(false);
    const timeouts = useRef([]);
    const mazeTimeouts = useRef([]);
    const [isBfs,setBfs] = useState(true);
    const START = [1,1]//[1,1];
    const END = [GRID_SIZE-2,GRID_SIZE-2] //[29,29] ;
    const [grid,setGrid] = useState(initializeGrid(GRID_SIZE,START,END));
    const [speed,setSpeed] = useState(GRID_SIZE);

    useEffect(()=>{
        setGrid(initializeGrid(GRID_SIZE,START,END))
    },[GRID_SIZE])
    
    
    function handleWall(){
        setWall(prevWall => !prevWall);
    }

    function handleCell(i,j){
        
        setGrid(prevGrid => {
            return prevGrid.map((row,r)=>{
                if(r !==i ){
                    return row ;
                }else{  
                    return row.map((cell,c) => {
                        if(c === j){
                            if (wall){
                                if(cell.isWall){
                                    return {...cell,active:0,isWall:false};
                                }
                                return {...cell,active:1,isWall:true};
                            }else{
                                return {...cell,isVisited:true,active:(cell.active===1 && !cell.isWall) ? 0:1};
                            }
                        }
                        else{
                            return cell ;
                        }
                    })
                }
                
            })
        })
    }

    function clearGrid(){
        setGrid(prevGrid =>(prevGrid.map((row,r)=>
            row.map((cell,c)=>(
                cell.isVisited ? {...cell,active:0,isVisited:false} :cell
            ))
        )))
    }

    function traverse(){
        visited.current = Array.from({length:GRID_SIZE},() => Array(GRID_SIZE).fill(false))
        timeouts.current.forEach((id) => clearTimeout(id));
        timeouts.current = [];
        clearGrid()
        if (isBfs){
            animate(bfs(START[0],START[1],visited,grid,END));
        }else{
            animate(dfs(START[0],START[1],visited,grid,END));
        }
        
    }

    function generateBlockWall(){
        const grid = [];
        grid.length = GRID_SIZE ;
        for(let i = 0 ; i < GRID_SIZE ; i++){
            grid[i] = []
            for (let j = 0 ; j <GRID_SIZE ;j++){
                if ((START[0] == i && START[1] ==j)||(END[0] == i && END[1] == j)){
                    grid[i][j] = {active:1 ,isWall:true,isVisited:false,endPoint:true}  ;
                }   
                else{
                    grid[i][j] = {active:1 ,isWall:true,isVisited:false,endPoint:false}  ;
                }
            }
        }
        return grid ;
    }

    function handleWall(r,c){
        setGrid(prevGrid => {
            return prevGrid.map((row,i) => i!== r ? row : row.map((col,j)=> j!==c ? col : {...col,isWall:false,active:0}))
        })
    }

    function clearGridWall(){
        mazeTimeouts.current.forEach((id) => clearTimeout(id));
        mazeTimeouts.current = [];
    }

    function animateWall(){
        clearGridWall();
        setGrid(generateBlockWall())
        const wallSeq = initializeWall(GRID_SIZE);
        wallSeq.forEach(([r,c],i) =>{
            let id = setTimeout(()=>{
                handleWall(r,c);
            },i*speed);
            mazeTimeouts.current.push(id);
        })
    }


    function visitCell(i,j){
        setGrid(prevGrid =>(prevGrid.map((row,r)=>
            r !== i ? row : row.map((cell,c)=>(
                c !== j ? cell:{...cell,active:1,isVisited:true}
            ))
        )))
    }


    function animate({visitedOrder,parent}){
        if(showPath){
            let path = getPath(parent);
            console.log(path)
            path.forEach(([r,c],i) => {
                let id = setTimeout(()=>{
                    visitCell(r,c);
                },i*speed);
                timeouts.current.push(id);
            });
        }else{
            visitedOrder.forEach(([r,c],i) => {
                let id=setTimeout(()=>{
                    visitCell(r,c);
                },i*speed);
                timeouts.current.push(id);
            });
        }
        console.log(visitedOrder);
    }
    

    function getPath(parent){
        let path = [];
        let current = END;
        while(current !== null){
            path.push(current) ;
            current = parent[current[0]][current[1]];
        }
        path.reverse();
        return path ; 
    }

    return (
        <div className="flex flex-col justify-center items-center min-h-screen gap-4 ">
            <div className="flex flex-col justify-center items-center gap-5">
                <div className="flex gap-2">
                    <button onClick={handleWall} className="bg-amber-400 button">{wall ? "path" : "wall"}</button>
                    <button onClick={traverse} className="bg-red-400 button">start</button>
                </div>
                <div className="flex gap-2">
                    <select className="bg-blue-400 text-white font-medium rounded-lg "
                        value={showPath ? "path":"traverse"}
                        onChange={(e) => setPath(e.target.value === "path")}>
                        <option value="traverse" >show traversing</option>
                        <option value="path">show path</option>
                    </select>
                    <select className="bg-green-400 text-white font-medium rounded-lg"
                        value={isBfs ? "bfs" : "dfs"}
                        onChange={(e) => setBfs(e.target.value === "bfs")}>
                        <option value="bfs">bfs</option>
                        <option value="dfs">dfs</option>
                    </select>
                    <button onClick={animateWall} className="bg-gray-600 button">Create Maze</button>
                </div>
                <div className="flex justify-center items-center gap-2">
                    <span className="font-bold mx-4">size</span>
                    <span className="">10</span>
                    <input  type="range"
                            min={11}
                            max={101}
                            step={2}
                            value={GRID_SIZE}
                            onChange={(e) => setGridSize(Number(e.target.value))}
                            className="w-50">
                    </input>
                    <span className="">100</span>
                    
                </div>
                <div className="flex justify-center items-center gap-2">
                    <span className="font-bold">Speed</span>
                    <span className="">10</span>
                    <input  type="range"
                            min={10}
                            max={100}
                            step={2}
                            value={speed}
                            onChange={(e) => setSpeed(Number(e.target.value))}
                            className="w-50">
                    </input>
                    <span className="">100</span>
                </div>
            </div>
            <div className="flex flex-col  justify-center items-center ">
                {grid.map((row,i) =>(
                <div key={i} className="grid grid-cols-31 " style={{
                    gridTemplateColumns:`repeat(${GRID_SIZE},auto)`
                }}>
                    {row.map((cell,j) => 
                    <div className={cell.endPoint===true ? "w-2 h-2 bg-green-600 cursor-pointer":cell.active ===0 ? `w-2 h-2 bg-amber-300 cursor-pointer` : `w-2 h-2 ${cell.isWall ? "bg-black" : "bg-red-600" } cursor-pointer`} key={j} onClick={() =>handleCell(i,j)}>

                    </div>)}
                </div>))}
            </div>
        </div>
    )
    
    


}

export default Grid ;