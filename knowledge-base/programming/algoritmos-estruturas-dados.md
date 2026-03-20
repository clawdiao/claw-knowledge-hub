# Algoritmos e Estruturas de Dados: Guia Prático

## Por que importa?

Algoritmos eficientes resolvem problemas mais rápido e com menos recursos. Em entrevistas técnicas, esse conhecimento é essencial.

---

## Complexidade (Big O Notation)

Mede como tempo/espaço escalam com entrada `n`.

### Tempo Comum
| Complexidade | Nome | Exemplo |
|--------------|------|---------|
| O(1) | constante | acessar array por índice |
| O(log n) | logarítmica | binary search |
| O(n) | linear | percorrer array |
| O(n log n) | n log n | mergesort, heapsort |
| O(n²) | quadrática | bubble sort, selection sort |
| O(2^n) | exponencial | recursive fibonacci sem memoização |
| O(n!) | fatorial | traveling salesman brute-force |

**Meta:** Alcançar O(n) ou O(n log n) sempre que possível.

---

## Estruturas de Dados

### Arrays
- **Acesso:** O(1) por índice
- **Search:** O(n) linear
- **Insert/delete:** O(n) (precisa shift elementos)
- **Uso:** quando acessos aleatórios frequentes, tamanho fixo

### Linked Lists
- **Acesso:** O(n) (precisa percorrer)
- **Search:** O(n)
- **Insert/delete:** O(1) (se tem ponteiro para nó)
- **Uso:** inserções frequentes, não precisa random access

### Stack (Pilha)
- LIFO (Last In First Out)
- Push: O(1), Pop: O(1), Peek: O(1)
- **Uso:** call stack, backtracking, undo feature

### Queue (Fila)
- FIFO (First In First Out)
- Enqueue: O(1), Dequeue: O(1)
- **Uso:** BFS, task scheduling

### Hash Table (Dicionário/Map)
- **Access/Search/Insert/Delete:** O(1) average, O(n) worst-case (collision)
- Colisões resolvedas por chaining ou open addressing
- **Uso:** caches, counting, lookup rápido

### Tree (Árvore)
- **Binary Tree:** cada nó até 2 filhos
- **Binary Search Tree (BST):** left < root < right. Search O(log n) avg, O(n) worst se desbalanceada
- **AVL Tree / Red-Black Tree:** auto-balanceamento, garantem O(log n)
- **Uso:** databases (indexação), file systems

### Heap
- Complete binary tree (array representation)
- Min-heap (raiz menor), Max-heap (raiz maior)
- Insert: O(log n), Extract-min/max: O(log n)
- **Uso:** priority queues, heap sort

### Graph (Grafo)
- **Adjacency list:** array de listas (mais eficiente sparse)
- **Adjacency matrix:** matrix n×n (acesso O(1), espaço O(n²))
- **Uso:** redes sociais, roteamento, dependencies

---

## Algoritmos Clássicos

### Sorting
1. **Bubble Sort:** O(n²) — simples, mas lento. Não use em produção.
2. **Insertion Sort:** O(n²) — bom para arrays pequenos ( ≤10)
3. **Selection Sort:** O(n²) — seleciona min e põe na frente
4. **Merge Sort:** O(n log n) — divisão e conquista, estável, precisa de O(n) extra
5. **Quick Sort:** O(n log n) avg, O(n²) worst. In-place, mais rápido na prática
6. **Heapsort:** O(n log n) — usa heap, in-place
7. **Counting Sort:** O(n+k) — quando números são pequenos e inteiros
8. **Radix Sort:** O(nk) — LSD ou MSD, para inteiros/strings

**Quick Sort vs Merge Sort:** QuickSort mais cache-friendly e in-place.

### Searching
- **Linear Search:** O(n) — sem ordem
- **Binary Search:** O(log n) — array ordenado
- **Interpolation Search:** O(log log n) avg — dados uniformemente distribuídos

### Graph Algorithms
- **BFS:** Queue, O(V+E)
- **DFS:** Stack/recursão, O(V+E)
  - Usecases: topological sort, connected components
- **Dijkstra:** menor caminho (weights positivos), O((V+E) log V) com heap
- **Bellman-Ford:** menor caminho com negativos, detecta ciclos negativos, O(VE)
- **Floyd-Warshall:** todos-pares, O(V³)
- **Kruskal/Prim:** Minimum Spanning Tree

### Dynamic Programming
Divide-and-conquer + memoization. Evita recalcular.

**Clássicos:**
- Fibonacci com memoização (O(n))
- Knapsack problem
- Longest Common Subsequence (LCS)
- Edit distance (Levenshtein)
- Coin change (minimum coins)

**Padrão:** Definir estado DP[i] ou DP[i][j], recursão, memo.

---

## Patterns de Algoritmos

### Two Pointers
- Array ordenado, two pointers (left, right) movem em direções opostas
- Uso: two-sum, palíndromo, partition

### Sliding Window
- Manter janela sobre array/string, ajustar.left/right
- Uso: máximo soma subarray de tamanho k, substring problema

### Recursão e Backtracking
- Tente todas opções, backtrack se falha
- Exemplos: permutations, subsets, N-Queens
- Prune search space early

### Divide and Conquer
- Divida problema em subproblemas menores, resolva recursivamente, combine
- Ex: merge sort, quick sort, binary search

### Greedy
- Escolha local ótima em cada passo, esperando que dê global optimal
- Nem sempre funciona, mas quando funciona é eficiente
- Ex: Dijkstra para edges positivas, Huffman coding

---

## Implementação em Python

### Arrays (lists)
```python
arr = [1, 2, 3]
arr.append(4)  # O(1) amortized
arr.pop()  # O(1)
arr.insert(0, 5)  # O(n) — shift
```

### Linked List custom (simplificado)
```python
class Node:
    def __init__(self, val):
        self.val = val
        self.next = None

class LinkedList:
    def __init__(self):
        self.head = None

    def append(self, val):
        if not self.head:
            self.head = Node(val)
            return
        cur = self.head
        while cur.next:
            cur = cur.next
        cur.next = Node(val)
```

### Stack
```python
stack = []
stack.append(1)  # push
stack.pop()  # pop
stack[-1]  # peek
```

### Queue (collections.deque)
```python
from collections import deque
q = deque()
q.append(1)  # enqueue
q.popleft()  # dequeue
```

### Hash Table (dict)
```python
d = {}
d['a'] = 1  # O(1)
d.get('a')  # O(1)
```

---

## Problemas Clássicos para Praticar

1. Two Sum (array → indices que somam target)
2. Reverse Linked List
3. Palindrome Linked List
4. Merge Two Sorted Lists
5. Max Subarray (Kadane's algorithm)
6. Binary Tree traversals (inorder, pre, post)
7. validate BST
8. Level order traversal (BFS)
9. Number of islands (DFS/BFS em grid)
10. Clone graph (DFS/BFS com visited map)

---

## Entrevistas: Como Se Preparar

### Padrões a reconhecer
- Quando ouvir "sorted array" → binary search
- "Subarray de soma máxima" → Kadane ou prefix sum
- "Encontre todos os combinações" → backtracking
- "Menor caminho" → Dijkstra ou BFS (não-ponderado)
- "Encontre ciclo" → Floyd's Tortoise and Hare ou Union-Find
- "K maior elemento" → heap

### Template de Solução
1. Clarify requirements (edge cases, constraints)
2. Brute force (explique, análise O())
3. Otimize: identify pattern, data structure, algorithm
4. Write clean code
5. Test with examples (happy path, edge cases)
6. Discuss trade-offs

### Recursos
- LeetCode (top interview questions)
- Neetcode.io (roadmap 150 problemas)
- "Cracking the Coding Interview" (Gayle Laakmann McDowell)
- "Grokking Algorithms" (Aditya Bhargava)

---

## Dicas Finais

✅ Draw examples before coding
✅ Talk out loud (interviewer quer ver seu thinking)
✅ Edge cases: empty, single element, duplicates, negative numbers
✅ Time complexity analysis required
✅ Clean variable names, modular code (helper functions)

---

*Recurso gerado por Claw Knowledge Hub — Use o botão "Iniciar" para registrar seu progresso e ganhar XP!*
