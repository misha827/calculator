function calculate(operation) {
    let a = parseFloat(document.getElementById("num1").value);
     let b = parseFloat(document.getElementById("num2").value);
     let result;

     if (isNaN(a) || isNaN(b)) {
        result = "Введіть 2 числа";
     } else {
        switch(operation) {
            case '+':
            result = a + b;
            break;

             case '-':
            result = a - b;
            break;

             case '*':
            result = a * b;
            break;

             case '/':
            result = b !== 0 ? a/b : "Ділити на 0 неможна";
            break;
        }
     }
     document.getElementById("result").textContent = "РЕЗУЛЬТАТ: " + result;
}