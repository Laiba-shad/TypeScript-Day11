import React from "react";

const ExampleComponent = () => {
  const Countvowel = (name: string) => {
    for (let i = 0; i < name.length; i++) {
      console.log(name[i]);
    }
  };
  const printTriangle1 = (x: number): void => {
    for (let i = 0; i <= x; i++) {
      console.log("*".repeat(i));
    }
  };
  const avg = (x: number, y: number, z: number) => {
    return (x + y + z) / 3;
  };
  const countZero = (...n: number[]): void => {
    let count = 0;

    for (let i = 0; i <= n.length; i++) {
      if (n[i] === 0) {
        console.log("it is");
        count++;
      }
      console.log(count);
    }
  };

  const doesExists = (x: number, n: number[]): boolean => {
    for (let i = 0; i <= n.length; i++) {
        console.log(n[i])
        if (x===n[i])
            console.log(x)
    } return false
  };

  return (
    <div>
      <button onClick={() => Countvowel("laiba")}> click me</button>
      <button onClick={() => printTriangle1(7)}> click me</button>
      <div>{avg(2, 8, 2)}</div>
      <button onClick={() => countZero(2, 3, 0, 1)}> count number</button>
      <button onClick={() => doesExists(9, [3, 4, 5, 9, 8])}>does</button>
    </div>
  );
};

export default ExampleComponent;
