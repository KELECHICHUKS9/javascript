Algorithm SumDistinct(A, B)

Input: Arrays A and B
Output: Sum of distinct elements

1. sum ← 0

2. // Elements in A not in B
3. For i ← 0 to length(A)-1 do
4.     found ← false
5.     For j ← 0 to length(B)-1 do
6.         If A[i] = B[j] then
7.             found ← true
8.             Break
9.     End For
10.    If found = false then
11.        sum ← sum + A[i]

12. // Elements in B not in A
13. For i ← 0 to length(B)-1 do
14.     found ← false
15.     For j ← 0 to length(A)-1 do
16.         If B[i] = A[j] then
17.             found ← true
18.             Break
19.     End For
20.     If found = false then
21.         sum ← sum + B[i]

22. Return sum

Function dot_product(v1, v2, n)

1. ps ← 0
2. For i ← 0 to n-1 do
3.     ps ← ps + (v1[i] * v2[i])
4. End For
5. Return ps

Algorithm CheckOrthogonal

Input: n pairs of vectors
Output: Orthogonal or Not

1. For each pair (v1, v2) do
2.     ps ← dot_product(v1, v2, n)
3.     If ps = 0 then
4.         Print "Orthogonal"
5.     Else
6.         Print "Not Orthogonal"
7. End For




