JS runtime environment: it has everything that js needs to run.

like js engine, APIs to connect to the outer environment, evenloop, callback queue, microtask queue and ... .

every browser has the js runtime environment.
Node js also has it(it is an opensource js runtime so we can run js outside the browser).

each js runtime gives js different APIs.( e.g browsers gives us console)
setTimeout from browsers ans node are internally implemented differently.

js engine in Node.js and chrome is called google V8.

the fisrt js engine is spider mockey and is used inside firefox.

the js engine architecture:
the engine is a program wriiten in low level languages (like c++).

js engin takes high level code as input then:
1- parsing:
tokenizing and makeing abstract syntax tree(AST)
2- compiling:
interpretter executes and runs code line by line.(fast)

    compiler: first we cempile and make an optimized version of the whole code then it executes.(efficient)

    the first js engine was interpretterd language but modern engines use both interpreter and compiler which is calld just in time(jit) compilation.(V8 has turbofan optimizing compiler and ignition interpretter which makes the byte code wich gets executed (?))

    the AST goes to inerpretter and compiler optimize it at the same time.

    AOT: ahead of time compilitaion: compiler takes the next part of code that is going to be executed next and optimize it and produces the byte code

3- executing:
the byte code is taken as the imput.
we have memory heap and the call stack.
memory heap is where all the functions and variables are assigned memory.  
it is always sync with garbage collocter call stack and other things.
