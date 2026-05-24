import { Question } from '../models/question.model';

export const QUIZ_POOL: Question[] = [

{
question: 'What is the time complexity of binary search?',
options: ['O(n)', 'O(log n)', 'O(n log n)', 'O(1)'],
answer: 'O(log n)'
},
{
question: 'Which data structure uses FIFO?',
options: ['Stack', 'Queue', 'Tree', 'Graph'],
answer: 'Queue'
},
{
question: 'Which data structure uses LIFO?',
options: ['Queue', 'Stack', 'Tree', 'Heap'],
answer: 'Stack'
},
{
question: 'What is the worst case of quick sort?',
options: ['O(n)', 'O(n log n)', 'O(n²)', 'O(log n)'],
answer: 'O(n²)'
},
{
question: 'Which algorithm uses recursion?',
options: ['Binary Search', 'Merge Sort', 'Linear Search', 'Hashing'],
answer: 'Merge Sort'
},

// ANGULAR
{
question: 'Which language is used in Angular?',
options: ['Java', 'TypeScript', 'Python', 'C++'],
answer: 'TypeScript'
},
{
question: 'Angular is maintained by?',
options: ['Facebook', 'Google', 'Microsoft', 'Amazon'],
answer: 'Google'
},
{
question: 'What is a component in Angular?',
options: ['UI block', 'Database', 'Server', 'API'],
answer: 'UI block'
},
{
question: 'What is data binding?',
options: ['Data storage', 'Sync UI & data', 'API call', 'Routing'],
answer: 'Sync UI & data'
},
{
question: 'Which directive is used for loops?',
options: ['*ngIf', '*ngFor', '*ngSwitch', '*ngLoop'],
answer: '*ngFor'
},

// REACT
{
question: 'React uses which DOM?',
options: ['Real DOM', 'Virtual DOM', 'Shadow DOM', 'None'],
answer: 'Virtual DOM'
},
{
question: 'Which hook manages state?',
options: ['useEffect', 'useState', 'useRef', 'useMemo'],
answer: 'useState'
},

// DB
{
question: 'What is a primary key?',
options: ['Unique identifier', 'Foreign key', 'Index', 'Table'],
answer: 'Unique identifier'
},
{
question: 'Which is NoSQL?',
options: ['MySQL', 'MongoDB', 'Oracle', 'PostgreSQL'],
answer: 'MongoDB'
},
{
question: 'SQL command to retrieve data?',
options: ['GET', 'SELECT', 'FETCH', 'READ'],
answer: 'SELECT'
},

// OOP
{
question: 'Which is not OOP?',
options: ['Encapsulation', 'Inheritance', 'Compilation', 'Polymorphism'],
answer: 'Compilation'
},
{
question: 'Polymorphism means?',
options: ['Many forms', 'One form', 'No form', 'Static'],
answer: 'Many forms'
},

// OS
{
question: 'Process is?',
options: ['Program in execution', 'File', 'Thread', 'CPU'],
answer: 'Program in execution'
},
{
question: 'Round Robin is?',
options: ['Non-preemptive', 'Preemptive', 'Deadlock', 'Memory'],
answer: 'Preemptive'
},

// NETWORK
{
question: 'HTTP stands for?',
options: ['Hyper Text Transfer Protocol', 'High Transfer', 'Hyper Tool', 'None'],
answer: 'Hyper Text Transfer Protocol'
},
{
question: 'Secure protocol?',
options: ['HTTP', 'HTTPS', 'FTP', 'TCP'],
answer: 'HTTPS'
},

{
question: 'What is recursion?',
options: ['Loop', 'Function calling itself', 'Condition', 'Array'],
answer: 'Function calling itself'
},
{
question: 'What is stack overflow?',
options: ['Memory full', 'Too many recursive calls', 'Disk full', 'CPU high'],
answer: 'Too many recursive calls'
},
{
question: 'What is a queue?',
options: ['FIFO structure', 'LIFO structure', 'Tree', 'Graph'],
answer: 'FIFO structure'
},
{
question: 'What is hashing?',
options: ['Sorting', 'Searching', 'Mapping data to index', 'Loop'],
answer: 'Mapping data to index'
},

// ================= 101–200 =================

{
question: 'What is the time complexity of linear search?',
options: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'],
answer: 'O(n)'
},
{
question: 'Which sorting algorithm is stable?',
options: ['Quick Sort', 'Merge Sort', 'Heap Sort', 'Selection Sort'],
answer: 'Merge Sort'
},
{
question: 'Which data structure is used in recursion?',
options: ['Queue', 'Stack', 'Heap', 'Tree'],
answer: 'Stack'
},
{
question: 'Which traversal uses queue?',
options: ['DFS', 'BFS', 'Inorder', 'Preorder'],
answer: 'BFS'
},
{
question: 'Binary tree maximum children?',
options: ['1', '2', '3', '4'],
answer: '2'
},

// JAVASCRIPT
{
question: 'What is NaN in JavaScript?',
options: ['Not a Number', 'Null value', 'Undefined', 'Error'],
answer: 'Not a Number'
},
{
question: 'Which keyword declares constant?',
options: ['var', 'let', 'const', 'static'],
answer: 'const'
},
{
question: 'What is closure?',
options: ['Function with scope access', 'Loop', 'Condition', 'Array'],
answer: 'Function with scope access'
},
{
question: 'Which is falsy?',
options: ['1', '0', '"text"', '[]'],
answer: '0'
},
{
question: 'Which method converts JSON to object?',
options: ['JSON.parse()', 'JSON.stringify()', 'toJSON()', 'parseJSON()'],
answer: 'JSON.parse()'
},

// TYPESCRIPT
{
question: 'TypeScript is superset of?',
options: ['Java', 'Python', 'JavaScript', 'C++'],
answer: 'JavaScript'
},
{
question: 'Which keyword defines interface?',
options: ['class', 'type', 'interface', 'define'],
answer: 'interface'
},
{
question: 'What is enum?',
options: ['Array', 'Object', 'Named constants', 'Loop'],
answer: 'Named constants'
},

// ANGULAR
{
question: 'What is ngIf used for?',
options: ['Loop', 'Condition', 'Event', 'API'],
answer: 'Condition'
},
{
question: 'Which is Angular CLI command?',
options: ['ng new', 'npm start', 'node app', 'ng run'],
answer: 'ng new'
},
{
question: 'Service in Angular is used for?',
options: ['UI', 'Data sharing', 'Routing', 'Styling'],
answer: 'Data sharing'
},

// REACT
{
question: 'Props are?',
options: ['Mutable', 'Immutable', 'Functions', 'Hooks'],
answer: 'Immutable'
},
{
question: 'Which hook runs after render?',
options: ['useState', 'useEffect', 'useRef', 'useMemo'],
answer: 'useEffect'
},

// DATABASE
{
question: 'Foreign key is?',
options: ['Unique key', 'Reference key', 'Primary key', 'Index'],
answer: 'Reference key'
},
{
question: 'Which join returns all rows?',
options: ['INNER', 'LEFT', 'RIGHT', 'FULL'],
answer: 'FULL'
},
{
question: 'ACID property C stands for?',
options: ['Consistency', 'Control', 'Check', 'Commit'],
answer: 'Consistency'
},

// OS
{
question: 'Thread is?',
options: ['Lightweight process', 'Heavy process', 'Program', 'CPU'],
answer: 'Lightweight process'
},
{
question: 'Deadlock occurs when?',
options: ['CPU busy', 'Circular wait', 'Memory full', 'Fast process'],
answer: 'Circular wait'
},

// NETWORK
{
question: 'IP stands for?',
options: ['Internet Protocol', 'Internal Process', 'Input Port', 'None'],
answer: 'Internet Protocol'
},
{
question: 'Port number of HTTP?',
options: ['21', '22', '80', '443'],
answer: '80'
},

// DSA ADVANCED
{
question: 'Heap is?',
options: ['Tree', 'Graph', 'Array', 'Queue'],
answer: 'Tree'
},
{
question: 'AVL tree is?',
options: ['Balanced tree', 'Unbalanced', 'Graph', 'List'],
answer: 'Balanced tree'
},
{
question: 'DFS uses?',
options: ['Queue', 'Stack', 'Heap', 'Array'],
answer: 'Stack'
},

// PYTHON
{
question: 'Which keyword defines function?',
options: ['func', 'define', 'def', 'function'],
answer: 'def'
},
{
question: 'Python is?',
options: ['Compiled', 'Interpreted', 'Hybrid', 'None'],
answer: 'Interpreted'
},

// C / C++
{
question: 'Pointer stores?',
options: ['Value', 'Address', 'Index', 'Key'],
answer: 'Address'
},
{
question: 'sizeof returns?',
options: ['Value', 'Size', 'Address', 'Index'],
answer: 'Size'
},

// JAVA
{
question: 'JVM stands for?',
options: ['Java Virtual Machine', 'Java Value Model', 'Just VM', 'None'],
answer: 'Java Virtual Machine'
},
{
question: 'Which is not primitive?',
options: ['int', 'float', 'String', 'char'],
answer: 'String'
},

// SYSTEM DESIGN
{
question: 'Load balancing is?',
options: ['Traffic distribution', 'Database', 'API', 'Memory'],
answer: 'Traffic distribution'
},
{
question: 'Caching improves?',
options: ['Speed', 'Memory', 'Security', 'CPU'],
answer: 'Speed'
},

// ================= 201–300 =================

{
question: 'What is the average time complexity of quick sort?',
options: ['O(n)', 'O(n log n)', 'O(n²)', 'O(log n)'],
answer: 'O(n log n)'
},
{
question: 'Which data structure is best for LRU cache?',
options: ['Stack', 'Queue', 'HashMap + Doubly Linked List', 'Tree'],
answer: 'HashMap + Doubly Linked List'
},
{
question: 'What is a graph?',
options: ['Linear structure', 'Tree structure', 'Collection of nodes and edges', 'Array'],
answer: 'Collection of nodes and edges'
},
{
question: 'Which algorithm finds shortest path?',
options: ['DFS', 'BFS', 'Dijkstra', 'Merge Sort'],
answer: 'Dijkstra'
},
{
question: 'Which traversal gives sorted output in BST?',
options: ['Preorder', 'Postorder', 'Inorder', 'Level order'],
answer: 'Inorder'
},

// JAVASCRIPT ADVANCED
{
question: 'What is event delegation?',
options: ['Multiple events', 'Single handler for parent', 'Looping events', 'None'],
answer: 'Single handler for parent'
},
{
question: 'Which method adds element at end?',
options: ['push()', 'pop()', 'shift()', 'unshift()'],
answer: 'push()'
},
{
question: 'Which method removes first element?',
options: ['pop()', 'shift()', 'splice()', 'slice()'],
answer: 'shift()'
},
{
question: 'What is promise state initially?',
options: ['Resolved', 'Rejected', 'Pending', 'Done'],
answer: 'Pending'
},
{
question: 'Which is synchronous?',
options: ['setTimeout', 'fetch', 'console.log', 'Promise'],
answer: 'console.log'
},

// TYPESCRIPT
{
question: 'Which is strict typing?',
options: ['Dynamic', 'Static', 'Loose', 'None'],
answer: 'Static'
},
{
question: 'Which keyword for readonly?',
options: ['const', 'readonly', 'final', 'static'],
answer: 'readonly'
},

// ANGULAR ADVANCED
{
question: 'What is trackBy in ngFor?',
options: ['Track changes', 'Optimize rendering', 'Loop control', 'Filter'],
answer: 'Optimize rendering'
},
{
question: 'What is ViewChild?',
options: ['Access DOM', 'API', 'Service', 'Routing'],
answer: 'Access DOM'
},
{
question: 'What is Angular guard?',
options: ['Security', 'Routing control', 'UI', 'Service'],
answer: 'Routing control'
},

// REACT ADVANCED
{
question: 'What is key in React?',
options: ['ID for elements', 'Function', 'Hook', 'Event'],
answer: 'ID for elements'
},
{
question: 'What is reconciliation?',
options: ['DOM update process', 'API call', 'State', 'Loop'],
answer: 'DOM update process'
},

// DATABASE ADVANCED
{
question: 'Which join returns matching rows?',
options: ['LEFT', 'RIGHT', 'INNER', 'FULL'],
answer: 'INNER'
},
{
question: 'What is normalization?',
options: ['Data duplication', 'Data organization', 'Indexing', 'Join'],
answer: 'Data organization'
},
{
question: 'What is index?',
options: ['Table', 'Speed optimization', 'Key', 'Join'],
answer: 'Speed optimization'
},

// OS ADVANCED
{
question: 'Which is non-preemptive?',
options: ['Round Robin', 'FCFS', 'SJF preemptive', 'Priority'],
answer: 'FCFS'
},
{
question: 'What is paging?',
options: ['Memory division', 'CPU scheduling', 'Disk', 'Thread'],
answer: 'Memory division'
},

// NETWORKING ADVANCED
{
question: 'Which layer handles routing?',
options: ['Transport', 'Network', 'Application', 'Physical'],
answer: 'Network'
},
{
question: 'TCP is?',
options: ['Connectionless', 'Connection-oriented', 'Fast', 'None'],
answer: 'Connection-oriented'
},

// PYTHON ADVANCED
{
question: 'Which is mutable?',
options: ['tuple', 'list', 'string', 'int'],
answer: 'list'
},
{
question: 'Which is immutable?',
options: ['list', 'dict', 'set', 'tuple'],
answer: 'tuple'
},

// C / C++
{
question: 'Dangling pointer is?',
options: ['Null', 'Freed memory pointer', 'Array', 'Function'],
answer: 'Freed memory pointer'
},
{
question: 'Memory leak occurs when?',
options: ['Free memory', 'No free', 'Stack full', 'CPU high'],
answer: 'No free'
},

// JAVA ADVANCED
{
question: 'Which is runtime polymorphism?',
options: ['Overloading', 'Overriding', 'Encapsulation', 'Abstraction'],
answer: 'Overriding'
},
{
question: 'Exception handling keyword?',
options: ['try-catch', 'if-else', 'loop', 'switch'],
answer: 'try-catch'
},

// SYSTEM DESIGN ADVANCED
{
question: 'Horizontal scaling means?',
options: ['Add servers', 'Add RAM', 'Add CPU', 'None'],
answer: 'Add servers'
},
{
question: 'Vertical scaling means?',
options: ['Add servers', 'Upgrade machine', 'Add users', 'None'],
answer: 'Upgrade machine'
},

// MIXED CONCEPTS
{
question: 'Big-O measures?',
options: ['Time complexity', 'Memory', 'Speed', 'CPU'],
answer: 'Time complexity'
},
{
question: 'Which is linear data structure?',
options: ['Tree', 'Graph', 'Array', 'Heap'],
answer: 'Array'
},
{
question: 'Which is non-linear?',
options: ['Array', 'Linked List', 'Tree', 'Stack'],
answer: 'Tree'
},
{
question: 'Stack operation?',
options: ['Push/Pop', 'Insert/Delete', 'Add/Remove', 'None'],
answer: 'Push/Pop'
},
{
question: 'Queue operation?',
options: ['Push', 'Pop', 'Enqueue/Dequeue', 'Insert'],
answer: 'Enqueue/Dequeue'
},

// ================= 301–400 =================

{
question: 'Which sorting algorithm uses divide and conquer?',
options: ['Bubble Sort', 'Merge Sort', 'Insertion Sort', 'Selection Sort'],
answer: 'Merge Sort'
},
{
question: 'Which data structure is used for recursion internally?',
options: ['Queue', 'Stack', 'Heap', 'Graph'],
answer: 'Stack'
},
{
question: 'What is amortized complexity?',
options: ['Worst case', 'Average over operations', 'Best case', 'Constant'],
answer: 'Average over operations'
},
{
question: 'Which DS is used in BFS?',
options: ['Stack', 'Queue', 'Tree', 'Heap'],
answer: 'Queue'
},
{
question: 'Which DS is used in DFS?',
options: ['Queue', 'Stack', 'Heap', 'Array'],
answer: 'Stack'
},

// JAVASCRIPT CORE
{
question: 'What is typeof null?',
options: ['null', 'object', 'undefined', 'string'],
answer: 'object'
},
{
question: 'Which keyword is block scoped?',
options: ['var', 'let', 'function', 'global'],
answer: 'let'
},
{
question: 'What is hoisting?',
options: ['Moving variables to top', 'Deleting variables', 'Looping', 'Binding'],
answer: 'Moving variables to top'
},
{
question: 'Which method clones array?',
options: ['slice()', 'splice()', 'push()', 'pop()'],
answer: 'slice()'
},
{
question: 'Which operator checks type & value?',
options: ['==', '===', '=', '!='],
answer: '==='
},

// TYPESCRIPT
{
question: 'Type assertion uses?',
options: ['as', 'is', 'type', 'cast'],
answer: 'as'
},
{
question: 'Which type allows anything?',
options: ['string', 'number', 'any', 'void'],
answer: 'any'
},

// ANGULAR CORE
{
question: 'What is ngOnInit?',
options: ['Constructor', 'Lifecycle hook', 'Service', 'Directive'],
answer: 'Lifecycle hook'
},
{
question: 'Which decorator defines component?',
options: ['@NgModule', '@Component', '@Injectable', '@Pipe'],
answer: '@Component'
},
{
question: 'Router is used for?',
options: ['Data', 'Navigation', 'Styling', 'Forms'],
answer: 'Navigation'
},

// REACT CORE
{
question: 'React is?',
options: ['Framework', 'Library', 'Language', 'Tool'],
answer: 'Library'
},
{
question: 'JSX stands for?',
options: ['Java Syntax', 'JavaScript XML', 'JSON XML', 'None'],
answer: 'JavaScript XML'
},

// DATABASE
{
question: 'Which command deletes table?',
options: ['DROP', 'DELETE', 'REMOVE', 'CLEAR'],
answer: 'DROP'
},
{
question: 'DELETE removes?',
options: ['Table', 'Rows', 'Database', 'Column'],
answer: 'Rows'
},
{
question: 'TRUNCATE is?',
options: ['Slow delete', 'Fast delete all rows', 'Join', 'Index'],
answer: 'Fast delete all rows'
},

// OS
{
question: 'Which is CPU scheduling?',
options: ['FCFS', 'Paging', 'Segmentation', 'Swapping'],
answer: 'FCFS'
},
{
question: 'Context switch is?',
options: ['Switch process', 'Switch memory', 'Switch disk', 'None'],
answer: 'Switch process'
},

// NETWORK
{
question: 'Which is application layer?',
options: ['HTTP', 'IP', 'TCP', 'UDP'],
answer: 'HTTP'
},
{
question: 'UDP is?',
options: ['Reliable', 'Connectionless', 'Slow', 'Secure'],
answer: 'Connectionless'
},

// PYTHON
{
question: 'Which is list method?',
options: ['append()', 'add()', 'push()', 'insertEnd()'],
answer: 'append()'
},
{
question: 'Python indentation means?',
options: ['Syntax', 'Error', 'Optional', 'None'],
answer: 'Syntax'
},

// C / C++
{
question: 'Which allocates memory?',
options: ['malloc', 'printf', 'scanf', 'return'],
answer: 'malloc'
},
{
question: 'Free memory function?',
options: ['delete', 'free', 'remove', 'clear'],
answer: 'free'
},

// JAVA
{
question: 'Which keyword for inheritance?',
options: ['extends', 'implements', 'inherits', 'super'],
answer: 'extends'
},
{
question: 'Interface supports?',
options: ['Multiple inheritance', 'Single', 'None', 'Static'],
answer: 'Multiple inheritance'
},

// SYSTEM DESIGN
{
question: 'Database sharding means?',
options: ['Split DB', 'Merge DB', 'Delete DB', 'Cache'],
answer: 'Split DB'
},
{
question: 'CDN improves?',
options: ['Latency', 'CPU', 'RAM', 'Disk'],
answer: 'Latency'
},

// DSA EXTRA
{
question: 'Which is greedy algorithm?',
options: ['Dijkstra', 'DFS', 'BFS', 'Binary search'],
answer: 'Dijkstra'
},
{
question: 'Which uses dynamic programming?',
options: ['Fibonacci', 'Linear search', 'Sorting', 'Loop'],
answer: 'Fibonacci'
},
{
question: 'Space complexity measures?',
options: ['Memory', 'Time', 'CPU', 'Disk'],
answer: 'Memory'
},

// MIXED
{
question: 'Compiler converts?',
options: ['Code to machine code', 'Machine to code', 'Data', 'None'],
answer: 'Code to machine code'
},
{
question: 'Interpreter executes?',
options: ['Line by line', 'Whole program', 'Memory', 'CPU'],
answer: 'Line by line'
},
{
question: 'Algorithm is?',
options: ['Steps to solve', 'Code', 'Program', 'Memory'],
answer: 'Steps to solve'
},
{
question: 'Data structure organizes?',
options: ['Data', 'Code', 'CPU', 'Disk'],
answer: 'Data'
},
{
question: 'Abstraction means?',
options: ['Hide details', 'Show details', 'Delete', 'Copy'],
answer: 'Hide details'
},

// ================= 401–500 =================

{
question: 'Which data structure supports fast lookup?',
options: ['Array', 'Linked List', 'Hash Table', 'Stack'],
answer: 'Hash Table'
},
{
question: 'Which algorithm is used for minimum spanning tree?',
options: ['Kruskal', 'DFS', 'BFS', 'Binary Search'],
answer: 'Kruskal'
},
{
question: 'Which traversal is root-left-right?',
options: ['Inorder', 'Preorder', 'Postorder', 'Level'],
answer: 'Preorder'
},
{
question: 'Which traversal is left-root-right?',
options: ['Preorder', 'Postorder', 'Inorder', 'Level'],
answer: 'Inorder'
},
{
question: 'Which traversal is left-right-root?',
options: ['Preorder', 'Inorder', 'Postorder', 'Level'],
answer: 'Postorder'
},

// JAVASCRIPT FINAL
{
question: 'Which method merges arrays?',
options: ['concat()', 'push()', 'merge()', 'join()'],
answer: 'concat()'
},
{
question: 'Which converts object to JSON?',
options: ['JSON.parse()', 'JSON.stringify()', 'toJSON()', 'convert()'],
answer: 'JSON.stringify()'
},
{
question: 'Which is arrow function?',
options: ['function(){}', '=>', 'func()', 'def'],
answer: '=>'
},
{
question: 'Which event triggers on click?',
options: ['onhover', 'onclick', 'onload', 'onchange'],
answer: 'onclick'
},
{
question: 'Which loop runs at least once?',
options: ['for', 'while', 'do-while', 'foreach'],
answer: 'do-while'
},

// TYPESCRIPT FINAL
{
question: 'Which is tuple?',
options: ['Array', 'Fixed type array', 'Object', 'Function'],
answer: 'Fixed type array'
},
{
question: 'Generics provide?',
options: ['Flexibility', 'Error', 'Loop', 'Static'],
answer: 'Flexibility'
},

// ANGULAR FINAL
{
question: 'What is pipe in Angular?',
options: ['Transform data', 'API', 'Service', 'Routing'],
answer: 'Transform data'
},
{
question: 'Async pipe is used for?',
options: ['Observables', 'Arrays', 'Strings', 'Numbers'],
answer: 'Observables'
},
{
question: 'Which handles forms?',
options: ['FormsModule', 'HttpModule', 'RouterModule', 'CoreModule'],
answer: 'FormsModule'
},

// REACT FINAL
{
question: 'Which hook references DOM?',
options: ['useState', 'useEffect', 'useRef', 'useMemo'],
answer: 'useRef'
},
{
question: 'Which improves performance?',
options: ['useMemo', 'useState', 'useEffect', 'useRef'],
answer: 'useMemo'
},

// DATABASE FINAL
{
question: 'Which command updates data?',
options: ['UPDATE', 'INSERT', 'DELETE', 'SELECT'],
answer: 'UPDATE'
},
{
question: 'Which adds new row?',
options: ['INSERT', 'ADD', 'CREATE', 'PUT'],
answer: 'INSERT'
},
{
question: 'Which constraint ensures uniqueness?',
options: ['PRIMARY KEY', 'FOREIGN KEY', 'CHECK', 'INDEX'],
answer: 'PRIMARY KEY'
},

// OS FINAL
{
question: 'Semaphore is used for?',
options: ['Synchronization', 'Memory', 'Disk', 'CPU'],
answer: 'Synchronization'
},
{
question: 'Thrashing occurs when?',
options: ['High paging', 'Low CPU', 'Fast disk', 'Idle CPU'],
answer: 'High paging'
},

// NETWORK FINAL
{
question: 'DNS resolves?',
options: ['IP to name', 'Name to IP', 'Data', 'Packet'],
answer: 'Name to IP'
},
{
question: 'MAC address is?',
options: ['Logical', 'Physical', 'Virtual', 'Dynamic'],
answer: 'Physical'
},

// PYTHON FINAL
{
question: 'Which keyword for loop?',
options: ['loop', 'for', 'iterate', 'repeat'],
answer: 'for'
},
{
question: 'Which handles exception?',
options: ['try-except', 'if-else', 'loop', 'switch'],
answer: 'try-except'
},

// C / C++ FINAL
{
question: 'Which operator accesses pointer?',
options: ['*', '&', '->', '.'],
answer: '->'
},
{
question: 'Reference variable uses?',
options: ['&', '*', '#', '@'],
answer: '&'
},

// JAVA FINAL
{
question: 'Which keyword prevents inheritance?',
options: ['static', 'final', 'const', 'private'],
answer: 'final'
},
{
question: 'Which is package keyword?',
options: ['import', 'package', 'include', 'using'],
answer: 'package'
},

// SYSTEM DESIGN FINAL
{
question: 'Microservices are?',
options: ['Small services', 'Big app', 'Database', 'Cache'],
answer: 'Small services'
},
{
question: 'API Gateway handles?',
options: ['Requests', 'Memory', 'CPU', 'Disk'],
answer: 'Requests'
},

// FINAL MIX
{
question: 'Which is compile-time error?',
options: ['Syntax error', 'Runtime error', 'Logical error', 'None'],
answer: 'Syntax error'
},
{
question: 'Runtime error occurs?',
options: ['During execution', 'Before compile', 'After finish', 'None'],
answer: 'During execution'
},
{
question: 'Logical error is?',
options: ['Wrong output', 'Crash', 'Syntax', 'Memory'],
answer: 'Wrong output'
},
{
question: 'Testing ensures?',
options: ['Quality', 'Speed', 'Memory', 'CPU'],
answer: 'Quality'
},
{
question: 'Debugging means?',
options: ['Fix bugs', 'Create bugs', 'Compile', 'Run'],
answer: 'Fix bugs'
}

];
