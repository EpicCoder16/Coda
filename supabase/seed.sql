-- Seed data for snippets table

-- Python Easy Snippets
INSERT INTO snippets (language, difficulty, title, code, mode, expected_answer, tags) VALUES
('python', 'easy', 'Simple Loop', 'for i in range(5):
    print(i)', 'both', 'This code prints numbers 0 through 4, each on a new line. The range(5) function generates numbers from 0 to 4 (5 is exclusive).', ARRAY['loops', 'basics']),

('python', 'easy', 'List Sum', 'numbers = [1, 2, 3, 4, 5]
total = sum(numbers)
print(total)', 'both', 'This code creates a list of numbers from 1 to 5, calculates their sum using the built-in sum() function, and prints the result: 15', ARRAY['lists', 'functions']),

('python', 'easy', 'String Reversal', 'text = "hello"
reversed_text = text[::-1]
print(reversed_text)', 'both', 'This code reverses the string "hello" using slice notation [::-1] and prints "olleh". The -1 step means traversing the string backwards.', ARRAY['strings', 'slicing']),

('python', 'easy', 'Even Numbers', 'for num in range(10):
    if num % 2 == 0:
        print(num)', 'both', 'This code prints all even numbers from 0 to 9. It uses the modulo operator (%) to check if a number is divisible by 2.', ARRAY['loops', 'conditionals']),

('python', 'easy', 'Max Value', 'numbers = [3, 7, 2, 9, 1]
print(max(numbers))', 'both', 'This code finds and prints the maximum value in the list, which is 9. The max() function returns the largest item.', ARRAY['lists', 'functions']),

-- Python Medium Snippets
('python', 'medium', 'List Comprehension', 'squares = [x**2 for x in range(5)]
print(squares)', 'both', 'This code uses list comprehension to create a list of squares of numbers 0-4. It prints [0, 1, 4, 9, 16].', ARRAY['comprehension', 'lists']),

('python', 'medium', 'Dictionary Counter', 'words = ["apple", "banana", "apple", "orange", "banana", "apple"]
counter = {}
for word in words:
    counter[word] = counter.get(word, 0) + 1
print(counter)', 'both', 'This code counts occurrences of each word in the list using a dictionary. It prints {''apple'': 3, ''banana'': 2, ''orange'': 1}.', ARRAY['dictionaries', 'loops']),

('python', 'medium', 'Fibonacci', 'def fib(n):
    if n <= 1:
        return n
    return fib(n-1) + fib(n-2)

print(fib(6))', 'both', 'This is a recursive Fibonacci function that calculates the 6th Fibonacci number. It prints 8 (sequence: 0, 1, 1, 2, 3, 5, 8).', ARRAY['recursion', 'functions']),

('python', 'medium', 'Filter and Map', 'numbers = [1, 2, 3, 4, 5, 6]
result = list(map(lambda x: x * 2, filter(lambda x: x % 2 == 0, numbers)))
print(result)', 'both', 'This code filters even numbers from the list and doubles them using filter and map. It prints [4, 8, 12].', ARRAY['functional', 'lambda']),

-- Python Hard Snippets
('python', 'hard', 'Generator Expression', 'gen = (x**2 for x in range(5))
print(next(gen))
print(sum(gen))', 'both', 'This creates a generator that squares numbers 0-4. The first next() prints 0, then sum() consumes the remaining values (1+4+9+16) and prints 30.', ARRAY['generators', 'iterators']),

('python', 'hard', 'Decorator', '@lambda f: lambda x: f(f(x))
def double(x):
    return x * 2

print(double(3))', 'both', 'This decorator applies the function twice. double(3) first doubles 3 to 6, then doubles 6 to 12. Output: 12', ARRAY['decorators', 'advanced']),

-- JavaScript Easy Snippets
('javascript', 'easy', 'Array Map', 'const numbers = [1, 2, 3, 4, 5];
const doubled = numbers.map(x => x * 2);
console.log(doubled);', 'both', 'This code doubles each number in the array using map() and logs [2, 4, 6, 8, 10].', ARRAY['arrays', 'map']),

('javascript', 'easy', 'String Template', 'const name = "Alice";
const age = 25;
console.log(`${name} is ${age} years old`);', 'both', 'This uses template literals to create a formatted string. It logs "Alice is 25 years old".', ARRAY['strings', 'template-literals']),

('javascript', 'easy', 'Object Destructuring', 'const person = { name: "Bob", age: 30 };
const { name, age } = person;
console.log(name);', 'both', 'This uses destructuring to extract the name property from the person object and logs "Bob".', ARRAY['objects', 'destructuring']),

('javascript', 'easy', 'Arrow Function', 'const add = (a, b) => a + b;
console.log(add(5, 3));', 'both', 'This defines an arrow function that adds two numbers and logs the result: 8', ARRAY['functions', 'arrow-functions']),

-- JavaScript Medium Snippets
('javascript', 'medium', 'Array Reduce', 'const numbers = [1, 2, 3, 4, 5];
const sum = numbers.reduce((acc, curr) => acc + curr, 0);
console.log(sum);', 'both', 'This uses reduce to sum all numbers in the array, starting with 0. It logs 15.', ARRAY['arrays', 'reduce']),

('javascript', 'medium', 'Promise Chain', 'Promise.resolve(5)
  .then(x => x * 2)
  .then(x => x + 3)
  .then(console.log);', 'both', 'This chains promises: starts with 5, doubles to 10, adds 3 to get 13, then logs 13.', ARRAY['promises', 'async']),

('javascript', 'medium', 'Closure', 'function makeCounter() {
  let count = 0;
  return function() {
    return ++count;
  };
}
const counter = makeCounter();
console.log(counter());
console.log(counter());', 'both', 'This creates a closure that maintains a private count variable. It logs 1, then 2 on consecutive calls.', ARRAY['closures', 'functions']),

-- Java Easy Snippets
('java', 'easy', 'For Loop', 'for (int i = 0; i < 5; i++) {
    System.out.println(i);
}', 'both', 'This loop prints numbers 0 through 4, each on a new line.', ARRAY['loops', 'basics']),

('java', 'easy', 'Array Sum', 'int[] numbers = {1, 2, 3, 4, 5};
int sum = 0;
for (int num : numbers) {
    sum += num;
}
System.out.println(sum);', 'both', 'This code uses an enhanced for loop to sum all elements in the array and prints 15.', ARRAY['arrays', 'loops']),

('java', 'easy', 'String Length', 'String text = "Hello";
System.out.println(text.length());', 'both', 'This prints the length of the string "Hello", which is 5.', ARRAY['strings', 'methods']),

-- Java Medium Snippets
('java', 'medium', 'ArrayList', 'import java.util.ArrayList;

ArrayList<Integer> list = new ArrayList<>();
for (int i = 0; i < 5; i++) {
    list.add(i * 2);
}
System.out.println(list);', 'both', 'This creates an ArrayList and adds even numbers 0, 2, 4, 6, 8. It prints [0, 2, 4, 6, 8].', ARRAY['collections', 'arraylist']),

('java', 'medium', 'Static Method', 'class Calculator {
    static int multiply(int a, int b) {
        return a * b;
    }
}

System.out.println(Calculator.multiply(4, 5));', 'both', 'This defines a static method that multiplies two numbers. It prints 20.', ARRAY['classes', 'static']),

-- C++ Easy Snippets
('cpp', 'easy', 'Vector Sum', '#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> nums = {1, 2, 3, 4, 5};
    int sum = 0;
    for (int n : nums) {
        sum += n;
    }
    cout << sum << endl;
    return 0;
}', 'both', 'This code creates a vector, iterates through it using a range-based for loop, sums the elements, and outputs 15.', ARRAY['vectors', 'loops']),

('cpp', 'easy', 'Pointer Basics', '#include <iostream>
using namespace std;

int main() {
    int x = 10;
    int* ptr = &x;
    cout << *ptr << endl;
    return 0;
}', 'both', 'This code creates a pointer to variable x and dereferences it to print the value 10.', ARRAY['pointers', 'basics']),

-- C++ Medium Snippets
('cpp', 'medium', 'Reference Parameter', '#include <iostream>
using namespace std;

void increment(int& n) {
    n++;
}

int main() {
    int x = 5;
    increment(x);
    cout << x << endl;
    return 0;
}', 'both', 'This uses a reference parameter to modify the original variable. The increment function increases x from 5 to 6, which is then printed.', ARRAY['references', 'functions']),

('cpp', 'medium', 'Class Constructor', '#include <iostream>
using namespace std;

class Point {
    int x, y;
public:
    Point(int a, int b) : x(a), y(b) {}
    void display() { cout << x << "," << y << endl; }
};

int main() {
    Point p(3, 4);
    p.display();
    return 0;
}', 'both', 'This defines a Point class with a constructor using an initializer list. It creates a point at (3,4) and displays "3,4".', ARRAY['classes', 'constructors']),

-- More variety
('python', 'hard', 'List Slicing', 'nums = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]
result = nums[2:8:2]
print(result)', 'both', 'This uses slice notation [start:stop:step] to get every 2nd element from index 2 to 7. It prints [2, 4, 6].', ARRAY['slicing', 'lists']),

('javascript', 'hard', 'Async/Await', 'async function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function run() {
  console.log("start");
  await delay(100);
  console.log("end");
}

run();
console.log("middle");', 'both', 'This demonstrates async execution. Output order: "start", "middle", then "end" (after 100ms). The await pauses only inside the async function.', ARRAY['async', 'promises']),

('javascript', 'medium', 'Spread Operator', 'const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];
const combined = [...arr1, ...arr2];
console.log(combined);', 'both', 'This uses the spread operator to combine two arrays into one. It logs [1, 2, 3, 4, 5, 6].', ARRAY['arrays', 'spread']);
