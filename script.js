function getAnswer() {

    let q = document.getElementById("question").value.toLowerCase();

    let answer = "Please study consistently and practice previous year questions.";

    if (q.includes("network")) {
        answer = "Revise OSI Model, TCP/IP, Routing and Switching concepts.";
    }
    else if (q.includes("operating system") || q.includes("os")) {
        answer = "Focus on CPU Scheduling, Deadlocks, Memory Management and Paging.";
    }
    else if (q.includes("algorithm")) {
        answer = "Practice Dynamic Programming, Greedy Algorithms, Trees and Graphs.";
    }
    else if (q.includes("database") || q.includes("dbms")) {
        answer = "Revise SQL Queries, Normalization, Transactions and Indexing.";
    }
    else if (q.includes("java")) {
        answer = "Focus on OOP concepts, Collections, Exception Handling and JDBC.";
    }
    else if (q.includes("placement")) {
        answer = "Prepare Aptitude, DSA, DBMS, OS and Computer Networks.";
    }

    document.getElementById("response").innerHTML = answer;
}