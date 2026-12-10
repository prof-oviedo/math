// Materia pendiente: exámenes de ejemplo con su resolución (formato explicado en notes.js, "Materia pendiente").
// Para sumar un examen: empezá con "# id | año | título" (el id no se repite; año = 1, 2, 4 o 5).
window.PEND=String.raw`
# pe2a | 2 | Examen de ejemplo 1
> Un examen como los que se toman para acreditar 2.º año. El examen real puede ser distinto: pueden cambiar los ejercicios y la cantidad.
## Operaciones combinadas con números enteros
T: Resolvé: \((-3)^2 - 4\cdot(-2) + \sqrt[3]{-27} : (-3)\)
E:
P: Separamos en términos (cortamos en cada + y − que no está dentro de un paréntesis): \((-3)^2\) ; \(-\,4\cdot(-2)\) ; \(+\sqrt[3]{-27} : (-3)\)
P: Resolvemos potencias y raíces: \((-3)^2 = 9\) y \(\sqrt[3]{-27} = -3\)
P: Resolvemos multiplicaciones y divisiones, con la regla de los signos: \(-4\cdot(-2) = +8\) y \((-3) : (-3) = +1\)
P: Sumamos los resultados de cada término: \(9 + 8 + 1 = 18\)
A: \(18\)
## Ecuación con números enteros
T: Resolvé la ecuación: \(3\cdot(x - 4) + 5 = 2x - 1\)
E:
P: Aplicamos la propiedad distributiva: \(3x - 12 + 5 = 2x - 1\)
P: Juntamos los números del primer miembro: \(3x - 7 = 2x - 1\)
P: Pasamos las \(x\) a un miembro y los números al otro: \(3x - 2x = -1 + 7\)
P: Resolvemos: \(x = 6\)
P: Verificamos: \(3\cdot(6 - 4) + 5 = 11\) y \(2\cdot 6 - 1 = 11\). Da lo mismo en los dos miembros.
A: \(x = 6\)
## Ecuación con potencia
T: Resolvé la ecuación: \(2x^2 - 5 = 45\)
E:
P: Despejamos: \(2x^2 = 45 + 5 = 50\)
P: \(x^2 = 50 : 2 = 25\)
P: Sacamos raíz cuadrada. Como el exponente es par, hay dos soluciones: \(x = 5\) o \(x = -5\)
A: \(x = 5\) o \(x = -5\)
## Operaciones combinadas con números racionales
T: Resolvé, pasando primero el número decimal a fracción: \(0,\overset{\frown}{3} + \frac{5}{6} : \frac{5}{4} - \left(\frac{1}{2}\right)^2\)
E:
P: Pasamos el decimal a fracción: \(0,\overset{\frown}{3} = \frac{3}{9} = \frac{1}{3}\)
P: Resolvemos la potencia: \(\left(\frac{1}{2}\right)^2 = \frac{1}{4}\)
P: Resolvemos la división (multiplicamos por la fracción inversa): \(\frac{5}{6} : \frac{5}{4} = \frac{5}{6}\cdot\frac{4}{5} = \frac{4}{6} = \frac{2}{3}\)
P: Sumamos y restamos: \(\frac{1}{3} + \frac{2}{3} - \frac{1}{4} = 1 - \frac{1}{4} = \frac{3}{4}\)
A: \(\frac{3}{4}\)
## Problema con ecuación
T: La suma de un número y su doble, disminuida en 7, es igual a 20. ¿Cuál es el número?
E:
P: Llamamos \(x\) al número. Su doble es \(2x\).
P: Planteamos la ecuación: \(x + 2x - 7 = 20\)
P: Resolvemos: \(3x = 27\), entonces \(x = 9\)
P: Verificamos: \(9 + 18 - 7 = 20\)
A: El número es 9.
## Teorema de Pitágoras
T: Los catetos de un triángulo rectángulo miden 9 cm y 12 cm. Calculá la medida de la hipotenusa.
T: {tri:9,12,x}
E:
P: Por el teorema de Pitágoras: \(x^2 = 9^2 + 12^2\)
P: \(x^2 = 81 + 144 = 225\)
P: \(x = \sqrt{225} = 15\)
A: La hipotenusa mide 15 cm.
`;
