import React from "react";

const Practice = () => {
  const maxNumber = (x: number, y: number, z: number): number => {
    if (x > y && x > z) {
      return x;
    } else if (y > x && y > z) {
      return y;
    }
    return z;
  };

  const countEven = (...n: number[]): number => {
    let count = 0;
    for (let i = 0; i <= n.length; i++) {
      if (n[i] % 2 == 0) count++;
    }
    return count;
  };
  const countOdd = () => {
    let x = 0;
    return !countEven();
    x++;
    console.log(x);
  };
  const testArray = () => {
    const listFruits = ["mango", "orange", "banana"];
      return listFruits;
    
  };

  // mn jana chahti hn k mn reverse 10 to 0 tu kr dia lakin mn yh ku nhi kr pai array reverse ku nhi hoi
  const reverseArray = () => {
    const listFruit = ["mango", "orange", "banana"];
      return listFruit.reverse();
    }
  
  const tenToOne = () => {
    for (let index = 10; index >= 0; index--) {
      console.log(index);
    }
  };

  const avgMarks = (x: number, y: number, z: number): number => {
    const result = (x + y + z) / 3;
    if (result < 50) {
      console.log("F");
    } else if (result >= 50 && result < 75) {
      console.log("Satisfactory");
    } else console.log("g");
    return result;
  };

  return (
    <div>
      Maximum Number: {maxNumber(4, 77, 8)}
      <div>Even number are: {countEven(23, 34, 45, 23, 3, 9, 0, 6)}</div>
      <div>Odds number are: {countOdd()}</div>
      <div>Array is {testArray()}</div>
      <div> reverse is:{reverseArray()}</div>
      <button onClick={() => tenToOne()}>reverse</button>
      <div>{avgMarks(45, 67, 89)}</div>
    </div>
  );
};

export default Practice;
