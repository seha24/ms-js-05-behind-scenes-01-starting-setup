function getName() {
  return prompt('enter your Name:  ');
}

function greet() {
  let userName = getName();
  console.log('Hello', userName);
}

greet();
