const Paginador = ({next,prev,page,setPage,totalPages}: {
    next: boolean,
    prev: boolean,
    page: number,
    setPage: (page: number) => void,
    totalPages: number
}) => {
    return(
        <div className="PaginadorContainer">
            {(page!=1) && <div className="firstpageContainer" onClick={()=>{setPage(1);}}><p>{"- 1"}</p></div>}
            {((page!=2) && totalPages>1) && <div className="secondpageContainer" onClick={()=>{setPage(2);}}><p>{"- 2"}</p></div>}
            {((page!=3) && totalPages>2) && <div className="thirdpageContainer" onClick={()=>{setPage(3);}}><p>{"- 3"}</p></div>}
            {prev && <div className="arrowContainer" onClick={()=>{setPage(page-1);}}><p>{"<"}</p></div>}
            <h1>{page}</h1>
            {next && <div className="arrowContainer" onClick={()=>{setPage(page+1);}}><p>{">"}</p></div>}
            {(page!=(totalPages-2)&& totalPages>3) && <div className="secondtolastpageContainer" onClick={()=>{setPage(totalPages-2);}}><p>{`- ${totalPages-2}`}</p></div>}
            {(page!=(totalPages-1)&& totalPages>3) && <div className="firsttolastpageContainer" onClick={()=>{setPage(totalPages-1);}}><p>{`- ${totalPages-1}`}</p></div>}
            {(page!=totalPages && totalPages>3) && <div className="lastpageContainer" onClick={()=>{setPage(totalPages);}}><p>{`- ${totalPages}`}</p></div>}
        </div>
    )
}


export default Paginador;