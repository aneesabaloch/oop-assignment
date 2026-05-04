// Parent Class
class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  displayInfo() {
    console.log(`Name: ${this.name}, Age: ${this.age}`);
  }
}

// Child Class (Inheritance)
class Student extends Person {
  constructor(name, age, marks) {
    super(name, age);
    this.marks = marks;
  }

  // Method (Encapsulation)
  getResult() {
    return this.marks >= 50 ? "Pass" : "Fail";
  }

  // Polymorphism (override method)
  displayInfo() {
    console.log(
      `Name: ${this.name}, Age: ${this.age}, Marks: ${this.marks}, Result: ${this.getResult()}`
    );
  }
}

// Another Class
class Teacher extends Person {
  constructor(name, age, subject) {
    super(name, age);
    this.subject = subject;
  }

  displayInfo() {
    console.log(
      `Name: ${this.name}, Age: ${this.age}, Subject: ${this.subject}`
    );
  }
}

// Objects
let s1 = new Student("Aneesa", 20, 75);
let s2 = new Student("Ali", 22, 40);
let t1 = new Teacher("Sir Ahmed", 35, "Computer");

// Output
s1.displayInfo();
s2.displayInfo();
t1.displayInfo();