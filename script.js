// =======================================
// Dijkstra Algorithm Visualizer
// =======================================


// Run Dijkstra

function runDijkstra() {


    let vertices = Number(
        document.getElementById("vertices").value
    );


    let edgeInput =
        document.getElementById("edges").value.trim();


    let source =
        Number(document.getElementById("source").value);



    let graph = createGraph(vertices, edgeInput);



    let result =
        dijkstra(graph, source);



    displayResult(result);

}




// Create Graph

function createGraph(vertices, edges){


    let graph = [];


    for(let i=0;i<vertices;i++){

        graph[i]=[];

    }



    let lines = edges.split("\n");



    lines.forEach(line=>{


        let values =
        line.trim().split(" ");



        if(values.length===3){


            let u = Number(values[0]);
            let v = Number(values[1]);
            let w = Number(values[2]);



            graph[u].push({
                node:v,
                weight:w
            });



            graph[v].push({
                node:u,
                weight:w
            });


        }


    });



    return graph;

}





// Dijkstra Algorithm


function dijkstra(graph, source){


    let n = graph.length;


    let distance =
    Array(n).fill(Infinity);


    let visited =
    Array(n).fill(false);



    let parent =
    Array(n).fill(-1);



    distance[source]=0;



    let steps =
    document.getElementById("steps");


    steps.innerHTML="";





    for(let count=0;count<n-1;count++){



        let u =
        minimumDistance(
            distance,
            visited
        );



        if(u===-1)
            break;



        visited[u]=true;



        steps.innerHTML +=
        `
        <p>
        🟢 Selected Vertex:
        <b>${u}</b>
        <br>
        Updating neighbours...
        </p>
        `;



        highlightNode(u);



        for(let edge of graph[u]){


            let v=edge.node;



            if(
                !visited[v] &&
                distance[u]+edge.weight < distance[v]
            ){


                distance[v] =
                distance[u]+edge.weight;



                parent[v]=u;



                steps.innerHTML +=
                `
                <p>
                Distance updated:
                ${u} → ${v}
                = ${distance[v]}
                </p>
                `;



            }


        }


    }




    let paths=[];


    for(let i=0;i<n;i++){


        paths[i]=getPath(
            parent,
            i
        );


    }




    return {

        distance,
        paths

    };


}






// Find minimum distance vertex


function minimumDistance(distance,visited){


    let min=Infinity;

    let index=-1;



    for(let i=0;i<distance.length;i++){


        if(
            !visited[i] &&
            distance[i]<min
        ){

            min=distance[i];

            index=i;

        }


    }


    return index;

}






// Generate Path


function getPath(parent,node){


    let path=[];


    while(node!==-1){


        path.unshift(node);


        node=parent[node];


    }


    return path.join(" → ");

}







// Display Result Table


function displayResult(result){



    let table =
    document.getElementById("result");


    table.innerHTML="";



    for(let i=0;i<result.distance.length;i++){


        table.innerHTML +=
        `

        <tr>

        <td>${i}</td>

        <td>${result.distance[i]}</td>

        <td class="path">
        ${result.paths[i]}
        </td>


        </tr>

        `;


    }



}





// Highlight Nodes


function highlightNode(node){



    let element =
    document.getElementById(
        "node"+node
    );



    if(element){


        element.classList.add(
            "active"
        );



        setTimeout(()=>{


            element.classList.remove(
                "active"
            );


        },1000);


    }



}






// Reset


function clearGraph(){


    document.getElementById("steps")
    .innerHTML=
    "Waiting to start Dijkstra...";


    document.getElementById("result")
    .innerHTML=
    `
    <tr>
    <td colspan="3">
    Run algorithm to see result
    </td>
    </tr>
    `;



    document.querySelectorAll(".node")
    .forEach(node=>{


        node.classList.remove(
            "active"
        );


    });



}