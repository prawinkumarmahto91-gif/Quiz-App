// Quiz Questions
const questions = [
{
    question: "Which data structure follows LIFO order?",
    answers: [
        { text: "Queue", correct: false },
        { text: "Stack", correct: true },
        { text: "Tree", correct: false },
        { text: "Graph", correct: false }
    ]
},
{
    question: "Which data structure follows FIFO order?",
    answers: [
        { text: "Stack", correct: false },
        { text: "Queue", correct: true },
        { text: "Tree", correct: false },
        { text: "Heap", correct: false }
    ]
},
{
    question: "What is the index of the first element in an array?",
    answers: [
        { text: "1", correct: false },
        { text: "0", correct: true },
        { text: "-1", correct: false },
        { text: "2", correct: false }
    ]
},
{
    question: "Which data structure stores elements in contiguous memory?",
    answers: [
        { text: "Linked List", correct: false },
        { text: "Array", correct: true },
        { text: "Tree", correct: false },
        { text: "Graph", correct: false }
    ]
},
{
    question: "Which operation adds an element to a stack?",
    answers: [
        { text: "Pop", correct: false },
        { text: "Push", correct: true },
        { text: "Insert", correct: false },
        { text: "Enqueue", correct: false }
    ]
},
{
    question: "Which operation removes an element from a stack?",
    answers: [
        { text: "Push", correct: false },
        { text: "Pop", correct: true },
        { text: "Delete", correct: false },
        { text: "Dequeue", correct: false }
    ]
},
{
    question: "Which operation inserts an element into a queue?",
    answers: [
        { text: "Push", correct: false },
        { text: "Pop", correct: false },
        { text: "Enqueue", correct: true },
        { text: "Delete", correct: false }
    ]
},
{
    question: "Which operation removes an element from a queue?",
    answers: [
        { text: "Push", correct: false },
        { text: "Enqueue", correct: false },
        { text: "Pop", correct: false },
        { text: "Dequeue", correct: true }
    ]
},
{
    question: "Which traversal visits Root, Left, Right?",
    answers: [
        { text: "Inorder", correct: false },
        { text: "Preorder", correct: true },
        { text: "Postorder", correct: false },
        { text: "Level Order", correct: false }
    ]
},
{
    question: "Which traversal visits Left, Root, Right?",
    answers: [
        { text: "Preorder", correct: false },
        { text: "Inorder", correct: true },
        { text: "Postorder", correct: false },
        { text: "Level Order", correct: false }
    ]
},
{
    question: "Which traversal visits Left, Right, Root?",
    answers: [
        { text: "Preorder", correct: false },
        { text: "Inorder", correct: false },
        { text: "Postorder", correct: true },
        { text: "Level Order", correct: false }
    ]
},
{
    question: "Which searching algorithm requires a sorted array?",
    answers: [
        { text: "Linear Search", correct: false },
        { text: "Binary Search", correct: true },
        { text: "DFS", correct: false },
        { text: "BFS", correct: false }
    ]
},
{
    question: "What is the time complexity of Linear Search?",
    answers: [
        { text: "O(1)", correct: false },
        { text: "O(log n)", correct: false },
        { text: "O(n)", correct: true },
        { text: "O(n²)", correct: false }
    ]
},
{
    question: "What is the time complexity of Binary Search?",
    answers: [
        { text: "O(n)", correct: false },
        { text: "O(log n)", correct: true },
        { text: "O(n²)", correct: false },
        { text: "O(1)", correct: false }
    ]
},
{
    question: "Which data structure is used for BFS?",
    answers: [
        { text: "Stack", correct: false },
        { text: "Queue", correct: true },
        { text: "Heap", correct: false },
        { text: "Array", correct: false }
    ]
},
{
    question: "Which data structure is used for DFS?",
    answers: [
        { text: "Queue", correct: false },
        { text: "Stack", correct: true },
        { text: "Heap", correct: false },
        { text: "Graph", correct: false }
    ]
},
{
    question: "Which sorting algorithm repeatedly swaps adjacent elements?",
    answers: [
        { text: "Merge Sort", correct: false },
        { text: "Quick Sort", correct: false },
        { text: "Bubble Sort", correct: true },
        { text: "Heap Sort", correct: false }
    ]
},
{
    question: "Which sorting algorithm divides the array into halves?",
    answers: [
        { text: "Bubble Sort", correct: false },
        { text: "Insertion Sort", correct: false },
        { text: "Merge Sort", correct: true },
        { text: "Selection Sort", correct: false }
    ]
},
{
    question: "Which data structure represents hierarchical data?",
    answers: [
        { text: "Array", correct: false },
        { text: "Stack", correct: false },
        { text: "Tree", correct: true },
        { text: "Queue", correct: false }
    ]
},
{
    question: "A graph consists of vertices and ____.",
    answers: [
        { text: "Nodes", correct: false },
        { text: "Edges", correct: true },
        { text: "Leaves", correct: false },
        { text: "Roots", correct: false }
    ]
},
{
    question: "Which sorting algorithm selects the minimum element repeatedly?",
    answers: [
        { text: "Bubble Sort", correct: false },
        { text: "Selection Sort", correct: true },
        { text: "Merge Sort", correct: false },
        { text: "Quick Sort", correct: false }
    ]
},
{
    question: "Which sorting algorithm inserts elements into their correct position?",
    answers: [
        { text: "Insertion Sort", correct: true },
        { text: "Heap Sort", correct: false },
        { text: "Merge Sort", correct: false },
        { text: "Quick Sort", correct: false }
    ]
},
{
    question: "What is the root node in a tree?",
    answers: [
        { text: "Last node", correct: false },
        { text: "Topmost node", correct: true },
        { text: "Leaf node", correct: false },
        { text: "Middle node", correct: false }
    ]
},
{
    question: "A node with no children is called?",
    answers: [
        { text: "Root", correct: false },
        { text: "Parent", correct: false },
        { text: "Leaf", correct: true },
        { text: "Sibling", correct: false }
    ]
},
{
    question: "Which traversal uses a queue internally?",
    answers: [
        { text: "DFS", correct: false },
        { text: "BFS", correct: true },
        { text: "Inorder", correct: false },
        { text: "Postorder", correct: false }
    ]
},
{
    question: "Which data structure is best for undo operations?",
    answers: [
        { text: "Queue", correct: false },
        { text: "Stack", correct: true },
        { text: "Tree", correct: false },
        { text: "Graph", correct: false }
    ]
},
{
    question: "What is the maximum number of children in a binary tree node?",
    answers: [
        { text: "1", correct: false },
        { text: "2", correct: true },
        { text: "3", correct: false },
        { text: "Unlimited", correct: false }
    ]
},
{
    question: "Which traversal gives sorted output in BST?",
    answers: [
        { text: "Preorder", correct: false },
        { text: "Inorder", correct: true },
        { text: "Postorder", correct: false },
        { text: "Level Order", correct: false }
    ]
},
{
    question: "What is the worst-case time complexity of Bubble Sort?",
    answers: [
        { text: "O(n)", correct: false },
        { text: "O(log n)", correct: false },
        { text: "O(n²)", correct: true },
        { text: "O(1)", correct: false }
    ]
},
{
    question: "Which structure uses nodes connected by pointers?",
    answers: [
        { text: "Array", correct: false },
        { text: "Linked List", correct: true },
        { text: "Stack", correct: false },
        { text: "Queue", correct: false }
    ]
},
{
    question: "Which linked list node points back to the first node?",
    answers: [
        { text: "Doubly Linked List", correct: false },
        { text: "Circular Linked List", correct: true },
        { text: "Singly Linked List", correct: false },
        { text: "BST", correct: false }
    ]
},
{
    question: "Which algorithm is commonly used for shortest path?",
    answers: [
        { text: "DFS", correct: false },
        { text: "Dijkstra", correct: true },
        { text: "Bubble Sort", correct: false },
        { text: "Binary Search", correct: false }
    ]
},
{
    question: "Which graph traversal can be implemented recursively?",
    answers: [
        { text: "DFS", correct: true },
        { text: "BFS", correct: false },
        { text: "Heap", correct: false },
        { text: "Queue", correct: false }
    ]
},
{
    question: "What is the first node of a linked list called?",
    answers: [
        { text: "Tail", correct: false },
        { text: "Head", correct: true },
        { text: "Root", correct: false },
        { text: "Leaf", correct: false }
    ]
},
{
    question: "What is the last node of a linked list commonly called?",
    answers: [
        { text: "Root", correct: false },
        { text: "Tail", correct: true },
        { text: "Head", correct: false },
        { text: "Leaf", correct: false }
    ]
},
{
    question: "Which tree is used for fast searching?",
    answers: [
        { text: "BST", correct: true },
        { text: "Graph", correct: false },
        { text: "Queue", correct: false },
        { text: "Stack", correct: false }
    ]
},
{
    question: "What is the best-case time complexity of Binary Search?",
    answers: [
        { text: "O(1)", correct: true },
        { text: "O(n)", correct: false },
        { text: "O(log n)", correct: false },
        { text: "O(n²)", correct: false }
    ]
},
{
    question: "Which structure is used in function calls?",
    answers: [
        { text: "Queue", correct: false },
        { text: "Stack", correct: true },
        { text: "Tree", correct: false },
        { text: "Heap", correct: false }
    ]
},
{
    question: "Which graph algorithm detects cycles using Union-Find?",
    answers: [
        { text: "Kruskal", correct: true },
        { text: "Bubble Sort", correct: false },
        { text: "DFS", correct: false },
        { text: "BFS", correct: false }
    ]
},
{
    question: "Which data structure stores key-value pairs?",
    answers: [
        { text: "Hash Table", correct: true },
        { text: "Stack", correct: false },
        { text: "Queue", correct: false },
        { text: "Array", correct: false }
    ]
},
{
    question: "What is the average time complexity of Binary Search?",
    answers: [
        { text: "O(n)", correct: false },
        { text: "O(log n)", correct: true },
        { text: "O(n log n)", correct: false },
        { text: "O(1)", correct: false }
    ]
},
{
    question: "Which data structure is used to implement a priority queue?",
    answers: [
        { text: "Stack", correct: false },
        { text: "Heap", correct: true },
        { text: "Linked List", correct: false },
        { text: "Queue", correct: false }
    ]
},
{
    question: "What is the height of a tree with only one node?",
    answers: [
        { text: "0", correct: true },
        { text: "1", correct: false },
        { text: "2", correct: false },
        { text: "-1", correct: false }
    ]
},
{
    question: "Which traversal is used to clone a tree?",
    answers: [
        { text: "Preorder", correct: true },
        { text: "Inorder", correct: false },
        { text: "Postorder", correct: false },
        { text: "Level Order", correct: false }
    ]
},
{
    question: "Which algorithm finds the Minimum Spanning Tree?",
    answers: [
        { text: "Dijkstra", correct: false },
        { text: "Kruskal", correct: true },
        { text: "Binary Search", correct: false },
        { text: "DFS", correct: false }
    ]
},
{
    question: "What is the worst-case time complexity of Quick Sort?",
    answers: [
        { text: "O(n²)", correct: true },
        { text: "O(log n)", correct: false },
        { text: "O(n)", correct: false },
        { text: "O(n log n)", correct: false }
    ]
},
{
    question: "Which sorting algorithm is stable?",
    answers: [
        { text: "Heap Sort", correct: false },
        { text: "Merge Sort", correct: true },
        { text: "Quick Sort", correct: false },
        { text: "Selection Sort", correct: false }
    ]
},
{
    question: "How many children can a node have in a binary heap?",
    answers: [
        { text: "1", correct: false },
        { text: "2", correct: true },
        { text: "3", correct: false },
        { text: "Unlimited", correct: false }
    ]
},
{
    question: "Which traversal uses recursion naturally?",
    answers: [
        { text: "DFS", correct: true },
        { text: "BFS", correct: false },
        { text: "Level Order", correct: false },
        { text: "Heapify", correct: false }
    ]
},
{
    question: "Which data structure is commonly used in BFS?",
    answers: [
        { text: "Queue", correct: true },
        { text: "Stack", correct: false },
        { text: "Heap", correct: false },
        { text: "HashMap", correct: false }
    ]
},
{
    question: "What is the average time complexity of searching in a Hash Table?",
    answers: [
        { text: "O(1)", correct: true },
        { text: "O(log n)", correct: false },
        { text: "O(n)", correct: false },
        { text: "O(n²)", correct: false }
    ]
},
{
    question: "Which technique is used in Merge Sort?",
    answers: [
        { text: "Greedy", correct: false },
        { text: "Divide and Conquer", correct: true },
        { text: "Backtracking", correct: false },
        { text: "Dynamic Programming", correct: false }
    ]
},
{
    question: "Which graph traversal guarantees the shortest path in an unweighted graph?",
    answers: [
        { text: "DFS", correct: false },
        { text: "BFS", correct: true },
        { text: "Dijkstra", correct: false },
        { text: "Prim", correct: false }
    ]
},
{
    question: "What is the time complexity of inserting into a BST on average?",
    answers: [
        { text: "O(log n)", correct: true },
        { text: "O(n)", correct: false },
        { text: "O(1)", correct: false },
        { text: "O(n²)", correct: false }
    ]
},
{
    question: "Which traversal is used to delete a tree?",
    answers: [
        { text: "Preorder", correct: false },
        { text: "Inorder", correct: false },
        { text: "Postorder", correct: true },
        { text: "Level Order", correct: false }
    ]
},
{
    question: "Which algorithm is used to detect cycles in a graph using colors?",
    answers: [
        { text: "DFS", correct: true },
        { text: "BFS", correct: false },
        { text: "Kruskal", correct: false },
        { text: "Prim", correct: false }
    ]
},
{
    question: "What is the time complexity of heap insertion?",
    answers: [
        { text: "O(log n)", correct: true },
        { text: "O(1)", correct: false },
        { text: "O(n)", correct: false },
        { text: "O(n log n)", correct: false }
    ]
},
{
    question: "Which technique is commonly used to solve 'Longest Substring Without Repeating Characters'?",
    answers: [
        { text: "Dynamic Programming", correct: false },
        { text: "Sliding Window", correct: true },
        { text: "Greedy", correct: false },
        { text: "Divide and Conquer", correct: false }
    ]
},
{
    question: "Which data structure is best for implementing LRU Cache?",
    answers: [
        { text: "Stack + Queue", correct: false },
        { text: "HashMap + Doubly Linked List", correct: true },
        { text: "Heap + Queue", correct: false },
        { text: "Array + Stack", correct: false }
    ]
},
{
    question: "Which algorithm finds shortest paths from a single source in a weighted graph?",
    answers: [
        { text: "Kruskal", correct: false },
        { text: "Prim", correct: false },
        { text: "Dijkstra", correct: true },
        { text: "DFS", correct: false }
    ]
},
{
    question: "Which traversal of a BST gives elements in sorted order?",
    answers: [
        { text: "Preorder", correct: false },
        { text: "Postorder", correct: false },
        { text: "Inorder", correct: true },
        { text: "Level Order", correct: false }
    ]
},
{
    question: "What is the worst-case time complexity of searching in a BST?",
    answers: [
        { text: "O(log n)", correct: false },
        { text: "O(n)", correct: true },
        { text: "O(1)", correct: false },
        { text: "O(n log n)", correct: false }
    ]
},
{
    question: "Which data structure is used in Topological Sorting?",
    answers: [
        { text: "Queue", correct: true },
        { text: "Stack", correct: false },
        { text: "Heap", correct: false },
        { text: "Trie", correct: false }
    ]
},
{
    question: "Which graph must be acyclic for Topological Sort to exist?",
    answers: [
        { text: "Undirected Graph", correct: false },
        { text: "Weighted Graph", correct: false },
        { text: "DAG", correct: true },
        { text: "Tree", correct: false }
    ]
},
{
    question: "What is the time complexity of BFS?",
    answers: [
        { text: "O(V + E)", correct: true },
        { text: "O(V²)", correct: false },
        { text: "O(E²)", correct: false },
        { text: "O(log V)", correct: false }
    ]
},
{
    question: "What is the time complexity of DFS?",
    answers: [
        { text: "O(V + E)", correct: true },
        { text: "O(V²)", correct: false },
        { text: "O(E²)", correct: false },
        { text: "O(log V)", correct: false }
    ]
},
{
    question: "Which data structure is used to efficiently store prefixes of words?",
    answers: [
        { text: "Heap", correct: false },
        { text: "Trie", correct: true },
        { text: "BST", correct: false },
        { text: "Graph", correct: false }
    ]
},
{
    question: "Which algorithm is used to find Strongly Connected Components?",
    answers: [
        { text: "Kosaraju", correct: true },
        { text: "Prim", correct: false },
        { text: "Dijkstra", correct: false },
        { text: "Bellman-Ford", correct: false }
    ]
},
{
    question: "Which technique is used in the Two Sum problem?",
    answers: [
        { text: "Hashing", correct: true },
        { text: "Greedy", correct: false },
        { text: "DP", correct: false },
        { text: "Heap", correct: false }
    ]
},
{
    question: "Which data structure is commonly used for expression evaluation?",
    answers: [
        { text: "Stack", correct: true },
        { text: "Queue", correct: false },
        { text: "Trie", correct: false },
        { text: "Graph", correct: false }
    ]
},
{
    question: "Which algorithm can handle negative edge weights?",
    answers: [
        { text: "Dijkstra", correct: false },
        { text: "Bellman-Ford", correct: true },
        { text: "Prim", correct: false },
        { text: "DFS", correct: false }
    ]
},
{
    question: "What is the space complexity of Merge Sort?",
    answers: [
        { text: "O(1)", correct: false },
        { text: "O(log n)", correct: false },
        { text: "O(n)", correct: true },
        { text: "O(n²)", correct: false }
    ]
},
{
    question: "Which heap property is true for a Max Heap?",
    answers: [
        { text: "Parent <= Children", correct: false },
        { text: "Parent >= Children", correct: true },
        { text: "Children are sorted", correct: false },
        { text: "Root is minimum", correct: false }
    ]
},
{
    question: "Which heap property is true for a Min Heap?",
    answers: [
        { text: "Parent >= Children", correct: false },
        { text: "Parent <= Children", correct: true },
        { text: "Root is maximum", correct: false },
        { text: "Children are sorted", correct: false }
    ]
},
{
    question: "Which technique is used in Kadane's Algorithm?",
    answers: [
        { text: "Greedy", correct: true },
        { text: "Backtracking", correct: false },
        { text: "Heap", correct: false },
        { text: "Trie", correct: false }
    ]
},
{
    question: "What is the time complexity of building a heap?",
    answers: [
        { text: "O(n)", correct: true },
        { text: "O(n log n)", correct: false },
        { text: "O(log n)", correct: false },
        { text: "O(n²)", correct: false }
    ]
},
{
    question: "Which technique is used in Binary Search on Answer?",
    answers: [
        { text: "Greedy + Binary Search", correct: true },
        { text: "DFS", correct: false },
        { text: "Trie", correct: false },
        { text: "Heap", correct: false }
    ]
},
{
    question: "Which tree is self-balancing?",
    answers: [
        { text: "AVL Tree", correct: true },
        { text: "Binary Tree", correct: false },
        { text: "Trie", correct: false },
        { text: "Heap", correct: false }
    ]
},
{
    question: "Which technique is commonly used in 'Container With Most Water'?",
    answers: [
        { text: "Sliding Window", correct: false },
        { text: "Two Pointers", correct: true },
        { text: "DFS", correct: false },
        { text: "Heap", correct: false }
    ]
},
{
    question: "Which traversal is used in level-order tree traversal?",
    answers: [
        { text: "Stack", correct: false },
        { text: "Queue", correct: true },
        { text: "Heap", correct: false },
        { text: "Trie", correct: false }
    ]
},
{
    question: "Which algorithm is used to find the shortest paths between all pairs of vertices?",
    answers: [
        { text: "Dijkstra", correct: false },
        { text: "Bellman-Ford", correct: false },
        { text: "Floyd-Warshall", correct: true },
        { text: "Prim", correct: false }
    ]
},
{
    question: "Which data structure supports range sum queries and point updates in O(log n)?",
    answers: [
        { text: "Queue", correct: false },
        { text: "Segment Tree", correct: true },
        { text: "Stack", correct: false },
        { text: "Trie", correct: false }
    ]
},
{
    question: "Which data structure is also known as a Binary Indexed Tree?",
    answers: [
        { text: "AVL Tree", correct: false },
        { text: "Fenwick Tree", correct: true },
        { text: "Red-Black Tree", correct: false },
        { text: "Segment Tree", correct: false }
    ]
},
{
    question: "Which algorithm is used for pattern matching in O(n + m)?",
    answers: [
        { text: "Bubble Sort", correct: false },
        { text: "KMP", correct: true },
        { text: "Selection Sort", correct: false },
        { text: "Heap Sort", correct: false }
    ]
},
{
    question: "What does KMP stand for?",
    answers: [
        { text: "Knuth-Morris-Pratt", correct: true },
        { text: "Knuth-Max-Pratt", correct: false },
        { text: "King-Morris-Pratt", correct: false },
        { text: "Kernel-Match-Pattern", correct: false }
    ]
},
{
    question: "Which algorithm uses hashing for string matching?",
    answers: [
        { text: "DFS", correct: false },
        { text: "Rabin-Karp", correct: true },
        { text: "Prim", correct: false },
        { text: "Kruskal", correct: false }
    ]
},
{
    question: "Which data structure is commonly used in Union-Find?",
    answers: [
        { text: "Disjoint Set Union", correct: true },
        { text: "Trie", correct: false },
        { text: "Heap", correct: false },
        { text: "Queue", correct: false }
    ]
},
{
    question: "Path Compression is an optimization used in?",
    answers: [
        { text: "Heap", correct: false },
        { text: "DSU", correct: true },
        { text: "BST", correct: false },
        { text: "Trie", correct: false }
    ]
},
{
    question: "Union by Rank is used with?",
    answers: [
        { text: "AVL Tree", correct: false },
        { text: "DSU", correct: true },
        { text: "Queue", correct: false },
        { text: "Stack", correct: false }
    ]
},
{
    question: "Which algorithm finds the Minimum Spanning Tree using edge sorting?",
    answers: [
        { text: "Prim", correct: false },
        { text: "Kruskal", correct: true },
        { text: "Dijkstra", correct: false },
        { text: "Bellman-Ford", correct: false }
    ]
},
{
    question: "Which technique is primarily used in Dynamic Programming?",
    answers: [
        { text: "Memoization", correct: true },
        { text: "Heapify", correct: false },
        { text: "Hashing", correct: false },
        { text: "Traversal", correct: false }
    ]
},
{
    question: "What is the time complexity of Matrix Chain Multiplication using DP?",
    answers: [
        { text: "O(n²)", correct: false },
        { text: "O(n³)", correct: true },
        { text: "O(log n)", correct: false },
        { text: "O(n)", correct: false }
    ]
},
{
    question: "Which DP problem is solved using the recurrence dp[i]=max(dp[i-1], dp[i-2]+arr[i])?",
    answers: [
        { text: "Knapsack", correct: false },
        { text: "House Robber", correct: true },
        { text: "LCS", correct: false },
        { text: "Edit Distance", correct: false }
    ]
},
{
    question: "Which algorithm is used to find the Longest Common Subsequence?",
    answers: [
        { text: "Greedy", correct: false },
        { text: "Dynamic Programming", correct: true },
        { text: "DFS", correct: false },
        { text: "Heap", correct: false }
    ]
},
{
    question: "What is the time complexity of the standard LCS algorithm?",
    answers: [
        { text: "O(n+m)", correct: false },
        { text: "O(n²)", correct: true },
        { text: "O(log n)", correct: false },
        { text: "O(n³)", correct: false }
    ]
},
{
    question: "Which graph algorithm can detect negative weight cycles?",
    answers: [
        { text: "DFS", correct: false },
        { text: "Bellman-Ford", correct: true },
        { text: "Prim", correct: false },
        { text: "Kruskal", correct: false }
    ]
},
{
    question: "Which advanced tree supports efficient range queries and updates?",
    answers: [
        { text: "Trie", correct: false },
        { text: "Segment Tree", correct: true },
        { text: "BST", correct: false },
        { text: "Heap", correct: false }
    ]
},
{
    question: "Which algorithm is used in maximum flow problems?",
    answers: [
        { text: "Ford-Fulkerson", correct: true },
        { text: "Kruskal", correct: false },
        { text: "Prim", correct: false },
        { text: "Dijkstra", correct: false }
    ]
},
{
    question: "Which data structure is commonly used to implement autocomplete systems?",
    answers: [
        { text: "Heap", correct: false },
        { text: "Trie", correct: true },
        { text: "Queue", correct: false },
        { text: "Graph", correct: false }
    ]
},
{
    question: "Which algorithm finds Strongly Connected Components in O(V+E)?",
    answers: [
        { text: "Kosaraju", correct: true },
        { text: "Bellman-Ford", correct: false },
        { text: "Dijkstra", correct: false },
        { text: "Floyd-Warshall", correct: false }
    ]
}
];

// Get HTML elements
const questionElement = document.getElementById("question");
const answerButton = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");

// Variables
let currentQuestionIndex = 0;
let score = 0;

// Start Quiz
function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    nextButton.innerHTML = "Next";
    showQuestion();
}

// Show Question
function showQuestion() {

    // Clear previous question
    resetState();

    let currentQuestion = questions[currentQuestionIndex];
    let questionNo = currentQuestionIndex + 1;

    // Display question number and text
    questionElement.innerHTML =
        questionNo + ". " + currentQuestion.question;

    // Create buttons dynamically
    currentQuestion.answers.forEach(answer => {

        const button = document.createElement("button");

        button.innerHTML = answer.text;
        button.classList.add("btn");

        answerButton.appendChild(button);

        // Store correct answer in dataset
        if (answer.correct) {
            button.dataset.correct = "true";
        }

        // Add click event
        button.addEventListener("click", selectAnswer);
    });
}

// Remove old buttons
function resetState() {

    nextButton.style.display = "none";

    while (answerButton.firstChild) {
        answerButton.removeChild(answerButton.firstChild);
    }
}

// When user selects an answer
function selectAnswer(e) {

    const selectedBtn = e.target;
    const isCorrect = selectedBtn.dataset.correct === "true";

    // Correct Answer
    if (isCorrect) {
        selectedBtn.classList.add("correct");
        score++;
    }
    // Wrong Answer
    else {
        selectedBtn.classList.add("incorrect");
    }

    // Show correct answer and disable all buttons
    Array.from(answerButton.children).forEach(button => {

        if (button.dataset.correct === "true") {
            button.classList.add("correct");
        }

        button.disabled = true;
    });

    nextButton.style.display = "block";
}

// Show final score
function showScore() {

    resetState();

    questionElement.innerHTML =
        `You scored ${score} out of ${questions.length}!`;

    nextButton.innerHTML = "Play Again";
    nextButton.style.display = "block";
}

// Move to next question
function handleNextButton() {

    currentQuestionIndex++;

    if (currentQuestionIndex < questions.length) {
        showQuestion();
    } else {
        showScore();
    }
}

// Next button event
nextButton.addEventListener("click", () => {

    // If quiz is still running
    if (currentQuestionIndex < questions.length &&
        nextButton.innerHTML === "Next") {

        handleNextButton();
    }
    // Restart quiz
    else {
        startQuiz();
    }
});

// Start application
startQuiz();